import { NextResponse } from "next/server";
import { hashPassword, hashToken } from "@/lib/auth/crypto";
import { assertSameOrigin } from "@/lib/auth/guards";
import {
  getClientIp,
  recordAuditLog,
  revokeAllSessionsForUser,
} from "@/lib/auth/session";
import { resetPasswordSchema } from "@/lib/auth/validation";
import { DatabaseNotConfiguredError, getDb, type DbRow } from "@/lib/db";

interface ResetTokenRow extends DbRow {
  id: string;
  user_id: string;
  expires_at: string | Date;
  used_at: string | Date | null;
}

export async function POST(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload.", code: "INVALID_JSON" },
      { status: 400 },
    );
  }

  const parsed = resetPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Please check your password.",
        code: "VALIDATION_ERROR",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  try {
    const db = await getDb();
    const tokenHash = hashToken(parsed.data.token);
    const row = await db.queryOne<ResetTokenRow>(
      `SELECT id, user_id, expires_at, used_at FROM auth_tokens
       WHERE token_hash = $1 AND type = 'PASSWORD_RESET'`,
      [tokenHash],
    );

    if (!row || row.used_at) {
      return NextResponse.json(
        { error: "This password reset link is invalid or already used.", code: "INVALID_TOKEN" },
        { status: 400 },
      );
    }

    if (new Date(String(row.expires_at)).getTime() <= Date.now()) {
      return NextResponse.json(
        { error: "This password reset link has expired.", code: "TOKEN_EXPIRED" },
        { status: 400 },
      );
    }

    const newHash = await hashPassword(parsed.data.password);
    const nowIso = new Date().toISOString();

    await db.withTransaction(async (tx) => {
      const updated = await tx.execute(
        `UPDATE auth_tokens SET used_at = $1 WHERE id = $2 AND used_at IS NULL`,
        [nowIso, row.id],
      );
      if (updated.rowCount === 0) {
        throw new Error("TOKEN_ALREADY_CONSUMED");
      }
      await tx.execute(
        `UPDATE users SET password_hash = $1, updated_at = $2 WHERE id = $3`,
        [newHash, nowIso, row.user_id],
      );
    });

    await revokeAllSessionsForUser(row.user_id);

    await recordAuditLog({
      actorUserId: row.user_id,
      targetUserId: row.user_id,
      eventType: "PASSWORD_RESET_COMPLETED",
      ipAddress: getClientIp(request),
    });

    return NextResponse.json(
      { ok: true },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    if (err instanceof DatabaseNotConfiguredError) {
      return NextResponse.json(
        { error: "Database not configured.", code: "DATABASE_NOT_CONFIGURED" },
        { status: 503 },
      );
    }
    if (err instanceof Error && err.message === "TOKEN_ALREADY_CONSUMED") {
      return NextResponse.json(
        { error: "This password reset link has already been used.", code: "TOKEN_USED" },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { error: "Unable to reset password right now.", code: "SERVER_ERROR" },
      { status: 500 },
    );
  }
}
