import { NextResponse } from "next/server";
import { assertSameOrigin, requireApiAuth } from "@/lib/auth/guards";
import {
  demoRecordToSessionUser,
  getAllDemoAccounts,
  isDemoAuthMode,
  setDemoSessionUser,
  upsertDemoAccount,
} from "@/lib/auth/demo-store";
import {
  getClientIp,
  getCurrentSession,
  recordAuditLog,
} from "@/lib/auth/session";
import { ProviderApplicationStatus, UserRole } from "@/lib/auth/types";
import {
  providerApplicationDraftSchema,
  providerApplicationSubmitSchema,
} from "@/lib/auth/validation";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

function validateOptionalPhoto(photo: string | null | undefined): string | null {
  if (!photo) return null;
  const trimmed = photo.trim();
  if (!trimmed) return null;
  if (
    /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed) &&
    trimmed.length <= 420_000
  ) {
    return trimmed;
  }
  if (/^https?:\/\/.{4,300}$/.test(trimmed)) {
    return trimmed;
  }
  return null;
}

/**
 * GET: Returns the authenticated provider's OWN application record (never exposes admin_notes).
 */
export async function GET() {
  const auth = await requireApiAuth({
    allowedRoles: [UserRole.PROVIDER],
    allowSuspendedSelf: true,
  });
  if (!auth.ok) return auth.response;

  return NextResponse.json(
    {
      application: auth.user.providerApplication,
      user: {
        id: auth.user.id,
        fullName: auth.user.fullName,
        email: auth.user.email,
        phone: auth.user.phone,
        accountStatus: auth.user.accountStatus,
      },
    },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}

/**
 * PATCH: Saves draft onboarding progress server-side (allowed ONLY while DRAFT or REJECTED).
 * Never permits self-approval or role escalation.
 */
export async function PATCH(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const auth = await requireApiAuth({ allowedRoles: [UserRole.PROVIDER] });
  if (!auth.ok) return auth.response;

  const existing = auth.user.providerApplication;
  if (!existing) {
    return NextResponse.json(
      { error: "Provider application record not found.", code: "NOT_FOUND" },
      { status: 404 },
    );
  }

  if (
    existing.status !== ProviderApplicationStatus.DRAFT &&
    existing.status !== ProviderApplicationStatus.REJECTED
  ) {
    return NextResponse.json(
      {
        error: "Application cannot be edited while pending review or approved.",
        code: "APPLICATION_LOCKED",
      },
      { status: 409 },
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

  const parsed = providerApplicationDraftSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Invalid application draft details.",
        code: "VALIDATION_ERROR",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const safePhoto = validateOptionalPhoto(data.profilePhotoUrl);
  const nowIso = new Date().toISOString();

  if (isDemoAuthMode()) {
    const allDemo = await getAllDemoAccounts();
    const found = allDemo.find((a) => a.id === auth.user.id);
    if (!found || !found.providerApplication) {
      return NextResponse.json({ error: "Application not found." }, { status: 404 });
    }
    const updatedRecord = {
      ...found,
      providerApplication: {
        ...found.providerApplication,
        primaryProfession: data.primaryProfession,
        yearsExperience: data.yearsExperience,
        bio: data.bio,
        providerType: data.providerType,
        businessName:
          data.providerType === "BUSINESS" ? (data.businessName ?? null) : null,
        serviceCategories: data.serviceCategories,
        workingAreas: data.workingAreas,
        profilePhotoUrl: null,
        certificationsSummary: data.certificationsSummary ?? null,
      },
    };
    await upsertDemoAccount(updatedRecord);
    const updatedUser = demoRecordToSessionUser(updatedRecord);
    await setDemoSessionUser(updatedUser, false);
    return NextResponse.json(
      { application: updatedUser.providerApplication },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  const db = await getDb();

  await db.execute(
    `UPDATE provider_applications
     SET primary_profession = $1,
         years_experience = $2,
         bio = $3,
         provider_type = $4,
         business_name = $5,
         service_categories = $6,
         working_areas = $7,
         profile_photo_url = $8,
         certifications_summary = $9,
         updated_at = $10
     WHERE id = $11 AND user_id = $12`,
    [
      data.primaryProfession,
      data.yearsExperience,
      data.bio,
      data.providerType,
      data.providerType === "BUSINESS" ? (data.businessName ?? null) : null,
      JSON.stringify(data.serviceCategories),
      JSON.stringify(data.workingAreas),
      safePhoto,
      data.certificationsSummary ?? null,
      nowIso,
      existing.id,
      auth.user.id,
    ],
  );

  const refreshed = await getCurrentSession();
  return NextResponse.json(
    { application: refreshed?.user.providerApplication ?? null },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}

/**
 * POST: Validates and submits the provider application, setting status to PENDING.
 * Prevents duplicate submissions and never grants APPROVED permissions automatically.
 */
export async function POST(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const auth = await requireApiAuth({ allowedRoles: [UserRole.PROVIDER] });
  if (!auth.ok) return auth.response;

  const existing = auth.user.providerApplication;
  if (!existing) {
    return NextResponse.json(
      { error: "Provider application record not found.", code: "NOT_FOUND" },
      { status: 404 },
    );
  }

  if (existing.status === ProviderApplicationStatus.PENDING) {
    return NextResponse.json(
      {
        error: "Your application has already been submitted and is under review.",
        code: "ALREADY_SUBMITTED",
      },
      { status: 409 },
    );
  }

  if (existing.status === ProviderApplicationStatus.APPROVED) {
    return NextResponse.json(
      { error: "Your provider account is already approved.", code: "ALREADY_APPROVED" },
      { status: 409 },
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

  const parsed = providerApplicationSubmitSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Please complete all required application fields.",
        code: "VALIDATION_ERROR",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const safePhoto = validateOptionalPhoto(data.profilePhotoUrl);
  const nowIso = new Date().toISOString();

  if (isDemoAuthMode()) {
    const allDemo = await getAllDemoAccounts();
    const found = allDemo.find((a) => a.id === auth.user.id);
    if (!found || !found.providerApplication) {
      return NextResponse.json({ error: "Application not found." }, { status: 404 });
    }
    const updatedRecord = {
      ...found,
      providerApplication: {
        ...found.providerApplication,
        primaryProfession: data.primaryProfession,
        yearsExperience: data.yearsExperience,
        bio: data.bio,
        providerType: data.providerType,
        businessName:
          data.providerType === "BUSINESS" ? (data.businessName ?? null) : null,
        serviceCategories: data.serviceCategories,
        workingAreas: data.workingAreas,
        profilePhotoUrl: null,
        certificationsSummary: data.certificationsSummary ?? null,
        status: ProviderApplicationStatus.PENDING,
        rejectionReason: null,
        submittedAt: nowIso,
      },
    };
    await upsertDemoAccount(updatedRecord);
    const updatedUser = demoRecordToSessionUser(updatedRecord);
    await setDemoSessionUser(updatedUser, false);
    return NextResponse.json(
      {
        application: updatedUser.providerApplication,
        destination: "/provider/application-status",
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  const db = await getDb();

  await db.withTransaction(async (tx) => {
    await tx.execute(
      `UPDATE provider_applications
       SET primary_profession = $1,
           years_experience = $2,
           bio = $3,
           provider_type = $4,
           business_name = $5,
           service_categories = $6,
           working_areas = $7,
           profile_photo_url = $8,
           certifications_summary = $9,
           status = $10,
           rejection_reason = NULL,
           submitted_at = $11,
           updated_at = $12
       WHERE id = $13 AND user_id = $14`,
      [
        data.primaryProfession,
        data.yearsExperience,
        data.bio,
        data.providerType,
        data.providerType === "BUSINESS" ? (data.businessName ?? null) : null,
        JSON.stringify(data.serviceCategories),
        JSON.stringify(data.workingAreas),
        safePhoto,
        data.certificationsSummary ?? null,
        ProviderApplicationStatus.PENDING,
        nowIso,
        nowIso,
        existing.id,
        auth.user.id,
      ],
    );

    if (safePhoto) {
      await tx.execute(
        `UPDATE users SET avatar_url = $1, updated_at = $2 WHERE id = $3`,
        [safePhoto, nowIso, auth.user.id],
      );
    }
  });

  await recordAuditLog({
    actorUserId: auth.user.id,
    targetUserId: auth.user.id,
    eventType:
      existing.status === ProviderApplicationStatus.REJECTED
        ? "PROVIDER_APPLICATION_RESUBMITTED"
        : "PROVIDER_APPLICATION_SUBMITTED",
    previousState: existing.status,
    newState: ProviderApplicationStatus.PENDING,
    ipAddress: getClientIp(request),
  });

  const refreshed = await getCurrentSession();
  return NextResponse.json(
    {
      application: refreshed?.user.providerApplication ?? null,
      destination: "/provider/application-status",
    },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
