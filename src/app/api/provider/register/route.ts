import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { generateUuid, hashPassword } from "@/lib/auth/crypto";
import {
  demoRecordToSessionUser,
  getAllDemoAccounts,
  hashDemoPassword,
  isDemoAuthMode,
  setDemoSessionUser,
  upsertDemoAccount,
  type DemoAccountRecord,
} from "@/lib/auth/demo-store";
import { assertSameOrigin } from "@/lib/auth/guards";
import { checkRateLimit } from "@/lib/auth/rate-limit";
import {
  createSessionForUser,
  getClientIp,
  getCurrentSession,
  recordAuditLog,
} from "@/lib/auth/session";
import {
  AccountStatus,
  ProviderApplicationStatus,
  UserRole,
} from "@/lib/auth/types";
import {
  normalizeEmail,
  providerRegisterAccountSchema,
} from "@/lib/auth/validation";
import { DatabaseNotConfiguredError, getDb } from "@/lib/db";

function generateProviderRef(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `NF-PRV-${year}-${suffix}`;
}

/**
 * Step 1 of Provider Onboarding: establishes a real persisted PROVIDER user
 * with a DRAFT provider_applications record and valid HttpOnly session so
 * steps 2–6 can save drafts securely server-side without ever storing plaintext passwords.
 */
export async function POST(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const ip = getClientIp(request);
  const rl = checkRateLimit(`reg:prv:${ip}`, 10, 15 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many registration attempts. Please try again later.", code: "RATE_LIMITED" },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } },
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

  const parsed = providerRegisterAccountSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Please check your personal details.",
        code: "VALIDATION_ERROR",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const { fullName, email: rawEmail, phone, password } = parsed.data;
  const email = normalizeEmail(rawEmail);

  if (isDemoAuthMode()) {
    const allDemo = await getAllDemoAccounts();
    const dup = allDemo.find((a) => a.email === email || (phone && a.phone === phone));
    if (dup) {
      return NextResponse.json(
        {
          error:
            dup.phone === phone && dup.email !== email
              ? "An account with this mobile number already exists."
              : "An account with this email address already exists. Sign in to resume your application.",
          code: "DUPLICATE_ACCOUNT",
        },
        { status: 409 },
      );
    }

    const nowIso = new Date().toISOString();
    const refCode = generateProviderRef();
    const record: DemoAccountRecord = {
      id: `demo-prv-${generateUuid().slice(0, 8)}`,
      fullName,
      email,
      phone,
      passwordHash: hashDemoPassword(password),
      role: UserRole.PROVIDER,
      accountStatus: AccountStatus.ACTIVE,
      emailVerified: true,
      createdAt: nowIso,
      providerApplication: {
        id: `demo-app-${generateUuid().slice(0, 8)}`,
        referenceCode: refCode,
        status: ProviderApplicationStatus.DRAFT,
        primaryProfession: "",
        yearsExperience: 0,
        bio: "",
        providerType: "INDIVIDUAL",
        businessName: null,
        serviceCategories: [],
        workingAreas: [],
        profilePhotoUrl: null,
        certificationsSummary: null,
        rejectionReason: null,
        submittedAt: null,
        reviewedAt: null,
      },
    };

    await upsertDemoAccount(record);
    const sessionUser = demoRecordToSessionUser(record);
    await setDemoSessionUser(sessionUser, false);

    return NextResponse.json(
      { user: sessionUser, referenceCode: refCode, demoMode: true },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const db = await getDb();
    const existing = await db.queryOne<{ id: string; email: string; phone: string | null }>(
      `SELECT id, email, phone FROM users WHERE email = $1 OR phone = $2`,
      [email, phone],
    );
    if (existing) {
      return NextResponse.json(
        {
          error:
            existing.phone === phone && existing.email !== email
              ? "An account with this mobile number already exists."
              : "An account with this email address already exists. Sign in to resume your application.",
          code: "DUPLICATE_ACCOUNT",
        },
        { status: 409 },
      );
    }

    const userId = generateUuid();
    const appId = generateUuid();
    const refCode = generateProviderRef();
    const passwordHash = await hashPassword(password);
    const nowIso = new Date().toISOString();

    await db.withTransaction(async (tx) => {
      await tx.execute(
        `INSERT INTO users (
          id, full_name, email, phone, password_hash, role, account_status,
          mfa_enabled, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [
          userId,
          fullName,
          email,
          phone,
          passwordHash,
          UserRole.PROVIDER,
          AccountStatus.ACTIVE,
          false,
          nowIso,
          nowIso,
        ],
      );

      await tx.execute(
        `INSERT INTO provider_applications (
          id, reference_code, user_id, status, primary_profession,
          years_experience, bio, provider_type, service_categories,
          working_areas, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, '', 0, '', 'INDIVIDUAL', '[]', '[]', $5, $6)`,
        [appId, refCode, userId, ProviderApplicationStatus.DRAFT, nowIso, nowIso],
      );
    });

    await createSessionForUser({
      userId,
      role: UserRole.PROVIDER,
      rememberMe: false,
      ipAddress: ip,
      userAgent: request.headers.get("user-agent"),
    });

    await recordAuditLog({
      actorUserId: userId,
      targetUserId: userId,
      eventType: "PROVIDER_DRAFT_STARTED",
      newState: ProviderApplicationStatus.DRAFT,
      ipAddress: ip,
    });

    const restored = await getCurrentSession();

    return NextResponse.json(
      {
        user: restored?.user ?? null,
        referenceCode: refCode,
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
    return NextResponse.json(
      { error: "Unable to start provider application right now.", code: "SERVER_ERROR" },
      { status: 500 },
    );
  }
}
