import { NextResponse } from "next/server";
import {
  generateOpaqueToken,
  generateUuid,
  hashToken,
} from "@/lib/auth/crypto";
import { isDemoAuthMode } from "@/lib/auth/demo-store";
import { getAppOrigin, sendTransactionalEmail } from "@/lib/auth/email";
import { assertSameOrigin, requireApiAuth } from "@/lib/auth/guards";
import { getClientIp, recordAuditLog } from "@/lib/auth/session";
import { UserRole } from "@/lib/auth/types";
import { createAdminInviteSchema, normalizeEmail } from "@/lib/auth/validation";
import { getDb, type DbRow } from "@/lib/db";

export const dynamic = "force-dynamic";

interface InviteRow extends DbRow {
  id: string;
  email: string;
  status: string;
  expires_at: string | Date;
  accepted_at: string | Date | null;
  revoked_at: string | Date | null;
  created_at: string | Date;
}

export async function GET() {
  const auth = await requireApiAuth({ allowedRoles: [UserRole.ADMIN] });
  if (!auth.ok) return auth.response;

  if (isDemoAuthMode()) {
    return NextResponse.json(
      { invitations: [], demoMode: true },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  const db = await getDb();
  const rows = await db.query<InviteRow>(
    `SELECT id, email, status, expires_at, accepted_at, revoked_at, created_at
     FROM admin_invitations
     ORDER BY created_at DESC
     LIMIT 50`,
  );

  const now = Date.now();
  const invitations = rows.map((row) => {
    const expired =
      row.status === "PENDING" &&
      new Date(String(row.expires_at)).getTime() <= now;
    return {
      id: row.id,
      email: row.email,
      status: expired ? "EXPIRED" : row.status,
      expiresAt: String(row.expires_at),
      acceptedAt: row.accepted_at ? String(row.accepted_at) : null,
      revokedAt: row.revoked_at ? String(row.revoked_at) : null,
      createdAt: String(row.created_at),
    };
  });

  return NextResponse.json(
    { invitations },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const auth = await requireApiAuth({ allowedRoles: [UserRole.ADMIN] });
  if (!auth.ok) return auth.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload.", code: "INVALID_JSON" },
      { status: 400 },
    );
  }

  const parsed = createAdminInviteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid invitation email." },
      { status: 400 },
    );
  }

  const email = normalizeEmail(parsed.data.email);
  const rawToken = generateOpaqueToken(32);
  const tokenHash = hashToken(rawToken);
  const inviteId = generateUuid();
  const nowIso = new Date().toISOString();
  const expiresIso = new Date(
    Date.now() + parsed.data.expiresHours * 3600 * 1000,
  ).toISOString();

  const db = await getDb();
  await db.execute(
    `INSERT INTO admin_invitations (
      id, email, token_hash, invited_by_user_id, status, expires_at, created_at
    ) VALUES ($1, $2, $3, $4, 'PENDING', $5, $6)`,
    [inviteId, email, tokenHash, auth.user.id, expiresIso, nowIso],
  );

  const origin = getAppOrigin(request.headers.get("origin"));
  const inviteUrl = `${origin}/admin/accept-invitation?token=${rawToken}`;
  const emailRes = await sendTransactionalEmail({
    to: email,
    subject: "NearFix Administrator Invitation",
    html: `<p>You have been invited to join NearFix Administration.</p><p>Accept your single-use invitation before it expires: <a href="${inviteUrl}">Accept Invitation</a></p>`,
    text: `Accept your NearFix Administrator invitation: ${inviteUrl}`,
    testMeta: { kind: "ADMIN_INVITE", actionUrl: inviteUrl },
  });

  await recordAuditLog({
    actorUserId: auth.user.id,
    eventType: "ADMIN_INVITATION_CREATED",
    newState: "PENDING",
    ipAddress: getClientIp(request),
    metadata: { recipientEmail: email, emailDelivered: emailRes.delivered },
  });

  return NextResponse.json(
    {
      id: inviteId,
      email,
      expiresAt: expiresIso,
      emailDelivered: emailRes.delivered,
      // Provide direct invite link only to the authenticated Admin who just created it when email is unconfigured
      invitePath: emailRes.delivered
        ? null
        : `/admin/accept-invitation?token=${rawToken}`,
    },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}

export async function DELETE(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const auth = await requireApiAuth({ allowedRoles: [UserRole.ADMIN] });
  if (!auth.ok) return auth.response;

  const url = new URL(request.url);
  const id = url.searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json(
      { error: "Invitation ID is required." },
      { status: 400 },
    );
  }

  const db = await getDb();
  const nowIso = new Date().toISOString();
  const updated = await db.execute(
    `UPDATE admin_invitations
     SET status = 'REVOKED', revoked_at = $1
     WHERE id = $2 AND status = 'PENDING'`,
    [nowIso, id],
  );

  if (updated.rowCount === 0) {
    return NextResponse.json(
      { error: "Pending invitation not found." },
      { status: 404 },
    );
  }

  await recordAuditLog({
    actorUserId: auth.user.id,
    eventType: "ADMIN_INVITATION_REVOKED",
    previousState: "PENDING",
    newState: "REVOKED",
    ipAddress: getClientIp(request),
    metadata: { invitationId: id },
  });

  return NextResponse.json({ ok: true });
}
