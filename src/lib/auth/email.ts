import fs from "node:fs";
import path from "node:path";

export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
  text: string;
  /** Used ONLY in isolated automated test outbox; never returned to client HTTP responses */
  testMeta?: { kind: string; actionUrl?: string };
}

export interface EmailSendResult {
  delivered: boolean;
  provider: "resend" | "test-outbox" | "unconfigured";
  reason?: string;
}

export function isEmailDeliveryConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.EMAIL_FROM?.trim(),
  );
}

export function getAppOrigin(requestOrigin?: string | null): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");
  if (process.env.VERCEL_URL?.trim()) {
    return `https://${process.env.VERCEL_URL.trim().replace(/\/$/, "")}`;
  }
  if (requestOrigin) return requestOrigin.replace(/\/$/, "");
  return "http://localhost:3000";
}

/**
 * Honest transactional email sender.
 * - Uses Resend when RESEND_API_KEY and EMAIL_FROM are configured.
 * - Writes to an isolated test outbox ONLY when NEARFIX_TEST_OUTBOX_FILE is explicitly set during automated tests.
 * - Otherwise reports delivered=false without faking email delivery.
 */
export async function sendTransactionalEmail(
  payload: EmailPayload,
): Promise<EmailSendResult> {
  const testOutbox = process.env.NEARFIX_TEST_OUTBOX_FILE?.trim();
  if (
    testOutbox &&
    process.env.VERCEL !== "1" &&
    process.env.VERCEL_ENV !== "production"
  ) {
    fs.mkdirSync(path.dirname(testOutbox), { recursive: true });
    const entry = {
      to: payload.to,
      subject: payload.subject,
      kind: payload.testMeta?.kind ?? "generic",
      actionUrl: payload.testMeta?.actionUrl ?? null,
      sentAt: new Date().toISOString(),
    };
    fs.appendFileSync(testOutbox, `${JSON.stringify(entry)}\n`, "utf8");
    return { delivered: true, provider: "test-outbox" };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim();
  if (!apiKey || !from) {
    return {
      delivered: false,
      provider: "unconfigured",
      reason: "EMAIL_NOT_CONFIGURED",
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [payload.to],
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
      }),
    });

    if (!res.ok) {
      return {
        delivered: false,
        provider: "resend",
        reason: `HTTP_${res.status}`,
      };
    }

    return { delivered: true, provider: "resend" };
  } catch {
    return {
      delivered: false,
      provider: "resend",
      reason: "NETWORK_ERROR",
    };
  }
}
