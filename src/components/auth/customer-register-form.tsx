"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, Eye, EyeOff, Loader2, UserPlus } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { PasswordStrength } from "@/components/auth/password-strength";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { buttonClasses } from "@/components/ui";
import { UserRole } from "@/lib/auth/types";

export function CustomerRegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useLanguage();
  const { capabilities, refreshSession } = useAuth();

  const nextParam = searchParams.get("next");

  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [acceptTerms, setAcceptTerms] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);

  const [submitting, setSubmitting] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string[]>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/register/customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          fullName,
          email,
          phone,
          password,
          confirmPassword,
          acceptTerms,
        }),
      });

      const data = (await res.json()) as {
        error?: string;
        fieldErrors?: Record<string, string[]>;
        destination?: string;
      };

      if (!res.ok) {
        setErrorMsg(data.error ?? "Please review the highlighted fields.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      await refreshSession();
      const target =
        nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//")
          ? nextParam
          : (data.destination ?? "/customer/dashboard");
      router.push(target);
      router.refresh();
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6 shadow-[var(--shadow-sm)] sm:p-8">
      <BilingualText
        as="h1"
        tKey="auth.createYourAccount"
        bothLayout="stacked"
        className="text-2xl font-extrabold tracking-[-0.02em] text-fg-primary"
        bnClassName="mt-0.5 text-base font-semibold text-fg-secondary"
      />
      <BilingualText
        as="p"
        tKey="auth.customerRoleDesc"
        bothLayout="stacked"
        className="mt-2 text-sm text-fg-secondary"
        bnClassName="mt-0.5 text-xs text-fg-muted"
      />

      {errorMsg ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-[var(--radius-md)] border border-danger-border bg-danger-bg px-3.5 py-3 text-sm text-danger-fg"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <div>
          <label
            htmlFor="reg-fullname"
            className="mb-1.5 block text-sm font-semibold text-fg-primary"
          >
            <BilingualText tKey="auth.fullName" bothLayout="inline" />
          </label>
          <input
            id="reg-fullname"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Tariqul Islam"
            className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary placeholder:text-fg-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          {fieldErrors.fullName?.[0] ? (
            <p className="mt-1 text-xs text-danger-fg">{fieldErrors.fullName[0]}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="reg-email"
            className="mb-1.5 block text-sm font-semibold text-fg-primary"
          >
            <BilingualText tKey="auth.emailAddress" bothLayout="inline" />
          </label>
          <input
            id="reg-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary placeholder:text-fg-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          {fieldErrors.email?.[0] ? (
            <p className="mt-1 text-xs text-danger-fg">{fieldErrors.email[0]}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="reg-phone"
            className="mb-1.5 block text-sm font-semibold text-fg-primary"
          >
            <BilingualText tKey="auth.phoneNumber" bothLayout="inline" />
          </label>
          <input
            id="reg-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="017XXXXXXXX or +88017XXXXXXXX"
            className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary placeholder:text-fg-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          {fieldErrors.phone?.[0] ? (
            <p className="mt-1 text-xs text-danger-fg">{fieldErrors.phone[0]}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="reg-password"
            className="mb-1.5 block text-sm font-semibold text-fg-primary"
          >
            <BilingualText tKey="auth.password" bothLayout="inline" />
          </label>
          <div className="relative">
            <input
              id="reg-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
          <PasswordStrength password={password} />
          {fieldErrors.password?.[0] ? (
            <p className="mt-1 text-xs text-danger-fg">{fieldErrors.password[0]}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="reg-confirm-password"
            className="mb-1.5 block text-sm font-semibold text-fg-primary"
          >
            <BilingualText tKey="auth.confirmPassword" bothLayout="inline" />
          </label>
          <input
            id="reg-confirm-password"
            name="confirmPassword"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          {fieldErrors.confirmPassword?.[0] ? (
            <p className="mt-1 text-xs text-danger-fg">
              {fieldErrors.confirmPassword[0]}
            </p>
          ) : null}
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-fg-secondary">
          <input
            type="checkbox"
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-default accent-brand"
          />
          <BilingualText tKey="auth.acceptTermsLabel" bothLayout="inline" />
        </label>
        {fieldErrors.acceptTerms?.[0] ? (
          <p className="text-xs text-danger-fg">{fieldErrors.acceptTerms[0]}</p>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className={buttonClasses({ size: "lg", className: "min-h-12 w-full" })}
        >
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <UserPlus className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{t("auth.createAccount")}</span>
        </button>
      </form>

      {capabilities.googleOAuthConfigured ? (
        <div className="mt-4">
          <a
            href={`/api/auth/google?role=${UserRole.CUSTOMER}${nextParam ? `&next=${encodeURIComponent(nextParam)}` : ""}`}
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

      <div className="mt-6 border-t border-border-subtle pt-4 text-center text-sm text-fg-secondary">
        <Link
          href={`/login/customer${nextParam ? `?next=${encodeURIComponent(nextParam)}` : ""}`}
          className="font-semibold text-brand hover:underline"
        >
          <BilingualText tKey="auth.login" bothLayout="inline" />
        </Link>
      </div>
    </div>
  );
}
