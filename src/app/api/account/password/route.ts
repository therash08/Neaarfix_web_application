import { NextResponse } from "next/server";
import { hashPassword, verifyPassword } from "@/lib/auth/crypto";
import {
  getAllDemoAccounts,
  hashDemoPassword,
  isDemoAuthMode,
  upsertDemoAccount,
} from "@/lib/auth/demo-store";
import { assertSameOrigin, requireApiAuth } from "@/lib/auth/guards";
import {
  getClientIp,
  recordAuditLog,
  revokeAllSessionsForUser,
} from "@/lib/auth/session";
import { changePasswordSchema } from "@/lib/auth/validation";
import { getDb } from "@/lib/db";

export async function POST(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const auth = await requireApiAuth();
  if (!auth.ok) return auth.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = changePasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Please check your password.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  if (isDemoAuthMode()) {
    const allDemo = await getAllDemoAccounts();
    const existing = allDemo.find((a) => a.id === auth.user.id);
    if (!existing || existing.passwordHash !== hashDemoPassword(parsed.data.currentPassword)) {
      return NextResponse.json(
        { error: "Current password is incorrect.", code: "INVALID_CURRENT_PASSWORD" },
        { status: 401 },
      );
    }
    await upsertDemoAccount({
      ...existing,
      passwordHash: hashDemoPassword(parsed.data.newPassword),
    });
    return NextResponse.json(
      { ok: true, demoMode: true },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  const db = await getDb();
  const row = await db.queryOne<{ password_hash: string | null }>(
    `SELECT password_hash FROM users WHERE id = $1`,
    [auth.user.id],
  );

  const ok = await verifyPassword(
    parsed.data.currentPassword,
    row?.password_hash,
  );
  if (!ok) {
    return NextResponse.json(
      { error: "Current password is incorrect.", code: "INVALID_CURRENT_PASSWORD" },
      { status: 401 },
    );
  }

  const newHash = await hashPassword(parsed.data.newPassword);
  await db.execute(
    `UPDATE users SET password_hash = $1, updated_at = $2 WHERE id = $3`,
    [newHash, new Date().toISOString(), auth.user.id],
  );

  // Invalidate all other active sessions on password change
  await revokeAllSessionsForUser(auth.user.id, auth.sessionId);

  await recordAuditLog({
    actorUserId: auth.user.id,
    targetUserId: auth.user.id,
    eventType: "PASSWORD_CHANGED",
    ipAddress: getClientIp(request),
  });

  return NextResponse.json(
    { ok: true },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
