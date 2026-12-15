"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, MailCheck } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { buttonClasses } from "@/components/ui";

export function VerifyEmailView() {
  const searchParams = useSearchParams();
  const { user, refreshSession } = useAuth();
  const token = searchParams.get("token")?.trim() ?? "";

  const [state, setState] = React.useState<
    "idle" | "verifying" | "verified" | "already" | "error"
  >(token ? "verifying" : "idle");
  const [message, setMessage] = React.useState<string>("");
  const [resending, setResending] = React.useState(false);

  React.useEffect(() => {
    if (!token) return;
    let active = true;
    async function verify() {
      try {
        const res = await fetch("/api/auth/verify-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });
        const data = (await res.json()) as { status?: string; error?: string };
        if (!active) return;
        if (!res.ok) {
          setState("error");
          setMessage(data.error ?? "Verification link is invalid or expired.");
          return;
        }
        setState(data.status === "ALREADY_VERIFIED" ? "already" : "verified");
        await refreshSession();
      } catch {
        if (!active) return;
        setState("error");
        setMessage("Unable to verify email right now.");
      }
    }
    void verify();
    return () => {
      active = false;
    };
  }, [token, refreshSession]);

  const handleResend = async () => {
    setResending(true);
    setMessage("");
    try {
      const res = await fetch("/api/auth/verify-email", {
        method: "PUT",
        credentials: "include",
      });
      const data = (await res.json()) as {
        delivered?: boolean;
        reason?: string;
        error?: string;
      };
      if (data.delivered) {
        setMessage("A fresh verification email has been sent.");
      } else if (data.reason === "EMAIL_NOT_CONFIGURED") {
        setMessage(
          "Email delivery is not configured yet (RESEND_API_KEY and EMAIL_FROM required).",
        );
      } else {
        setMessage(data.error ?? "Unable to resend verification email.");
      }
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6 text-center shadow-[var(--shadow-sm)] sm:p-8">
      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-wash text-brand">
        {state === "verifying" ? (
          <Loader2 className="h-6 w-6 animate-spin" />
        ) : state === "verified" || state === "already" ? (
          <CheckCircle2 className="h-6 w-6 text-emerald-600" />
        ) : state === "error" ? (
          <AlertCircle className="h-6 w-6 text-danger-fg" />
        ) : (
          <MailCheck className="h-6 w-6" />
        )}
      </span>

      <BilingualText
        as="h1"
        tKey="auth.verifyYourEmail"
        bothLayout="stacked"
        className="mt-4 text-2xl font-extrabold text-fg-primary"
        bnClassName="mt-0.5 text-base font-semibold text-fg-secondary"
      />

      <p className="mt-3 text-sm text-fg-secondary">
        {state === "verifying"
          ? "Verifying your email link..."
          : state === "verified"
            ? "Your email address has been verified successfully."
            : state === "already"
              ? "Your email address is already verified."
              : message ||
                "Open the verification link sent to your email address to verify your account."}
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {user && !user.emailVerified && state !== "verified" ? (
          <button
            type="button"
            disabled={resending}
            onClick={handleResend}
            className={buttonClasses({ variant: "outline", size: "md" })}
          >
            {resending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            <BilingualText tKey="auth.resendVerification" bothLayout="inline" />
          </button>
        ) : null}

        <Link
          href={user ? "/customer/dashboard" : "/login"}
          className={buttonClasses({ size: "md" })}
        >
          <BilingualText
            tKey={user ? "auth.myDashboard" : "auth.login"}
            bothLayout="inline"
          />
        </Link>
      </div>
    </div>
  );
}
