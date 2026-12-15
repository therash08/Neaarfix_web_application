import { NextResponse } from "next/server";
import {
  generateOpaqueToken,
  generateUuid,
  hashToken,
} from "@/lib/auth/crypto";
import { isDemoAuthMode } from "@/lib/auth/demo-store";
import { getAppOrigin, sendTransactionalEmail } from "@/lib/auth/email";
import { assertSameOrigin } from "@/lib/auth/guards";
import { checkRateLimit } from "@/lib/auth/rate-limit";
import { getClientIp, recordAuditLog } from "@/lib/auth/session";
import { forgotPasswordSchema, normalizeEmail } from "@/lib/auth/validation";
import { DatabaseNotConfiguredError, getDb } from "@/lib/db";

export async function POST(request: Request) {
  const csrfErr = assertSameOrigin(request);
  if (csrfErr) return csrfErr;

  const ip = getClientIp(request);
  const rl = checkRateLimit(`forgot:${ip}`, 8, 15 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many recovery requests. Please wait a few minutes.", code: "RATE_LIMITED" },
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

  const parsed = forgotPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Enter a valid email address.", code: "VALIDATION_ERROR" },
      { status: 400 },
    );
  }

  const email = normalizeEmail(parsed.data.email);

  if (isDemoAuthMode()) {
    return NextResponse.json(
      {
        ok: true,
        emailDeliveryConfigured: true,
        demoMode: true,
        message:
          "Demo Mode: In production, password reset instructions will be emailed to this address.",
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const db = await getDb();
    const user = await db.queryOne<{ id: string; full_name: string }>(
      `SELECT id, full_name FROM users WHERE email = $1`,
      [email],
    );

    let emailDeliveryProvider: "resend" | "test-outbox" | "unconfigured" = "unconfigured";

    if (user) {
      const rawToken = generateOpaqueToken(32);
      const tokenHash = hashToken(rawToken);
      const nowIso = new Date().toISOString();
      const expiresIso = new Date(Date.now() + 60 * 60 * 1000).toISOString();

      await db.execute(
        `INSERT INTO auth_tokens (id, user_id, type, token_hash, expires_at, created_at)
         VALUES ($1, $2, 'PASSWORD_RESET', $3, $4, $5)`,
        [generateUuid(), user.id, tokenHash, expiresIso, nowIso],
      );

      const origin = getAppOrigin(request.headers.get("origin"));
      const resetUrl = `${origin}/reset-password?token=${rawToken}`;
      const result = await sendTransactionalEmail({
        to: email,
        subject: "Reset your NearFix password",
        html: `<p>Hello ${user.full_name},</p><p>Use this single-use link within 1 hour to reset your NearFix password: <a href="${resetUrl}">Reset Password</a></p>`,
        text: `Reset your NearFix password (valid for 1 hour): ${resetUrl}`,
        testMeta: { kind: "PASSWORD_RESET", actionUrl: resetUrl },
      });
      emailDeliveryProvider = result.provider;

      await recordAuditLog({
        targetUserId: user.id,
        eventType: "PASSWORD_RESET_REQUESTED",
        ipAddress: ip,
        metadata: { emailDelivered: result.delivered },
      });
    } else if (process.env.RESEND_API_KEY?.trim() && process.env.EMAIL_FROM?.trim()) {
      emailDeliveryProvider = "resend";
    } else if (process.env.NEARFIX_TEST_OUTBOX_FILE?.trim()) {
      emailDeliveryProvider = "test-outbox";
    }

    // Never enumerate whether an email exists; honestly report if email delivery provider is unconfigured
    return NextResponse.json(
      {
        ok: true,
        emailDeliveryConfigured: emailDeliveryProvider !== "unconfigured",
        message:
          emailDeliveryProvider === "unconfigured"
            ? "Email delivery is not configured in this environment yet. Contact the administrator to configure RESEND_API_KEY and EMAIL_FROM."
            : "If an account exists for this address, we will send password reset instructions.",
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    if (err instanceof DatabaseNotConfiguredError) {
      return NextResponse.json(
        { error: "Database not configured.", code: "DATABASE_NOT_CONFIGURED" },
        { status: 503 },
      );
    }
    return NextResponse.json(
      { error: "Unable to process request right now.", code: "SERVER_ERROR" },
      { status: 500 },
    );
  }
}
