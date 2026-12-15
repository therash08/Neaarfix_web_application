import { NextResponse } from "next/server";
import {
  generateUuid,
  hashPassword,
  hashToken,
} from "@/lib/auth/crypto";
import { assertSameOrigin } from "@/lib/auth/guards";
import { checkRateLimit } from "@/lib/auth/rate-limit";
import {
  createSessionForUser,
  getClientIp,
  getCurrentSession,
  recordAuditLog,
} from "@/lib/auth/session";
import { AccountStatus, UserRole } from "@/lib/auth/types";
import { acceptAdminInviteSchema } from "@/lib/auth/validation";
import { DatabaseNotConfiguredError, getDb, type DbRow } from "@/lib/db";

export const dynamic = "force-dynamic";

interface InviteLookupRow extends DbRow {
  id: string;
  email: string;
  status: string;
  expires_at: string | Date;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const rawToken = url.searchParams.get("token")?.trim();

  if (!rawToken || rawToken.length < 16) {
    return NextResponse.json(
      { valid: false, reason: "INVITATION_REQUIRED" },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const db = await getDb();
    const row = await db.queryOne<InviteLookupRow>(
      `SELECT id, email, status, expires_at FROM admin_invitations WHERE token_hash = $1`,
      [hashToken(rawToken)],
    );

    if (!row) {
      return NextResponse.json(
        { valid: false, reason: "INVALID_INVITATION" },
        { status: 200, headers: { "Cache-Control": "no-store" } },
      );
    }

    if (row.status !== "PENDING") {
      return NextResponse.json(
        { valid: false, reason: `INVITATION_${row.status}` },
        { status: 200, headers: { "Cache-Control": "no-store" } },
      );
    }

    if (new Date(String(row.expires_at)).getTime() <= Date.now()) {
      return NextResponse.json(
        { valid: false, reason: "INVITATION_EXPIRED" },
        { status: 200, headers: { "Cache-Control": "no-store" } },
      );
    }

    return NextResponse.json(
      { valid: true, email: row.email, expiresAt: String(row.expires_at) },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    if (err instanceof DatabaseNotConfiguredError) {
      return NextResponse.json(
        { valid: false, reason: "DATABASE_NOT_CONFIGURED" },
        { status: 503 },
      );
    }
    return NextResponse.json(
      { valid: false, reason: "SERVER_ERROR" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const ip = getClientIp(request);
  const rl = checkRateLimit(`admin-invite-accept:${ip}`, 10, 15 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many attempts. Please wait a few minutes.", code: "RATE_LIMITED" },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload.", code: "INVALID_JSON" },
      { status: 400 },
    );
  }

  const parsed = acceptAdminInviteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Please check your details.",
        code: "VALIDATION_ERROR",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const { token, fullName, password } = parsed.data;

  try {
    const db = await getDb();
    const tokenHash = hashToken(token);
    const invite = await db.queryOne<InviteLookupRow>(
      `SELECT id, email, status, expires_at FROM admin_invitations WHERE token_hash = $1`,
      [tokenHash],
    );

    if (!invite || invite.status !== "PENDING") {
      return NextResponse.json(
        {
          error: "This administrator invitation is invalid or has already been used.",
          code: "INVALID_INVITATION",
        },
        { status: 400 },
      );
    }

    if (new Date(String(invite.expires_at)).getTime() <= Date.now()) {
      await db.execute(
        `UPDATE admin_invitations SET status = 'EXPIRED' WHERE id = $1 AND status = 'PENDING'`,
        [invite.id],
      );
      return NextResponse.json(
        {
          error: "This administrator invitation has expired.",
          code: "INVITATION_EXPIRED",
        },
        { status: 400 },
      );
    }

    const passwordHash = await hashPassword(password);
    const nowIso = new Date().toISOString();
    let adminUserId = generateUuid();

    await db.withTransaction(async (tx) => {
      // Atomic single-use consumption prevents race-condition reuse
      const consumed = await tx.execute(
        `UPDATE admin_invitations
         SET status = 'ACCEPTED', accepted_at = $1
         WHERE id = $2 AND status = 'PENDING'`,
        [nowIso, invite.id],
      );
      if (consumed.rowCount === 0) {
        throw new Error("INVITE_ALREADY_USED");
      }

      const existingUser = await tx.queryOne<{ id: string }>(
        `SELECT id FROM users WHERE email = $1`,
        [invite.email],
      );

      if (existingUser) {
        adminUserId = existingUser.id;
        await tx.execute(
          `UPDATE users
           SET full_name = $1, password_hash = $2, role = $3, account_status = $4,
               email_verified_at = COALESCE(email_verified_at, $5), updated_at = $6
           WHERE id = $7`,
          [
            fullName,
            passwordHash,
            UserRole.ADMIN,
            AccountStatus.ACTIVE,
            nowIso,
            nowIso,
            adminUserId,
          ],
        );
      } else {
        await tx.execute(
          `INSERT INTO users (
            id, full_name, email, password_hash, role, account_status,
            email_verified_at, mfa_enabled, created_at, updated_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
          [
            adminUserId,
            fullName,
            invite.email,
            passwordHash,
            UserRole.ADMIN,
            AccountStatus.ACTIVE,
            nowIso,
            false,
            nowIso,
            nowIso,
          ],
        );
      }
    });

    await createSessionForUser({
      userId: adminUserId,
      role: UserRole.ADMIN,
      rememberMe: false,
      ipAddress: ip,
      userAgent: request.headers.get("user-agent"),
    });

    await recordAuditLog({
      actorUserId: adminUserId,
      targetUserId: adminUserId,
      eventType: "ADMIN_INVITATION_ACCEPTED",
      previousState: "PENDING",
      newState: UserRole.ADMIN,
      ipAddress: ip,
      metadata: { invitationId: invite.id },
    });

    const restored = await getCurrentSession();
    return NextResponse.json(
      {
        user: restored?.user ?? null,
        destination: "/admin/dashboard",
      },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    if (err instanceof DatabaseNotConfiguredError) {
      return NextResponse.json(
        { error: "Database not configured.", code: "DATABASE_NOT_CONFIGURED" },
        { status: 503 },
      );
    }
    if (err instanceof Error && err.message === "INVITE_ALREADY_USED") {
      return NextResponse.json(
        { error: "This invitation has already been used.", code: "INVITATION_ACCEPTED" },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { error: "Unable to complete administrator setup.", code: "SERVER_ERROR" },
      { status: 500 },
    );
  }
}
