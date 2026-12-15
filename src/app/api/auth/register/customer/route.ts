import { NextResponse } from "next/server";
import {
  generateOpaqueToken,
  generateUuid,
  hashPassword,
  hashToken,
} from "@/lib/auth/crypto";
import {
  demoRecordToSessionUser,
  getAllDemoAccounts,
  hashDemoPassword,
  isDemoAuthMode,
  setDemoSessionUser,
  upsertDemoAccount,
  type DemoAccountRecord,
} from "@/lib/auth/demo-store";
import { getAppOrigin, sendTransactionalEmail } from "@/lib/auth/email";
import { assertSameOrigin, getPostLoginDestination } from "@/lib/auth/guards";
import { checkRateLimit } from "@/lib/auth/rate-limit";
import {
  createSessionForUser,
  getClientIp,
  getCurrentSession,
  recordAuditLog,
} from "@/lib/auth/session";
import { AccountStatus, UserRole } from "@/lib/auth/types";
import {
  customerRegisterSchema,
  normalizeEmail,
} from "@/lib/auth/validation";
import { DatabaseNotConfiguredError, getDb } from "@/lib/db";

export async function POST(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const ip = getClientIp(request);
  const rl = checkRateLimit(`reg:cust:${ip}`, 12, 15 * 60 * 1000);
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

  const parsed = customerRegisterSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Please check your registration details.",
        code: "VALIDATION_ERROR",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const { fullName, email: rawEmail, phone, password } = parsed.data;
  const email = normalizeEmail(rawEmail);

  if (isDemoAuthMode()) {
    const existingAll = await getAllDemoAccounts();
    const dup = existingAll.find((a) => a.email === email || (phone && a.phone === phone));
    if (dup) {
      return NextResponse.json(
        {
          error:
            dup.phone === phone && dup.email !== email
              ? "An account with this mobile number already exists."
              : "An account with this email address already exists.",
          code: "DUPLICATE_ACCOUNT",
        },
        { status: 409 },
      );
    }

    const record: DemoAccountRecord = {
      id: `demo-cust-${generateUuid().slice(0, 8)}`,
      fullName,
      email,
      phone,
      passwordHash: hashDemoPassword(password),
      role: UserRole.CUSTOMER,
      accountStatus: AccountStatus.ACTIVE,
      emailVerified: true,
      createdAt: new Date().toISOString(),
      providerApplication: null,
    };

    await upsertDemoAccount(record);
    const sessionUser = demoRecordToSessionUser(record);
    await setDemoSessionUser(sessionUser, false);

    return NextResponse.json(
      {
        user: sessionUser,
        destination: getPostLoginDestination(sessionUser),
        emailVerificationSent: false,
        emailDeliveryStatus: "demo",
        demoMode: true,
      },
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
      const isPhoneDup = existing.phone === phone && existing.email !== email;
      return NextResponse.json(
        {
          error: isPhoneDup
            ? "An account with this mobile number already exists."
            : "An account with this email address already exists.",
          code: "DUPLICATE_ACCOUNT",
        },
        { status: 409 },
      );
    }

    const userId = generateUuid();
    const passwordHash = await hashPassword(password);
    const nowIso = new Date().toISOString();
    const verifyRawToken = generateOpaqueToken(32);
    const verifyTokenHash = hashToken(verifyRawToken);
    const verifyExpiresIso = new Date(Date.now() + 24 * 3600 * 1000).toISOString();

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
          UserRole.CUSTOMER,
          AccountStatus.ACTIVE,
          false,
          nowIso,
          nowIso,
        ],
      );

      await tx.execute(
        `INSERT INTO auth_tokens (id, user_id, type, token_hash, expires_at, created_at)
         VALUES ($1, $2, 'EMAIL_VERIFY', $3, $4, $5)`,
        [generateUuid(), userId, verifyTokenHash, verifyExpiresIso, nowIso],
      );
    });

    await createSessionForUser({
      userId,
      role: UserRole.CUSTOMER,
      rememberMe: false,
      ipAddress: ip,
      userAgent: request.headers.get("user-agent"),
    });

    const origin = getAppOrigin(request.headers.get("origin"));
    const verifyUrl = `${origin}/verify-email?token=${verifyRawToken}`;
    const emailResult = await sendTransactionalEmail({
      to: email,
      subject: "Verify your NearFix email address",
      html: `<p>Welcome to NearFix, ${fullName}.</p><p>Verify your email address by opening this link (valid for 24 hours): <a href="${verifyUrl}">Verify Email</a></p>`,
      text: `Welcome to NearFix, ${fullName}. Verify your email: ${verifyUrl}`,
      testMeta: { kind: "EMAIL_VERIFY", actionUrl: verifyUrl },
    });

    await recordAuditLog({
      actorUserId: userId,
      targetUserId: userId,
      eventType: "CUSTOMER_REGISTERED",
      newState: UserRole.CUSTOMER,
      ipAddress: ip,
    });

    const restored = await getCurrentSession();
    const destination = restored
      ? getPostLoginDestination(restored.user)
      : "/customer/dashboard";

    return NextResponse.json(
      {
        user: restored?.user ?? null,
        destination,
        emailVerificationSent: emailResult.delivered,
        emailDeliveryStatus: emailResult.provider,
      },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    if (err instanceof DatabaseNotConfiguredError) {
      return NextResponse.json(
        {
          error: "Authentication database is not configured yet in this environment.",
          code: "DATABASE_NOT_CONFIGURED",
        },
        { status: 503 },
      );
    }
    return NextResponse.json(
      { error: "Unable to create account right now. Please try again.", code: "SERVER_ERROR" },
      { status: 500 },
    );
  }
}
