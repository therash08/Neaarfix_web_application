import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { generateOpaqueToken } from "@/lib/auth/crypto";
import { getAppOrigin } from "@/lib/auth/email";
import { UserRole } from "@/lib/auth/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

  if (!clientId || !clientSecret) {
    return NextResponse.json(
      { error: "Google login is not configured in this environment.", code: "GOOGLE_NOT_CONFIGURED" },
      { status: 503 },
    );
  }

  const url = new URL(request.url);
  // Google OAuth can ONLY ever target CUSTOMER or PROVIDER onboarding — NEVER ADMIN
  const rawIntent = url.searchParams.get("role");
  const intent =
    rawIntent === UserRole.PROVIDER ? UserRole.PROVIDER : UserRole.CUSTOMER;
  const nextPath = url.searchParams.get("next") ?? "";

  const state = generateOpaqueToken(24);
  const cookieStore = await cookies();
  cookieStore.set("nearfix_google_oauth", JSON.stringify({ state, intent, nextPath }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" || process.env.VERCEL === "1",
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  });

  const origin = getAppOrigin(url.origin);
  const redirectUri = `${origin}/api/auth/google/callback`;

  const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authUrl.searchParams.set("client_id", clientId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", "openid email profile");
  authUrl.searchParams.set("state", state);
  authUrl.searchParams.set("prompt", "select_account");

  return NextResponse.redirect(authUrl.toString());
}
