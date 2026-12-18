import { NextResponse } from "next/server";
import {
  decryptSecret,
  hashToken,
  verifyPassword,
  verifyTotpCode,
} from "@/lib/auth/crypto";
import {
  demoRecordToSessionUser,
  getAllDemoAccounts,
  hashDemoPassword,
  isDemoAuthMode,
  setDemoSessionUser,
} from "@/lib/auth/demo-store";
import { assertSameOrigin, getPostLoginDestination } from "@/lib/auth/guards";
import { checkRateLimit, resetRateLimitKey } from "@/lib/auth/rate-limit";
import {
  createSessionForUser,
  getClientIp,
  getCurrentSession,
  recordAuditLog,
} from "@/lib/auth/session";
import { AccountStatus, UserRole } from "@/lib/auth/types";
import { loginSchema, normalizeEmail } from "@/lib/auth/validation";
import { DatabaseNotConfiguredError, getDb, type DbRow } from "@/lib/db";

interface LoginUserRow extends DbRow {
  id: string;
  email: string;
  password_hash: string | null;
  role: string;
  account_status: string;
  mfa_enabled: boolean | number;
  mfa_secret_encrypted: string | null;
  mfa_recovery_hashes: string | null;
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

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Invalid login credentials.",
        code: "VALIDATION_ERROR",
      },
      { status: 400 },
    );
  }

  const ip = getClientIp(request);
  const email = normalizeEmail(parsed.data.email);
  const rateKey = `login:${ip}:${email}`;
  const maxAttempts = parsed.data.intendedRole === UserRole.ADMIN ? 5 : 10;
  const rl = checkRateLimit(rateKey, maxAttempts, 15 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      {
        error: "Too many login attempts. Please wait a few minutes and try again.",
        code: "RATE_LIMITED",
      },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } },
    );
  }

  if (isDemoAuthMode()) {
    const allDemo = await getAllDemoAccounts();
    const matched = allDemo.find((a) => a.email === email);
    const pwOk =
      matched && matched.passwordHash === hashDemoPassword(parsed.data.password);

    if (!matched || !pwOk) {
      return NextResponse.json(
        { error: "Invalid email address or password.", code: "INVALID_CREDENTIALS" },
        { status: 401, headers: { "Cache-Control": "no-store" } },
      );
    }

    if (
      parsed.data.intendedRole &&
      parsed.data.intendedRole !== matched.role
    ) {
      const recoveryPortal =
        matched.role === UserRole.PROVIDER
          ? "/login/provider"
          : matched.role === UserRole.ADMIN
            ? "/login/admin"
            : "/login/customer";
      return NextResponse.json(
        {
          error:
            parsed.data.intendedRole === UserRole.ADMIN
              ? "This account does not have administrator authorization."
              : `This account is registered under a different portal.`,
          code:
            parsed.data.intendedRole === UserRole.ADMIN
              ? "ADMIN_ACCESS_DENIED"
              : "ROLE_PORTAL_MISMATCH",
          recoveryPortal,
        },
        { status: 403, headers: { "Cache-Control": "no-store" } },
      );
    }

    resetRateLimitKey(rateKey);
    const sessionUser = demoRecordToSessionUser(matched);
    await setDemoSessionUser(sessionUser, parsed.data.rememberMe);

    const url = new URL(request.url);
    const requestedNext =
      (body as { next?: string })?.next ?? url.searchParams.get("next");

    return NextResponse.json(
      {
        user: sessionUser,
        destination: getPostLoginDestination(sessionUser, requestedNext),
        demoMode: true,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const db = await getDb();
    const userRow = await db.queryOne<LoginUserRow>(
      `SELECT id, email, password_hash, role, account_status, mfa_enabled, mfa_secret_encrypted, mfa_recovery_hashes
       FROM users WHERE email = $1`,
      [email],
    );

    const passwordOk = userRow
      ? await verifyPassword(parsed.data.password, userRow.password_hash)
      : false;

    if (!userRow || !passwordOk) {
      await recordAuditLog({
        targetUserId: userRow?.id ?? null,
        eventType: "LOGIN_FAILED",
        reason: "Invalid credentials",
        ipAddress: ip,
      });
      return NextResponse.json(
        { error: "Invalid email address or password.", code: "INVALID_CREDENTIALS" },
        { status: 401, headers: { "Cache-Control": "no-store" } },
      );
    }

    const actualRole = userRow.role as UserRole;
    const status = userRow.account_status as AccountStatus;

    if (status === AccountStatus.DISABLED) {
      return NextResponse.json(
        { error: "This account has been disabled.", code: "ACCOUNT_DISABLED" },
        { status: 403 },
      );
    }

    // Strict server-side portal separation when intendedRole is specified
    if (
      parsed.data.intendedRole &&
      parsed.data.intendedRole !== actualRole
    ) {
      await recordAuditLog({
        actorUserId: userRow.id,
        targetUserId: userRow.id,
        eventType:
          parsed.data.intendedRole === UserRole.ADMIN
            ? "ADMIN_PORTAL_UNAUTHORIZED_ATTEMPT"
            : "ROLE_PORTAL_MISMATCH_ATTEMPT",
        reason: `Role ${actualRole} attempted ${parsed.data.intendedRole} login`,
        ipAddress: ip,
      });
      const recoveryPortal =
        actualRole === UserRole.PROVIDER
          ? "/login/provider"
          : actualRole === UserRole.ADMIN
            ? "/login/admin"
            : "/login/customer";
      return NextResponse.json(
        {
          error:
            parsed.data.intendedRole === UserRole.ADMIN
              ? "This account does not have administrator authorization."
              : "This account belongs to a different portal.",
          code:
            parsed.data.intendedRole === UserRole.ADMIN
              ? "ADMIN_ACCESS_DENIED"
              : "ROLE_PORTAL_MISMATCH",
          recoveryPortal,
        },
        { status: 403, headers: { "Cache-Control": "no-store" } },
      );
    }

    // Enforce TOTP MFA when enabled on account
    let mfaVerified = false;
    if (Boolean(userRow.mfa_enabled) && userRow.mfa_secret_encrypted) {
      const submittedCode = parsed.data.totpCode?.trim();
      if (!submittedCode) {
        return NextResponse.json(
          {
            error: "Enter the 6-digit code from your authenticator app.",
            code: "MFA_REQUIRED",
            mfaRequired: true,
          },
          { status: 200, headers: { "Cache-Control": "no-store" } },
        );
      }

      const secret = decryptSecret(userRow.mfa_secret_encrypted);
      const totpOk = verifyTotpCode(secret, submittedCode);
      let recoveryUsed = false;

      if (!totpOk && userRow.mfa_recovery_hashes) {
        try {
          const hashes: string[] = JSON.parse(userRow.mfa_recovery_hashes);
          const candidateHash = hashToken(submittedCode.toUpperCase());
          const idx = hashes.indexOf(candidateHash);
          if (idx >= 0) {
            recoveryUsed = true;
            hashes.splice(idx, 1);
            await db.execute(
              `UPDATE users SET mfa_recovery_hashes = $1, updated_at = $2 WHERE id = $3`,
              [JSON.stringify(hashes), new Date().toISOString(), userRow.id],
            );
          }
        } catch {
          // ignore malformed recovery JSON
        }
      }

      if (!totpOk && !recoveryUsed) {
        await recordAuditLog({
          actorUserId: userRow.id,
          targetUserId: userRow.id,
          eventType: "MFA_FAILED",
          ipAddress: ip,
        });
        return NextResponse.json(
          {
            error: "Invalid authentication code. Please try again.",
            code: "INVALID_MFA_CODE",
            mfaRequired: true,
          },
          { status: 401, headers: { "Cache-Control": "no-store" } },
        );
      }
      mfaVerified = true;
    }

    resetRateLimitKey(rateKey);

    await createSessionForUser({
      userId: userRow.id,
      role: actualRole,
      rememberMe: parsed.data.rememberMe,
      mfaVerified,
      ipAddress: ip,
      userAgent: request.headers.get("user-agent"),
    });

    await recordAuditLog({
      actorUserId: userRow.id,
      targetUserId: userRow.id,
      eventType: "LOGIN_SUCCEEDED",
      newState: actualRole,
      ipAddress: ip,
    });

    const restored = await getCurrentSession();
    const url = new URL(request.url);
    const requestedNext =
      (body as { next?: string })?.next ?? url.searchParams.get("next");

    const destination = restored
      ? getPostLoginDestination(restored.user, requestedNext)
      : "/";

    return NextResponse.json(
      {
        user: restored?.user ?? null,
        destination,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    if (err instanceof DatabaseNotConfiguredError) {
      return NextResponse.json(
        {
          error: "Authentication database is not configured in this environment.",
          code: "DATABASE_NOT_CONFIGURED",
        },
        { status: 503 },
      );
    }
    return NextResponse.json(
      { error: "Unable to sign in right now. Please try again.", code: "SERVER_ERROR" },
      { status: 500 },
    );
  }
}
