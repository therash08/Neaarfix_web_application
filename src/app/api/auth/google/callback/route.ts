import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { generateUuid } from "@/lib/auth/crypto";
import { getAppOrigin } from "@/lib/auth/email";
import { getPostLoginDestination } from "@/lib/auth/guards";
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
import { normalizeEmail } from "@/lib/auth/validation";
import { getDb, type DbRow } from "@/lib/db";

export const dynamic = "force-dynamic";

interface GoogleUserRow extends DbRow {
  id: string;
  role: string;
  account_status: string;
  google_sub: string | null;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = getAppOrigin(url.origin);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");

  const cookieStore = await cookies();
  const rawStateCookie = cookieStore.get("nearfix_google_oauth")?.value;
  cookieStore.set("nearfix_google_oauth", "", { maxAge: 0, path: "/" });

  if (!code || !state || !rawStateCookie) {
    return NextResponse.redirect(`${origin}/login/customer?error=oauth_state`);
  }

  let saved: { state: string; intent: UserRole; nextPath?: string };
  try {
    saved = JSON.parse(rawStateCookie);
  } catch {
    return NextResponse.redirect(`${origin}/login/customer?error=oauth_state`);
  }

  if (saved.state !== state) {
    return NextResponse.redirect(`${origin}/login/customer?error=oauth_state`);
  }

  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) {
    return NextResponse.redirect(`${origin}/login/customer?error=oauth_unconfigured`);
  }

  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: `${origin}/api/auth/google/callback`,
        grant_type: "authorization_code",
      }),
    });
    if (!tokenRes.ok) {
      return NextResponse.redirect(`${origin}/login/customer?error=oauth_exchange`);
    }
    const tokenJson = (await tokenRes.json()) as { access_token?: string };
    if (!tokenJson.access_token) {
      return NextResponse.redirect(`${origin}/login/customer?error=oauth_exchange`);
    }

    const userInfoRes = await fetch(
      "https://openidconnect.googleapis.com/v1/userinfo",
      { headers: { Authorization: `Bearer ${tokenJson.access_token}` } },
    );
    if (!userInfoRes.ok) {
      return NextResponse.redirect(`${origin}/login/customer?error=oauth_profile`);
    }
    const profile = (await userInfoRes.json()) as {
      sub?: string;
      email?: string;
      email_verified?: boolean;
      name?: string;
      picture?: string;
    };

    // Never merge or create accounts from an unverified Google email
    if (!profile.sub || !profile.email || !profile.email_verified) {
      return NextResponse.redirect(`${origin}/login/customer?error=oauth_unverified`);
    }

    const googleSub = profile.sub;
    const email = normalizeEmail(profile.email);
    const db = await getDb();
    const userRow = await db.queryOne<GoogleUserRow>(
      `SELECT id, role, account_status, google_sub FROM users WHERE google_sub = $1 OR email = $2`,
      [googleSub, email],
    );

    // Google OAuth must NEVER grant or log into an Administrator account directly
    if (userRow && userRow.role === UserRole.ADMIN) {
      return NextResponse.redirect(`${origin}/login/admin?error=admin_password_required`);
    }

    const nowIso = new Date().toISOString();
    let userId: string;
    let role: UserRole;

    if (userRow) {
      if (userRow.account_status === AccountStatus.DISABLED) {
        return NextResponse.redirect(`${origin}/forbidden?reason=disabled`);
      }
      userId = userRow.id;
      role = userRow.role as UserRole;
      if (!userRow.google_sub) {
        await db.execute(
          `UPDATE users SET google_sub = $1, email_verified_at = COALESCE(email_verified_at, $2), updated_at = $3 WHERE id = $4`,
          [googleSub, nowIso, nowIso, userId],
        );
      }
    } else {
      userId = generateUuid();
      role = saved.intent === UserRole.PROVIDER ? UserRole.PROVIDER : UserRole.CUSTOMER;
      const fullName = profile.name?.trim() || email.split("@")[0];

      await db.withTransaction(async (tx) => {
        await tx.execute(
          `INSERT INTO users (
            id, full_name, email, role, account_status, email_verified_at,
            avatar_url, google_sub, mfa_enabled, created_at, updated_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
          [
            userId,
            fullName,
            email,
            role,
            AccountStatus.ACTIVE,
            nowIso,
            profile.picture ?? null,
            googleSub,
            false,
            nowIso,
            nowIso,
          ],
        );
        if (role === UserRole.PROVIDER) {
          const ref = `NF-PRV-${new Date().getFullYear()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
          await tx.execute(
            `INSERT INTO provider_applications (
              id, reference_code, user_id, status, service_categories, working_areas, created_at, updated_at
            ) VALUES ($1, $2, $3, $4, '[]', '[]', $5, $6)`,
            [generateUuid(), ref, userId, ProviderApplicationStatus.DRAFT, nowIso, nowIso],
          );
        }
      });
    }

    await createSessionForUser({
      userId,
      role,
      rememberMe: true,
      ipAddress: getClientIp(request),
      userAgent: request.headers.get("user-agent"),
    });

    await recordAuditLog({
      actorUserId: userId,
      targetUserId: userId,
      eventType: "GOOGLE_LOGIN_SUCCEEDED",
      newState: role,
      ipAddress: getClientIp(request),
    });

    const restored = await getCurrentSession();
    const dest = restored
      ? getPostLoginDestination(restored.user, saved.nextPath)
      : "/";
    return NextResponse.redirect(`${origin}${dest}`);
  } catch {
    return NextResponse.redirect(`${origin}/login/customer?error=oauth_failed`);
  }
}
