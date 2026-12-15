import { NextResponse } from "next/server";
import {
  demoRecordToSessionUser,
  getAllDemoAccounts,
  isDemoAuthMode,
  setDemoSessionUser,
  upsertDemoAccount,
} from "@/lib/auth/demo-store";
import { assertSameOrigin, requireApiAuth } from "@/lib/auth/guards";
import {
  getClientIp,
  getCurrentSession,
  recordAuditLog,
} from "@/lib/auth/session";
import { updateProfileSchema } from "@/lib/auth/validation";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

function validateAvatarData(raw: unknown): string | null | undefined {
  if (raw === undefined) return undefined;
  if (raw === null || raw === "") return null;
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (
    /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed) &&
    trimmed.length <= 420_000
  ) {
    return trimmed;
  }
  if (/^https?:\/\/.{4,300}$/.test(trimmed)) {
    return trimmed;
  }
  return undefined;
}

/**
 * GET: Returns only the authenticated user's own account profile.
 */
export async function GET() {
  const auth = await requireApiAuth({ allowSuspendedSelf: true });
  if (!auth.ok) return auth.response;

  return NextResponse.json(
    { user: auth.user },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}

/**
 * PATCH: Updates only safe self-managed profile fields (fullName, phone, avatarUrl).
 * Strictly ignores role, accountStatus, or provider approval status to prevent privilege escalation.
 */
export async function PATCH(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const auth = await requireApiAuth();
  if (!auth.ok) return auth.response;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Ownership check: reject any attempt to target another userId
  if (body.userId && body.userId !== auth.user.id) {
    return NextResponse.json(
      { error: "Cannot modify another user's profile.", code: "OWNERSHIP_DENIED" },
      { status: 403 },
    );
  }

  const parsed = updateProfileSchema.safeParse({
    fullName: body.fullName,
    phone: body.phone,
  });

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Invalid profile details.",
        code: "VALIDATION_ERROR",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const avatarResult = validateAvatarData(body.avatarUrl);
  if (body.avatarUrl !== undefined && avatarResult === undefined) {
    return NextResponse.json(
      { error: "Profile image must be a valid JPG, PNG, or WebP under 300KB." },
      { status: 400 },
    );
  }

  const { fullName, phone } = parsed.data;

  if (isDemoAuthMode()) {
    const allDemo = await getAllDemoAccounts();
    const existing = allDemo.find((a) => a.id === auth.user.id);
    if (!existing) {
      return NextResponse.json({ error: "Account not found." }, { status: 404 });
    }
    const updatedRecord = {
      ...existing,
      fullName,
      phone,
    };
    await upsertDemoAccount(updatedRecord);
    const updatedUser = demoRecordToSessionUser(updatedRecord);
    await setDemoSessionUser(updatedUser, false);
    return NextResponse.json(
      { user: updatedUser, demoMode: true },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  const db = await getDb();

  if (phone) {
    const conflict = await db.queryOne<{ id: string }>(
      `SELECT id FROM users WHERE phone = $1 AND id <> $2`,
      [phone, auth.user.id],
    );
    if (conflict) {
      return NextResponse.json(
        { error: "This mobile number is already used by another account." },
        { status: 409 },
      );
    }
  }

  const nowIso = new Date().toISOString();
  if (avatarResult !== undefined) {
    await db.execute(
      `UPDATE users SET full_name = $1, phone = $2, avatar_url = $3, updated_at = $4 WHERE id = $5`,
      [fullName, phone, avatarResult, nowIso, auth.user.id],
    );
  } else {
    await db.execute(
      `UPDATE users SET full_name = $1, phone = $2, updated_at = $3 WHERE id = $4`,
      [fullName, phone, nowIso, auth.user.id],
    );
  }

  await recordAuditLog({
    actorUserId: auth.user.id,
    targetUserId: auth.user.id,
    eventType: "PROFILE_UPDATED",
    ipAddress: getClientIp(request),
  });

  const refreshed = await getCurrentSession();
  return NextResponse.json(
    { user: refreshed?.user ?? null },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
