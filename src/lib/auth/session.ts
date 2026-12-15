import { cookies } from "next/headers";
import { getDb, isDatabaseConfigured, type DbRow } from "@/lib/db";
import { generateOpaqueToken, generateUuid, hashToken } from "./crypto";
import {
  clearDemoSession,
  getDemoSessionUser,
  isDemoAuthMode,
} from "./demo-store";
import { isEmailDeliveryConfigured } from "./email";
import {
  AccountStatus,
  ProviderApplicationStatus,
  UserRole,
  type AuthCapabilities,
  type ProviderApplicationSummary,
  type SessionUser,
} from "./types";

export const SESSION_COOKIE_NAME = "nearfix_session";

const DEFAULT_SESSION_HOURS = 24;
const REMEMBER_ME_SESSION_HOURS = 24 * 30;
const ADMIN_MAX_SESSION_HOURS = 8;

interface JoinedSessionRow extends DbRow {
  session_id: string;
  session_expires_at: string | Date;
  session_revoked_at: string | Date | null;
  session_mfa_verified_at: string | Date | null;
  user_id: string;
  full_name: string;
  email: string;
  phone: string | null;
  role: string;
  account_status: string;
  email_verified_at: string | Date | null;
  avatar_url: string | null;
  mfa_enabled: boolean | number;
  user_created_at: string | Date;
  app_id: string | null;
  app_reference_code: string | null;
  app_status: string | null;
  app_primary_profession: string | null;
  app_years_experience: number | null;
  app_bio: string | null;
  app_provider_type: string | null;
  app_business_name: string | null;
  app_service_categories: string | null;
  app_working_areas: string | null;
  app_profile_photo_url: string | null;
  app_certifications_summary: string | null;
  app_rejection_reason: string | null;
  app_submitted_at: string | Date | null;
  app_reviewed_at: string | Date | null;
}

function toIsoOrNull(val: string | Date | null | undefined): string | null {
  if (!val) return null;
  if (val instanceof Date) return val.toISOString();
  return String(val);
}

function parseJsonStringArray(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

export function getAuthCapabilities(): AuthCapabilities {
  const demoMode = isDemoAuthMode();
  return {
    demoMode,
    databaseConfigured: demoMode ? true : isDatabaseConfigured(),
    googleOAuthConfigured: Boolean(
      process.env.GOOGLE_CLIENT_ID?.trim() &&
        process.env.GOOGLE_CLIENT_SECRET?.trim(),
    ),
    emailDeliveryConfigured: isEmailDeliveryConfigured(),
    smsOtpConfigured: Boolean(process.env.SMS_PROVIDER_API_KEY?.trim()),
    blobStorageConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim()),
  };
}

export async function recordAuditLog(entry: {
  actorUserId?: string | null;
  targetUserId?: string | null;
  eventType: string;
  previousState?: string | null;
  newState?: string | null;
  reason?: string | null;
  ipAddress?: string | null;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  try {
    const db = await getDb();
    await db.execute(
      `INSERT INTO auth_audit_logs (
        id, actor_user_id, target_user_id, event_type,
        previous_state, new_state, reason, ip_address, metadata_json, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [
        generateUuid(),
        entry.actorUserId ?? null,
        entry.targetUserId ?? null,
        entry.eventType,
        entry.previousState ?? null,
        entry.newState ?? null,
        entry.reason ?? null,
        entry.ipAddress ?? null,
        entry.metadata ? JSON.stringify(entry.metadata) : null,
        new Date().toISOString(),
      ],
    );
  } catch {
    // Never leak internal audit write errors to auth responses
  }
}

export async function createSessionForUser(params: {
  userId: string;
  role: UserRole;
  rememberMe?: boolean;
  mfaVerified?: boolean;
  ipAddress?: string | null;
  userAgent?: string | null;
}): Promise<{ sessionId: string; expiresAt: Date }> {
  const db = await getDb();
  const rawToken = generateOpaqueToken(32);
  const tokenHash = hashToken(rawToken);
  const sessionId = generateUuid();

  const hours =
    params.role === UserRole.ADMIN
      ? ADMIN_MAX_SESSION_HOURS
      : params.rememberMe
        ? REMEMBER_ME_SESSION_HOURS
        : DEFAULT_SESSION_HOURS;

  const expiresAt = new Date(Date.now() + hours * 3600 * 1000);
  const nowIso = new Date().toISOString();

  await db.execute(
    `INSERT INTO sessions (
      id, user_id, token_hash, remember_me, mfa_verified_at,
      expires_at, ip_address, user_agent, created_at
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    [
      sessionId,
      params.userId,
      tokenHash,
      params.role === UserRole.ADMIN ? false : Boolean(params.rememberMe),
      params.mfaVerified ? nowIso : null,
      expiresAt.toISOString(),
      params.ipAddress ?? null,
      params.userAgent ? params.userAgent.slice(0, 240) : null,
      nowIso,
    ],
  );

  const isSecureCookie =
    process.env.VERCEL === "1" ||
    process.env.VERCEL_ENV === "production" ||
    (process.env.NEXT_PUBLIC_APP_URL ?? "").startsWith("https://");

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    secure: isSecureCookie,
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });

  return { sessionId, expiresAt };
}

export async function destroyCurrentSession(): Promise<string | null> {
  if (isDemoAuthMode()) {
    const existing = await getDemoSessionUser();
    await clearDemoSession();
    return existing?.id ?? null;
  }

  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  const isSecureCookie =
    process.env.VERCEL === "1" ||
    process.env.VERCEL_ENV === "production" ||
    (process.env.NEXT_PUBLIC_APP_URL ?? "").startsWith("https://");

  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: isSecureCookie,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  if (!rawToken) return null;

  try {
    const db = await getDb();
    const tokenHash = hashToken(rawToken);
    const existing = await db.queryOne<{ user_id: string }>(
      `SELECT user_id FROM sessions WHERE token_hash = $1`,
      [tokenHash],
    );
    await db.execute(
      `UPDATE sessions SET revoked_at = $1 WHERE token_hash = $2`,
      [new Date().toISOString(), tokenHash],
    );
    return existing?.user_id ?? null;
  } catch {
    return null;
  }
}

export async function revokeAllSessionsForUser(
  userId: string,
  exceptSessionId?: string,
): Promise<void> {
  const db = await getDb();
  const nowIso = new Date().toISOString();
  if (exceptSessionId) {
    await db.execute(
      `UPDATE sessions SET revoked_at = $1 WHERE user_id = $2 AND id <> $3 AND revoked_at IS NULL`,
      [nowIso, userId, exceptSessionId],
    );
  } else {
    await db.execute(
      `UPDATE sessions SET revoked_at = $1 WHERE user_id = $2 AND revoked_at IS NULL`,
      [nowIso, userId],
    );
  }
}

/**
 * Authoritatively restores the authenticated user from the HttpOnly session cookie
 * and live database records (never from localStorage or client headers).
 * Immediately reflects role changes, provider approval updates, and account suspensions.
 */
export async function getCurrentSession(): Promise<{
  sessionId: string;
  user: SessionUser;
} | null> {
  if (isDemoAuthMode()) {
    const demoUser = await getDemoSessionUser();
    if (!demoUser) return null;
    if (demoUser.accountStatus === AccountStatus.DISABLED) return null;
    return {
      sessionId: `demo-session-${demoUser.id}`,
      user: demoUser,
    };
  }

  if (!isDatabaseConfigured()) return null;

  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken || rawToken.length < 16) return null;

  try {
    const db = await getDb();
    const tokenHash = hashToken(rawToken);
    const row = await db.queryOne<JoinedSessionRow>(
      `SELECT
        s.id AS session_id,
        s.expires_at AS session_expires_at,
        s.revoked_at AS session_revoked_at,
        s.mfa_verified_at AS session_mfa_verified_at,
        u.id AS user_id,
        u.full_name,
        u.email,
        u.phone,
        u.role,
        u.account_status,
        u.email_verified_at,
        u.avatar_url,
        u.mfa_enabled,
        u.created_at AS user_created_at,
        pa.id AS app_id,
        pa.reference_code AS app_reference_code,
        pa.status AS app_status,
        pa.primary_profession AS app_primary_profession,
        pa.years_experience AS app_years_experience,
        pa.bio AS app_bio,
        pa.provider_type AS app_provider_type,
        pa.business_name AS app_business_name,
        pa.service_categories AS app_service_categories,
        pa.working_areas AS app_working_areas,
        pa.profile_photo_url AS app_profile_photo_url,
        pa.certifications_summary AS app_certifications_summary,
        pa.rejection_reason AS app_rejection_reason,
        pa.submitted_at AS app_submitted_at,
        pa.reviewed_at AS app_reviewed_at
      FROM sessions s
      INNER JOIN users u ON u.id = s.user_id
      LEFT JOIN provider_applications pa ON pa.user_id = u.id
      WHERE s.token_hash = $1`,
      [tokenHash],
    );

    if (!row) return null;
    if (row.session_revoked_at) return null;

    const expiresAtMs = new Date(String(row.session_expires_at)).getTime();
    if (!Number.isFinite(expiresAtMs) || expiresAtMs <= Date.now()) {
      return null;
    }

    const accountStatus = row.account_status as AccountStatus;
    if (accountStatus === AccountStatus.DISABLED) {
      return null;
    }

    const providerApplication: ProviderApplicationSummary | null = row.app_id
      ? {
          id: row.app_id,
          referenceCode: row.app_reference_code ?? "",
          status: row.app_status as ProviderApplicationStatus,
          primaryProfession: row.app_primary_profession ?? "",
          yearsExperience: Number(row.app_years_experience ?? 0),
          bio: row.app_bio ?? "",
          providerType:
            row.app_provider_type === "BUSINESS" ? "BUSINESS" : "INDIVIDUAL",
          businessName: row.app_business_name ?? null,
          serviceCategories: parseJsonStringArray(row.app_service_categories),
          workingAreas: parseJsonStringArray(row.app_working_areas),
          profilePhotoUrl: row.app_profile_photo_url ?? null,
          certificationsSummary: row.app_certifications_summary ?? null,
          rejectionReason: row.app_rejection_reason ?? null,
          submittedAt: toIsoOrNull(row.app_submitted_at),
          reviewedAt: toIsoOrNull(row.app_reviewed_at),
        }
      : null;

    const user: SessionUser = {
      id: row.user_id,
      fullName: row.full_name,
      email: row.email,
      phone: row.phone,
      role: row.role as UserRole,
      accountStatus,
      emailVerified: Boolean(row.email_verified_at),
      emailVerifiedAt: toIsoOrNull(row.email_verified_at),
      avatarUrl: row.avatar_url,
      mfaEnabled: Boolean(row.mfa_enabled),
      mfaVerifiedInSession: Boolean(row.session_mfa_verified_at),
      createdAt: toIsoOrNull(row.user_created_at) ?? new Date().toISOString(),
      providerApplication,
    };

    return {
      sessionId: row.session_id,
      user,
    };
  } catch {
    return null;
  }
}

export function getClientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "127.0.0.1";
}
