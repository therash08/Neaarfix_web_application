"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, KeyRound, Loader2 } from "lucide-react";
import { PasswordStrength } from "@/components/auth/password-strength";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { buttonClasses } from "@/components/ui";

export function ResetPasswordRealForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token")?.trim() ?? "";

  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password, confirmPassword }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setErrorMsg(data.error ?? "Unable to reset password.");
        return;
      }
      setDone(true);
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!token) {
    return (
      <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6 text-center shadow-[var(--shadow-sm)] sm:p-8">
        <AlertCircle className="mx-auto h-8 w-8 text-danger-fg" />
        <p className="mt-3 text-sm text-fg-secondary">
          Password reset link is missing or incomplete.
        </p>
        <Link
          href="/forgot-password"
          className={buttonClasses({ size: "md", className: "mt-5" })}
        >
          Request New Reset Link
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6 shadow-[var(--shadow-sm)] sm:p-8">
      <BilingualText
        as="h1"
        tKey="auth.resetPassword"
        bothLayout="stacked"
        className="text-2xl font-extrabold text-fg-primary"
        bnClassName="mt-0.5 text-base font-semibold text-fg-secondary"
      />

      {done ? (
        <div className="mt-5 space-y-4">
          <div className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-emerald-300/70 bg-emerald-50/70 p-4 text-sm text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            <span>
              Your password has been updated and previous sessions have been signed out.
            </span>
          </div>
          <Link href="/login" className={buttonClasses({ size: "lg", className: "w-full" })}>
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
              <label htmlFor="rst-pass" className="mb-1.5 block text-sm font-semibold text-fg-primary">
                <BilingualText tKey="auth.newPassword" bothLayout="inline" />
              </label>
              <input
                id="rst-pass"
                type="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary focus:border-brand focus:outline-none"
              />
              <PasswordStrength password={password} />
            </div>

            <div>
              <label htmlFor="rst-cpass" className="mb-1.5 block text-sm font-semibold text-fg-primary">
                <BilingualText tKey="auth.confirmPassword" bothLayout="inline" />
              </label>
              <input
                id="rst-cpass"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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
                <KeyRound className="h-4 w-4" />
              )}
              <BilingualText tKey="auth.resetPassword" bothLayout="primary-only" />
            </button>
          </form>
        </>
      )}
    </div>
  );
}
