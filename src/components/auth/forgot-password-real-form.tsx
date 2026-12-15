"use client";

import * as React from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2, Mail } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { buttonClasses } from "@/components/ui";

export function ForgotPasswordRealForm() {
  const [email, setEmail] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [submittedMessage, setSubmittedMessage] = React.useState<string | null>(
    null,
  );
  const [deliveryConfigured, setDeliveryConfigured] = React.useState(true);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as {
        error?: string;
        message?: string;
        emailDeliveryConfigured?: boolean;
      };
      if (!res.ok) {
        setErrorMsg(data.error ?? "Please enter a valid email address.");
        return;
      }
      setDeliveryConfigured(Boolean(data.emailDeliveryConfigured));
      setSubmittedMessage(data.message ?? "");
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6 shadow-[var(--shadow-sm)] sm:p-8">
      <BilingualText
        as="h1"
        tKey="auth.forgotPassword"
        bothLayout="stacked"
        className="text-2xl font-extrabold text-fg-primary"
        bnClassName="mt-0.5 text-base font-semibold text-fg-secondary"
      />

      {submittedMessage ? (
        <div className="mt-5 space-y-4">
          <div
            role="status"
            className={`flex items-start gap-2.5 rounded-[var(--radius-md)] border p-4 text-sm ${
              deliveryConfigured
                ? "border-emerald-300/70 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
                : "border-amber-300/70 bg-amber-50/70 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
            }`}
          >
            {deliveryConfigured ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            )}
            <div>
              {deliveryConfigured ? (
                <BilingualText
                  tKey="auth.recoverySafeConfirmation"
                  bothLayout="stacked"
                />
              ) : (
                <span>{submittedMessage}</span>
              )}
            </div>
          </div>

          <Link
            href="/login"
            className={buttonClasses({ variant: "outline", size: "md", className: "w-full" })}
          >
            <BilingualText tKey="auth.login" bothLayout="inline" />
          </Link>
        </div>
      ) : (
        <>
          {errorMsg ? (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-[var(--radius-md)] border border-danger-border bg-danger-bg p-3 text-sm text-danger-fg"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="forgot-email"
                className="mb-1.5 block text-sm font-semibold text-fg-primary"
              >
                <BilingualText tKey="auth.emailAddress" bothLayout="inline" />
              </label>
              <input
                id="forgot-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary focus:border-brand focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className={buttonClasses({ size: "lg", className: "min-h-12 w-full" })}
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Mail className="h-4 w-4" />
              )}
              <BilingualText tKey="auth.resetPassword" bothLayout="primary-only" />
            </button>
          </form>
        </>
      )}
    </div>
  );
}
