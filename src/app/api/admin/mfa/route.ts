import { NextResponse } from "next/server";
import {
  buildTotpUri,
  decryptSecret,
  encryptSecret,
  generateRecoveryCodes,
  generateTotpSecret,
  verifyTotpCode,
} from "@/lib/auth/crypto";
import { assertSameOrigin, requireApiAuth } from "@/lib/auth/guards";
import { getClientIp, recordAuditLog } from "@/lib/auth/session";
import { UserRole } from "@/lib/auth/types";
import { getDb } from "@/lib/db";

/**
 * POST: Begins TOTP MFA enrollment for an authenticated Administrator.
 * Stores encrypted pending secret on user row (mfa_enabled remains FALSE until verified).
 */
export async function POST(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const auth = await requireApiAuth({ allowedRoles: [UserRole.ADMIN] });
  if (!auth.ok) return auth.response;

  const secret = generateTotpSecret();
  const encrypted = encryptSecret(secret);
  const otpauthUri = buildTotpUri(auth.user.email, secret);
  const db = await getDb();

  await db.execute(
    `UPDATE users SET mfa_secret_encrypted = $1, updated_at = $2 WHERE id = $3`,
    [encrypted, new Date().toISOString(), auth.user.id],
  );

  return NextResponse.json(
    { secret, otpauthUri },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}

/**
 * PUT: Verifies the 6-digit TOTP code and activates MFA with single-use recovery codes.
 */
export async function PUT(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const auth = await requireApiAuth({ allowedRoles: [UserRole.ADMIN] });
  if (!auth.ok) return auth.response;

  let body: { code?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const code = body.code?.trim() ?? "";
  const db = await getDb();
  const row = await db.queryOne<{ mfa_secret_encrypted: string | null }>(
    `SELECT mfa_secret_encrypted FROM users WHERE id = $1`,
    [auth.user.id],
  );

  if (!row?.mfa_secret_encrypted) {
    return NextResponse.json(
      { error: "Initialize MFA setup before verifying a code." },
      { status: 400 },
    );
  }

  const secret = decryptSecret(row.mfa_secret_encrypted);
  if (!verifyTotpCode(secret, code)) {
    return NextResponse.json(
      { error: "Invalid 6-digit authenticator code. Please check your device clock and try again." },
      { status: 400 },
    );
  }

  const recovery = generateRecoveryCodes(8);
  const nowIso = new Date().toISOString();

  await db.withTransaction(async (tx) => {
    await tx.execute(
      `UPDATE users
       SET mfa_enabled = $1, mfa_recovery_hashes = $2, updated_at = $3
       WHERE id = $4`,
      [true, JSON.stringify(recovery.hashes), nowIso, auth.user.id],
    );
    await tx.execute(
      `UPDATE sessions SET mfa_verified_at = $1 WHERE id = $2`,
      [nowIso, auth.sessionId],
    );
  });

  await recordAuditLog({
    actorUserId: auth.user.id,
    targetUserId: auth.user.id,
    eventType: "ADMIN_MFA_ENABLED",
    newState: "MFA_ENABLED",
    ipAddress: getClientIp(request),
  });

  return NextResponse.json(
    { ok: true, recoveryCodes: recovery.plaintext },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
