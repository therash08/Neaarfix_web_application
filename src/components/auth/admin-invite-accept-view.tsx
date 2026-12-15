"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, Lock, ShieldCheck } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { PasswordStrength } from "@/components/auth/password-strength";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { buttonClasses } from "@/components/ui";

export function AdminInviteAcceptView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refreshSession } = useAuth();
  const token = searchParams.get("token")?.trim() ?? "";

  const [checking, setChecking] = React.useState(true);
  const [inviteValid, setInviteValid] = React.useState(false);
  const [inviteEmail, setInviteEmail] = React.useState<string>("");
  const [invalidReason, setInvalidReason] = React.useState<string>("INVITATION_REQUIRED");

  const [fullName, setFullName] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  React.useEffect(() => {
    let active = true;
    async function check() {
      if (!token) {
        setInviteValid(false);
        setInvalidReason("INVITATION_REQUIRED");
        setChecking(false);
        return;
      }
      try {
        const res = await fetch(
          `/api/admin/invitations/accept?token=${encodeURIComponent(token)}`,
          { cache: "no-store" },
        );
        const data = (await res.json()) as {
          valid?: boolean;
          email?: string;
          reason?: string;
        };
        if (!active) return;
        setInviteValid(Boolean(data.valid));
        setInviteEmail(data.email ?? "");
        setInvalidReason(data.reason ?? "INVALID_INVITATION");
      } catch {
        if (!active) return;
        setInviteValid(false);
        setInvalidReason("SERVER_ERROR");
      } finally {
        if (active) setChecking(false);
      }
    }
    void check();
    return () => {
      active = false;
    };
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/invitations/accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ token, fullName, password, confirmPassword }),
      });
      const data = (await res.json()) as { error?: string; destination?: string };
      if (!res.ok) {
        setErrorMsg(data.error ?? "Unable to accept invitation.");
        return;
      }
      await refreshSession();
      router.push(data.destination ?? "/admin/dashboard");
      router.refresh();
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (checking) {
    return (
      <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-8 text-center text-sm text-fg-muted">
        Verifying administrator invitation...
      </div>
    );
  }

  if (!inviteValid) {
    return (
      <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6 text-center shadow-[var(--shadow-sm)] sm:p-8">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F3FF] text-[#6D28D9] dark:bg-violet-950/70 dark:text-violet-300">
          <Lock className="h-6 w-6" aria-hidden="true" />
        </span>

        <BilingualText
          as="h1"
          tKey="auth.invitationRequired"
          bothLayout="stacked"
          className="mt-4 text-2xl font-extrabold text-fg-primary"
          bnClassName="mt-0.5 text-base font-semibold text-fg-secondary"
        />

        <BilingualText
          as="p"
          tKey="auth.adminInviteOnlyNote"
          bothLayout="stacked"
          className="mt-2.5 text-sm leading-relaxed text-fg-secondary"
          bnClassName="mt-1 text-xs text-fg-muted"
        />

        {invalidReason !== "INVITATION_REQUIRED" ? (
          <p className="mt-3 rounded-[var(--radius-md)] border border-danger-border bg-danger-bg px-3 py-2 text-xs font-medium text-danger-fg">
            Status: {invalidReason.replace(/_/g, " ")}
          </p>
        ) : null}

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/login/admin" className={buttonClasses({ size: "md" })}>
            <BilingualText tKey="auth.login" bothLayout="inline" />
          </Link>
          <Link
            href="/"
            className={buttonClasses({ variant: "outline", size: "md" })}
          >
            <BilingualText tKey="auth.backToHome" bothLayout="inline" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6 shadow-[var(--shadow-sm)] sm:p-8">
      <div className="flex items-center gap-2 text-xs font-semibold text-[#6D28D9] dark:text-violet-300">
        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        <span>Verified Invitation · {inviteEmail}</span>
      </div>

      <BilingualText
        as="h1"
        tKey="auth.adminPortalTitle"
        bothLayout="stacked"
        className="mt-2 text-2xl font-extrabold text-fg-primary"
        bnClassName="mt-0.5 text-base font-semibold text-fg-secondary"
      />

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
          <label htmlFor="adm-name" className="mb-1.5 block text-sm font-semibold text-fg-primary">
            <BilingualText tKey="auth.fullName" bothLayout="inline" />
          </label>
          <input
            id="adm-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary focus:border-brand focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="adm-pass" className="mb-1.5 block text-sm font-semibold text-fg-primary">
            <BilingualText tKey="auth.password" bothLayout="inline" />
          </label>
          <input
            id="adm-pass"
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
          <label htmlFor="adm-cpass" className="mb-1.5 block text-sm font-semibold text-fg-primary">
            <BilingualText tKey="auth.confirmPassword" bothLayout="inline" />
          </label>
          <input
            id="adm-cpass"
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
            <CheckCircle2 className="h-4 w-4" />
          )}
          <span>Activate Administrator Account</span>
        </button>
      </form>
    </div>
  );
}
