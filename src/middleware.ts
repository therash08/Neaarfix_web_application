import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE_NAME = "nearfix_session";

function hasSessionCookie(request: NextRequest): boolean {
  const val = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  return Boolean(val && val.length >= 16);
}

/**
 * Edge middleware provides fast first-pass protection for private routes.
 * Authoritative DB session, role, account_status, and provider approval checks
 * are always enforced server-side inside layouts and API routes.
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const fullTarget = `${pathname}${search}`;

  // Allow public onboarding & invitation entry routes
  if (
    pathname === "/admin/accept-invitation" ||
    pathname === "/technician/apply"
  ) {
    return NextResponse.next();
  }

  const hasCookie = hasSessionCookie(request);

  if (pathname.startsWith("/admin")) {
    if (!hasCookie) {
      const url = new URL("/login/admin", request.url);
      url.searchParams.set("next", fullTarget);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  if (
    pathname.startsWith("/provider") ||
    pathname.startsWith("/technician")
  ) {
    if (!hasCookie) {
      const url = new URL("/login/provider", request.url);
      url.searchParams.set("next", fullTarget);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  if (
    pathname.startsWith("/customer") ||
    pathname.startsWith("/dashboard")
  ) {
    if (!hasCookie) {
      const url = new URL("/login/customer", request.url);
      url.searchParams.set("next", fullTarget);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/provider/:path*",
    "/technician/:path*",
    "/customer/:path*",
    "/dashboard/:path*",
  ],
};
