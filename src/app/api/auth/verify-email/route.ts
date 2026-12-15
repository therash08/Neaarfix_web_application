import { NextResponse } from "next/server";
import {
  generateOpaqueToken,
  generateUuid,
  hashToken,
} from "@/lib/auth/crypto";
import { getAppOrigin, sendTransactionalEmail } from "@/lib/auth/email";
import { assertSameOrigin, requireApiAuth } from "@/lib/auth/guards";
import { checkRateLimit } from "@/lib/auth/rate-limit";
import { getClientIp, recordAuditLog } from "@/lib/auth/session";
import { DatabaseNotConfiguredError, getDb, type DbRow } from "@/lib/db";

interface TokenRow extends DbRow {
  id: string;
  user_id: string;
  expires_at: string | Date;
  used_at: string | Date | null;
  email_verified_at: string | Date | null;
}

export async function POST(request: Request) {
  let body: { token?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload.", code: "INVALID_JSON" },
      { status: 400 },
    );
  }

  const rawToken = body.token?.trim();
  if (!rawToken || rawToken.length < 16) {
    return NextResponse.json(
      { error: "Verification token is missing or invalid.", code: "INVALID_TOKEN" },
      { status: 400 },
    );
  }

  try {
    const db = await getDb();
    const tokenHash = hashToken(rawToken);
    const row = await db.queryOne<TokenRow>(
      `SELECT t.id, t.user_id, t.expires_at, t.used_at, u.email_verified_at
       FROM auth_tokens t
       INNER JOIN users u ON u.id = t.user_id
       WHERE t.token_hash = $1 AND t.type = 'EMAIL_VERIFY'`,
      [tokenHash],
    );

    if (!row) {
      return NextResponse.json(
        { error: "Verification link is invalid.", code: "INVALID_TOKEN" },
        { status: 400 },
      );
    }

    if (row.email_verified_at) {
      return NextResponse.json(
        { status: "ALREADY_VERIFIED", ok: true },
        { status: 200 },
      );
    }

    if (row.used_at) {
      return NextResponse.json(
        { error: "This verification link has already been used.", code: "TOKEN_USED" },
        { status: 400 },
      );
    }

    if (new Date(String(row.expires_at)).getTime() <= Date.now()) {
      return NextResponse.json(
        { error: "This verification link has expired. Please request a new one.", code: "TOKEN_EXPIRED" },
        { status: 400 },
      );
    }

    const nowIso = new Date().toISOString();
    await db.withTransaction(async (tx) => {
      await tx.execute(
        `UPDATE auth_tokens SET used_at = $1 WHERE id = $2`,
        [nowIso, row.id],
      );
      await tx.execute(
        `UPDATE users SET email_verified_at = $1, updated_at = $2 WHERE id = $3`,
        [nowIso, nowIso, row.user_id],
      );
    });

    await recordAuditLog({
      actorUserId: row.user_id,
      targetUserId: row.user_id,
      eventType: "EMAIL_VERIFIED",
      ipAddress: getClientIp(request),
    });

    return NextResponse.json(
      { status: "VERIFIED", ok: true },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    if (err instanceof DatabaseNotConfiguredError) {
      return NextResponse.json(
        { error: "Database not configured.", code: "DATABASE_NOT_CONFIGURED" },
        { status: 503 },
      );
    }
    return NextResponse.json(
      { error: "Unable to verify email right now.", code: "SERVER_ERROR" },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const auth = await requireApiAuth({ allowSuspendedSelf: true });
  if (!auth.ok) return auth.response;

  if (auth.user.emailVerified) {
    return NextResponse.json({ status: "ALREADY_VERIFIED", delivered: false });
  }

  const rl = checkRateLimit(`verify-resend:${auth.user.id}`, 3, 10 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Please wait before requesting another verification email.", code: "RATE_LIMITED" },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } },
    );
  }

  const db = await getDb();
  const rawToken = generateOpaqueToken(32);
  const nowIso = new Date().toISOString();
  const expiresIso = new Date(Date.now() + 24 * 3600 * 1000).toISOString();

  await db.execute(
    `INSERT INTO auth_tokens (id, user_id, type, token_hash, expires_at, created_at)
     VALUES ($1, $2, 'EMAIL_VERIFY', $3, $4, $5)`,
    [generateUuid(), auth.user.id, hashToken(rawToken), expiresIso, nowIso],
  );

  const origin = getAppOrigin(request.headers.get("origin"));
  const verifyUrl = `${origin}/verify-email?token=${rawToken}`;
  const res = await sendTransactionalEmail({
    to: auth.user.email,
    subject: "Verify your NearFix email address",
    html: `<p>Verify your email address by opening this link: <a href="${verifyUrl}">Verify Email</a></p>`,
    text: `Verify your NearFix email address: ${verifyUrl}`,
    testMeta: { kind: "EMAIL_VERIFY", actionUrl: verifyUrl },
  });

  return NextResponse.json(
    {
      delivered: res.delivered,
      provider: res.provider,
      reason: res.reason ?? null,
    },
    { status: res.delivered ? 200 : 503, headers: { "Cache-Control": "no-store" } },
  );
}
