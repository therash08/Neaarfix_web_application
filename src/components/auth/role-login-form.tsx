"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  LogIn,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { buttonClasses } from "@/components/ui";
import { UserRole } from "@/lib/auth/types";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";

export interface RoleLoginFormProps {
  role: "customer" | "provider" | "admin";
}

export function RoleLoginForm({ role }: RoleLoginFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { mode, t } = useLanguage();
  const { capabilities, refreshSession } = useAuth();

  const nextParam = searchParams.get("next");
  const oauthError = searchParams.get("error");

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [rememberMe, setRememberMe] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [mfaStep, setMfaStep] = React.useState(false);
  const [totpCode, setTotpCode] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [recoveryPortal, setRecoveryPortal] = React.useState<string | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(
    oauthError ? "Google sign-in could not be completed. Please try again." : null,
  );

  const intendedRole: UserRole =
    role === "admin"
      ? UserRole.ADMIN
      : role === "provider"
        ? UserRole.PROVIDER
        : UserRole.CUSTOMER;

  const headingKey: TranslationKey =
    role === "admin"
      ? "auth.adminPortalTitle"
      : role === "provider"
        ? "auth.welcomeBackProvider"
        : "auth.welcomeBack";

  const subtitleKey: TranslationKey =
    role === "admin"
      ? "auth.adminPortalSubtitle"
      : role === "provider"
        ? "auth.providerLoginSubtitle"
        : "auth.customerLoginSubtitle";

  const handleDemoQuickLogin = async (demoEmail: string, demoPassword: string) => {
    if (submitting) return;
    setEmail(demoEmail);
    setPassword(demoPassword);
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: demoEmail,
          password: demoPassword,
          rememberMe: role !== "admin",
          intendedRole,
          next: nextParam ?? undefined,
        }),
      });
      const data = (await res.json()) as { error?: string; destination?: string };
      if (!res.ok) {
        setErrorMsg(data.error ?? "Demo login failed.");
        return;
      }
      await refreshSession();
      router.push(data.destination ?? "/");
      router.refresh();
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);
    setRecoveryPortal(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email,
          password,
          rememberMe: role === "admin" ? false : rememberMe,
          intendedRole,
          totpCode: mfaStep ? totpCode : undefined,
          next: nextParam ?? undefined,
        }),
      });

      const data = (await res.json()) as {
        error?: string;
        mfaRequired?: boolean;
        destination?: string;
        recoveryPortal?: string;
      };

      if (data.mfaRequired && !res.ok) {
        setMfaStep(true);
        setErrorMsg(data.error ?? "Invalid 6-digit authenticator code.");
        return;
      }

      if (data.mfaRequired && res.ok) {
        setMfaStep(true);
        return;
      }

      if (!res.ok) {
        setErrorMsg(data.error ?? "Unable to sign in. Please check your credentials.");
        if (data.recoveryPortal) {
          setRecoveryPortal(data.recoveryPortal);
        }
        return;
      }

      await refreshSession();
      router.push(data.destination ?? "/");
      router.refresh();
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={cn(
        "rounded-[16px] border bg-surface p-6 shadow-[var(--shadow-sm)] sm:p-8",
        role === "provider"
          ? "border-role-provider-border"
          : role === "admin"
            ? "border-role-admin-border"
            : "border-role-customer-border",
      )}
    >
      <BilingualText
        as="h1"
        tKey={headingKey}
        className="font-display text-2xl font-medium text-fg-primary sm:text-[26px]"
      />
      <BilingualText
        as="p"
        tKey={subtitleKey}
        className="mt-2 text-sm text-fg-secondary"
      />

      {/* Demo Mode Banner + One-Click Quick Login (auto-hides once real DATABASE_URL is added) */}
      {capabilities.demoMode ? (
        <div className="mt-4 rounded-[var(--radius-md)] border border-brand-border bg-brand-wash/75 p-3.5 text-xs">
          <p className="flex items-center gap-1.5 font-semibold text-brand-ink">
            <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <span>Demo Auth Mode (No database connected yet)</span>
          </p>
          <p className="mt-1 text-fg-secondary">
            Create your own account freely or use one-click demo access:
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {role === "customer" ? (
              <button
                type="button"
                disabled={submitting}
                onClick={() =>
                  void handleDemoQuickLogin("customer@nearfix.test", "Nearfix123!")
                }
                className="cursor-pointer rounded-[var(--radius-sm)] border border-brand-border bg-surface px-2.5 py-1.5 font-semibold text-brand-ink transition-colors hover:bg-brand hover:text-fg-on-brand"
              >
                One-Click Demo Customer
              </button>
            ) : role === "provider" ? (
              <>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() =>
                    void handleDemoQuickLogin("provider@nearfix.test", "Nearfix123!")
                  }
                  className="cursor-pointer rounded-[var(--radius-sm)] border border-brand-border bg-surface px-2.5 py-1.5 font-semibold text-brand-indigo transition-colors hover:bg-[#37307D] hover:text-white dark:text-brand-periwinkle dark:hover:bg-brand-periwinkle dark:hover:text-[#1A1A1A]"
                >
                  Demo Approved Provider
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() =>
                    void handleDemoQuickLogin("pending@nearfix.demo", "Nearfix123!")
                  }
                  className="cursor-pointer rounded-[var(--radius-sm)] border border-accent-sky-border bg-surface px-2.5 py-1.5 font-semibold text-brand-ink transition-colors hover:bg-brand hover:text-fg-on-brand"
                >
                  Demo Pending Provider
                </button>
              </>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={() =>
                  void handleDemoQuickLogin("admin@nearfix.test", "NearfixAdmin123!")
                }
                className="cursor-pointer rounded-[var(--radius-sm)] border border-violet-400/70 bg-surface px-2.5 py-1.5 font-semibold text-violet-800 transition-colors hover:bg-violet-700 hover:text-white dark:text-violet-300"
              >
                One-Click Demo Admin
              </button>
            )}
          </div>
        </div>
      ) : null}

      {errorMsg ? (
        <div
          role="alert"
          className="mt-5 flex flex-col gap-2 rounded-[var(--radius-md)] border border-danger-border bg-danger-bg px-3.5 py-3 text-sm text-danger-fg"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
          {recoveryPortal ? (
            <div className="pl-6 text-xs">
              <Link
                href={recoveryPortal}
                className={cn(
                  "font-medium text-brand underline underline-offset-4 hover:text-brand-hover",
                  mode === "bn" && "font-bangla",
                )}
              >
                {recoveryPortal === "/login/provider"
                  ? mode === "bn"
                    ? "সেবাদাতা সাইন ইন পেজে যান →"
                    : "Go to Provider Sign In →"
                  : recoveryPortal === "/login/admin"
                    ? mode === "bn"
                      ? "অ্যাডমিন সাইন ইন পেজে যান →"
                      : "Go to Admin Sign In →"
                    : mode === "bn"
                      ? "গ্রাহক সাইন ইন পেজে যান →"
                      : "Go to Customer Sign In →"}
              </Link>
            </div>
          ) : null}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <div>
          <label
            htmlFor="auth-email"
            className="mb-1.5 block text-sm font-semibold text-fg-primary"
          >
            <BilingualText tKey="auth.emailAddress" bothLayout="inline" />
          </label>
          <input
            id="auth-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={submitting}
            placeholder="name@example.com"
            className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary placeholder:text-fg-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="auth-password"
              className="text-sm font-semibold text-fg-primary"
            >
              <BilingualText tKey="auth.password" bothLayout="inline" />
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-brand hover:underline"
            >
              <BilingualText tKey="auth.forgotPassword" bothLayout="primary-only" />
            </Link>
          </div>

          <div className="relative">
            <input
              id="auth-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
              className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas pl-3.5 pr-11 text-sm text-fg-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[var(--radius-sm)] text-fg-muted hover:bg-subtle hover:text-fg-primary"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Dynamic MFA 2nd Factor Input when enabled on account */}
        {mfaStep ? (
          <div className="rounded-[var(--radius-md)] border border-violet-300/70 bg-[#F5F3FF] p-4 dark:border-violet-800 dark:bg-violet-950/40">
            <label
              htmlFor="auth-mfa"
              className="flex items-center gap-1.5 text-sm font-semibold text-fg-primary"
            >
              <KeyRound className="h-4 w-4 text-[#6D28D9] dark:text-violet-300" aria-hidden="true" />
              <BilingualText tKey="auth.mfaCodeLabel" bothLayout="inline" />
            </label>
            <p className="mt-1 text-xs text-fg-muted">
              <BilingualText tKey="auth.mfaPromptHint" bothLayout="primary-only" />
            </p>
            <input
              id="auth-mfa"
              name="totpCode"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              autoFocus
              required
              value={totpCode}
              onChange={(e) => setTotpCode(e.target.value)}
              placeholder="123456"
              className="mt-2.5 min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-surface px-3.5 font-mono text-base tracking-[0.2em] text-fg-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>
        ) : null}

        {role !== "admin" ? (
          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-fg-secondary">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-border-default accent-brand"
            />
            <BilingualText tKey="auth.rememberMe" bothLayout="inline" />
          </label>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className={buttonClasses({ size: "lg", className: "w-full" })}
        >
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <LogIn className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{t("auth.login")}</span>
        </button>
      </form>

      {/* Google OAuth shown ONLY when real GOOGLE_CLIENT_ID is configured & never for Admin */}
      {role !== "admin" && capabilities.googleOAuthConfigured ? (
        <div className="mt-4">
          <div className="relative my-4 flex items-center">
            <div className="flex-1 border-t border-border-subtle" />
            <span className="px-3 text-xs text-fg-muted">or</span>
            <div className="flex-1 border-t border-border-subtle" />
          </div>
          <a
            href={`/api/auth/google?role=${intendedRole}${nextParam ? `&next=${encodeURIComponent(nextParam)}` : ""}`}
            className={buttonClasses({
              variant: "outline",
              size: "md",
              className: "min-h-11 w-full",
            })}
          >
            <BilingualText tKey="auth.continueWithGoogle" bothLayout="inline" />
          </a>
        </div>
      ) : null}

      {/* Account Switching / Creation Footer Links */}
      <div className="mt-6 space-y-2.5 border-t border-border-subtle pt-5 text-center text-sm">
        {role === "customer" ? (
          <p className="text-fg-secondary">
            <Link
              href={`/register/customer${nextParam ? `?next=${encodeURIComponent(nextParam)}` : ""}`}
              className="font-semibold text-brand hover:underline"
            >
              <BilingualText tKey="auth.createAccount" bothLayout="inline" />
            </Link>
          </p>
        ) : role === "provider" ? (
          <p className="text-fg-secondary">
            <Link
              href="/register/provider"
              className="font-semibold text-brand-ink hover:underline"
            >
              <BilingualText tKey="auth.becomeProfessional" bothLayout="inline" />
            </Link>
          </p>
        ) : (
          <div className="space-y-1.5">
            <p className="text-xs text-fg-muted">
              <BilingualText tKey="auth.adminInviteOnlyNote" />
            </p>
            <p className="text-xs">
              <Link
                href="/admin/accept-invitation"
                className={cn(
                  "font-medium text-brand hover:underline underline-offset-4",
                  mode === "bn" && "font-bangla",
                )}
              >
                {mode === "bn" ? "অ্যাডমিন আমন্ত্রণ গ্রহণ করুন" : "Accept Admin Invitation"}
              </Link>
            </p>
          </div>
        )}

        <p className="text-xs text-fg-muted">
          <Link href="/services" className="hover:text-fg-primary hover:underline">
            <BilingualText tKey="auth.browseAsGuest" bothLayout="inline" />
          </Link>
        </p>
      </div>
    </div>
  );
}
