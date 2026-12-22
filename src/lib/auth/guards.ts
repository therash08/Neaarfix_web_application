import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { isDemoAuthMode } from "./demo-store";
import { getCurrentSession } from "./session";
import {
  AccountStatus,
  ProviderApplicationStatus,
  UserRole,
  type SessionUser,
} from "./types";
import { sanitizeReturnPath } from "./validation";

/**
 * Determines the authoritative post-login destination based on server-verified role
 * and provider application state.
 */
export function getPostLoginDestination(
  user: SessionUser,
  requestedNext?: string | null,
): string {
  if (user.accountStatus === AccountStatus.SUSPENDED) {
    if (user.role === UserRole.PROVIDER) return "/provider/application-status";
    return "/forbidden?reason=suspended";
  }

  if (user.role === UserRole.ADMIN) {
    const safeNext = sanitizeReturnPath(requestedNext, UserRole.ADMIN);
    return safeNext ?? "/admin/dashboard";
  }

  if (user.role === UserRole.PROVIDER) {
    const appStatus = user.providerApplication?.status;
    if (!appStatus || appStatus === ProviderApplicationStatus.DRAFT) {
      return "/register/provider";
    }
    if (appStatus === ProviderApplicationStatus.APPROVED) {
      const safeNext = sanitizeReturnPath(requestedNext, UserRole.PROVIDER);
      return safeNext ?? "/provider/dashboard";
    }
    // PENDING, REJECTED, or SUSPENDED all go to authoritative status page
    return "/provider/application-status";
  }

  // CUSTOMER
  const safeNext = sanitizeReturnPath(requestedNext, UserRole.CUSTOMER);
  return safeNext ?? "/customer/dashboard";
}

/**
 * Server Component / Layout guard for protected pages.
 */
export async function requirePageRole(
  allowedRoles: UserRole[],
  options?: {
    loginPath?: string;
    requireApprovedProvider?: boolean;
  },
): Promise<{ sessionId: string; user: SessionUser }> {
  const session = await getCurrentSession();
  if (!session) {
    redirect(options?.loginPath ?? "/login");
  }

  const { user } = session;

  if (user.accountStatus !== AccountStatus.ACTIVE) {
    if (user.role === UserRole.PROVIDER) {
      redirect("/provider/application-status");
    }
    redirect("/forbidden?reason=suspended");
  }

  if (!allowedRoles.includes(user.role)) {
    // In isolated Demo Mode, redirect wrong-role navigation cleanly to the user's own demo dashboard.
    // Production DB mode strictly keeps /forbidden enforcement.
    if (isDemoAuthMode()) {
      redirect(getPostLoginDestination(user));
    }
    redirect("/forbidden");
  }

  if (
    options?.requireApprovedProvider &&
    user.role === UserRole.PROVIDER &&
    user.providerApplication?.status !== ProviderApplicationStatus.APPROVED
  ) {
    if (
      !user.providerApplication ||
      user.providerApplication.status === ProviderApplicationStatus.DRAFT
    ) {
      redirect("/register/provider");
    }
    redirect("/provider/application-status");
  }

  return session;
}

/**
 * API Route guard enforcing server-side authentication, active status, and role permissions.
 */
export async function requireApiAuth(options?: {
  allowedRoles?: UserRole[];
  requireApprovedProvider?: boolean;
  allowSuspendedSelf?: boolean;
}): Promise<
  | { ok: true; sessionId: string; user: SessionUser }
  | { ok: false; response: NextResponse }
> {
  const session = await getCurrentSession();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Authentication required.", code: "UNAUTHENTICATED" },
        { status: 401, headers: { "Cache-Control": "no-store" } },
      ),
    };
  }

  const { user } = session;

  if (
    !options?.allowSuspendedSelf &&
    user.accountStatus !== AccountStatus.ACTIVE
  ) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Your account is currently restricted.", code: "ACCOUNT_SUSPENDED" },
        { status: 403, headers: { "Cache-Control": "no-store" } },
      ),
    };
  }

  if (
    options?.allowedRoles &&
    !options.allowedRoles.includes(user.role)
  ) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "You do not have permission to perform this action.", code: "FORBIDDEN" },
        { status: 403, headers: { "Cache-Control": "no-store" } },
      ),
    };
  }

  if (
    options?.requireApprovedProvider &&
    user.role === UserRole.PROVIDER &&
    user.providerApplication?.status !== ProviderApplicationStatus.APPROVED
  ) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: "Provider approval is required for this operation.",
          code: "PROVIDER_NOT_APPROVED",
        },
        { status: 403, headers: { "Cache-Control": "no-store" } },
      ),
    };
  }

  return { ok: true, sessionId: session.sessionId, user };
}

/**
 * Lightweight CSRF protection for cookie-authenticated state-changing endpoints:
 * verifies Origin matches Host when an Origin header is supplied by browsers.
 */
export function assertSameOrigin(request: Request): NextResponse | null {
  const origin = request.headers.get("origin");
  if (!origin) return null;

  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host) return null;

  try {
    const originUrl = new URL(origin);
    if (originUrl.host !== host) {
      return NextResponse.json(
        { error: "Invalid request origin.", code: "CSRF_ORIGIN_MISMATCH" },
        { status: 403 },
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Malformed Origin header.", code: "CSRF_ORIGIN_INVALID" },
      { status: 403 },
    );
  }
  return null;
}
