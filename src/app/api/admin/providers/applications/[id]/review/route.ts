import { NextResponse } from "next/server";
import {
  getAllDemoAccounts,
  isDemoAuthMode,
  readDemoVault,
  upsertDemoAccount,
  writeDemoVault,
} from "@/lib/auth/demo-store";
import { assertSameOrigin, requireApiAuth } from "@/lib/auth/guards";
import {
  getClientIp,
  recordAuditLog,
  revokeAllSessionsForUser,
} from "@/lib/auth/session";
import {
  AccountStatus,
  ProviderApplicationStatus,
  UserRole,
} from "@/lib/auth/types";
import { providerReviewSchema } from "@/lib/auth/validation";
import { getDb, type DbRow } from "@/lib/db";

interface AppLookupRow extends DbRow {
  id: string;
  user_id: string;
  status: string;
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const auth = await requireApiAuth({ allowedRoles: [UserRole.ADMIN] });
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  if (!id) {
    return NextResponse.json(
      { error: "Application ID is required." },
      { status: 400 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = providerReviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid review payload." },
      { status: 400 },
    );
  }

  const { action, rejectionReason, adminNotes } = parsed.data;
  if (action === "REJECT" && (!rejectionReason || rejectionReason.length < 5)) {
    return NextResponse.json(
      { error: "Please provide a clear applicant-facing rejection reason." },
      { status: 400 },
    );
  }

  if (isDemoAuthMode()) {
    const allDemo = await getAllDemoAccounts();
    const targetAcc = allDemo.find((a) => a.providerApplication?.id === id);
    if (!targetAcc || !targetAcc.providerApplication) {
      return NextResponse.json({ error: "Provider application not found." }, { status: 404 });
    }
    const prevStatus = targetAcc.providerApplication.status;
    const nextStatus =
      action === "APPROVE"
        ? ProviderApplicationStatus.APPROVED
        : action === "REJECT"
          ? ProviderApplicationStatus.REJECTED
          : ProviderApplicationStatus.SUSPENDED;
    const nextAccountStatus =
      action === "SUSPEND" ? AccountStatus.SUSPENDED : AccountStatus.ACTIVE;

    const vault = await readDemoVault();
    const isCustom = vault.accounts.some((a) => a.id === targetAcc.id);
    if (isCustom) {
      await upsertDemoAccount({
        ...targetAcc,
        accountStatus: nextAccountStatus,
        providerApplication: {
          ...targetAcc.providerApplication,
          status: nextStatus,
          rejectionReason:
            action === "REJECT" || action === "SUSPEND"
              ? (rejectionReason ?? null)
              : null,
          reviewedAt: new Date().toISOString(),
        },
      });
    } else {
      vault.overrides[id] = {
        status: nextStatus,
        accountStatus: nextAccountStatus,
        rejectionReason:
          action === "REJECT" || action === "SUSPEND"
            ? (rejectionReason ?? null)
            : null,
      };
      await writeDemoVault(vault);
    }

    return NextResponse.json(
      {
        ok: true,
        applicationId: id,
        previousStatus: prevStatus,
        status: nextStatus,
        demoMode: true,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  const db = await getDb();
  const app = await db.queryOne<AppLookupRow>(
    `SELECT id, user_id, status FROM provider_applications WHERE id = $1`,
    [id],
  );

  if (!app) {
    return NextResponse.json(
      { error: "Provider application not found." },
      { status: 404 },
    );
  }

  if (app.user_id === auth.user.id) {
    return NextResponse.json(
      { error: "You cannot review or approve your own application." },
      { status: 403 },
    );
  }

  const nextStatus: ProviderApplicationStatus =
    action === "APPROVE"
      ? ProviderApplicationStatus.APPROVED
      : action === "REJECT"
        ? ProviderApplicationStatus.REJECTED
        : ProviderApplicationStatus.SUSPENDED;

  const nextAccountStatus: AccountStatus =
    action === "SUSPEND" ? AccountStatus.SUSPENDED : AccountStatus.ACTIVE;

  const nowIso = new Date().toISOString();

  await db.withTransaction(async (tx) => {
    await tx.execute(
      `UPDATE provider_applications
       SET status = $1,
           rejection_reason = $2,
           admin_notes = COALESCE($3, admin_notes),
           reviewed_by_user_id = $4,
           reviewed_at = $5,
           updated_at = $6
       WHERE id = $7`,
      [
        nextStatus,
        action === "REJECT" || action === "SUSPEND"
          ? (rejectionReason ?? null)
          : null,
        adminNotes ?? null,
        auth.user.id,
        nowIso,
        nowIso,
        app.id,
      ],
    );

    await tx.execute(
      `UPDATE users SET account_status = $1, updated_at = $2 WHERE id = $3`,
      [nextAccountStatus, nowIso, app.user_id],
    );
  });

  if (action === "SUSPEND") {
    await revokeAllSessionsForUser(app.user_id);
  }

  await recordAuditLog({
    actorUserId: auth.user.id,
    targetUserId: app.user_id,
    eventType: `PROVIDER_APPLICATION_${action}D`,
    previousState: app.status,
    newState: nextStatus,
    reason: rejectionReason ?? adminNotes ?? null,
    ipAddress: getClientIp(request),
    metadata: { applicationId: app.id },
  });

  return NextResponse.json(
    {
      ok: true,
      applicationId: app.id,
      previousStatus: app.status,
      status: nextStatus,
    },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
