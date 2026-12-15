"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  LogOut,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { buttonClasses } from "@/components/ui";
import { ProviderApplicationStatus } from "@/lib/auth/types";

export function ProviderStatusView() {
  const router = useRouter();
  const { user, loading, logout, refreshSession } = useAuth();

  React.useEffect(() => {
    if (
      !loading &&
      user?.providerApplication?.status === ProviderApplicationStatus.APPROVED
    ) {
      router.replace("/provider/dashboard");
    }
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-8 text-center text-sm text-fg-muted">
        Loading your application status...
      </div>
    );
  }

  if (!user || !user.providerApplication) {
    return (
      <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-8 text-center">
        <p className="text-sm text-fg-secondary">
          Sign in with your Service Provider account to check your application status.
        </p>
        <div className="mt-5 flex justify-center gap-3">
          <Link href="/login/provider" className={buttonClasses({ size: "md" })}>
            <BilingualText tKey="auth.login" bothLayout="inline" />
          </Link>
          <Link
            href="/register/provider"
            className={buttonClasses({ variant: "outline", size: "md" })}
          >
            <BilingualText tKey="auth.becomeProfessional" bothLayout="inline" />
          </Link>
        </div>
      </div>
    );
  }

  const app = user.providerApplication;
  const status = app.status;

  return (
    <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6 shadow-[var(--shadow-sm)] sm:p-8">
      {/* Status Banner */}
      {status === ProviderApplicationStatus.PENDING ? (
        <div className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-amber-300/70 bg-amber-50/70 p-4 dark:border-amber-800 dark:bg-amber-950/40">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-300" />
          <div>
            <BilingualText
              as="h1"
              tKey="auth.applicationUnderReviewTitle"
              bothLayout="stacked"
              className="text-xl font-extrabold text-fg-primary"
              bnClassName="mt-0.5 text-sm font-semibold text-fg-secondary"
            />
            <BilingualText
              as="p"
              tKey="auth.applicationUnderReviewDesc"
              bothLayout="stacked"
              className="mt-2 text-sm text-fg-secondary"
              bnClassName="mt-1 text-xs text-fg-muted"
            />
          </div>
        </div>
      ) : status === ProviderApplicationStatus.REJECTED ? (
        <div className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-danger-border bg-danger-bg p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger-fg" />
          <div>
            <BilingualText
              as="h1"
              tKey="auth.rejected"
              bothLayout="stacked"
              className="text-xl font-extrabold text-danger-fg"
              bnClassName="mt-0.5 text-sm font-semibold text-danger-fg"
            />
            {app.rejectionReason ? (
              <p className="mt-2 text-sm text-fg-primary">
                {app.rejectionReason}
              </p>
            ) : null}
          </div>
        </div>
      ) : status === ProviderApplicationStatus.SUSPENDED ? (
        <div className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-danger-border bg-danger-bg p-4">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-danger-fg" />
          <div>
            <BilingualText
              as="h1"
              tKey="auth.suspended"
              bothLayout="stacked"
              className="text-xl font-extrabold text-danger-fg"
              bnClassName="mt-0.5 text-sm font-semibold text-danger-fg"
            />
            <BilingualText
              as="p"
              tKey="auth.accountSuspendedDesc"
              bothLayout="stacked"
              className="mt-2 text-sm text-fg-secondary"
              bnClassName="mt-1 text-xs text-fg-muted"
            />
          </div>
        </div>
      ) : status === ProviderApplicationStatus.APPROVED ? (
        <div className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-emerald-300/70 bg-emerald-50/70 p-4 dark:border-emerald-800 dark:bg-emerald-950/40">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <BilingualText
              as="h1"
              tKey="auth.approved"
              bothLayout="stacked"
              className="text-xl font-extrabold text-fg-primary"
            />
          </div>
        </div>
      ) : null}

      {/* Application Summary */}
      <dl className="mt-6 divide-y divide-border-subtle rounded-[var(--radius-lg)] border border-border-subtle bg-canvas px-4 text-sm">
        <div className="flex items-center justify-between py-3">
          <dt className="text-fg-muted">Reference</dt>
          <dd className="font-mono font-bold text-fg-primary">{app.referenceCode}</dd>
        </div>
        <div className="flex items-center justify-between py-3">
          <dt className="text-fg-muted">Status</dt>
          <dd className="font-semibold text-fg-primary">{app.status}</dd>
        </div>
        {app.submittedAt ? (
          <div className="flex items-center justify-between py-3">
            <dt className="text-fg-muted">Submitted</dt>
            <dd className="text-fg-primary">
              {new Date(app.submittedAt).toLocaleString()}
            </dd>
          </div>
        ) : null}
        <div className="flex items-start justify-between gap-4 py-3">
          <dt className="text-fg-muted">Services</dt>
          <dd className="text-right font-medium text-fg-primary">
            {app.serviceCategories.length > 0 ? app.serviceCategories.join(", ") : "—"}
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4 py-3">
          <dt className="text-fg-muted">Sylhet Areas</dt>
          <dd className="text-right font-medium text-fg-primary">
            {app.workingAreas.length > 0 ? app.workingAreas.join(", ") : "—"}
          </dd>
        </div>
      </dl>

      {/* Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2.5">
          {status === ProviderApplicationStatus.REJECTED ||
          status === ProviderApplicationStatus.DRAFT ? (
            <Link
              href="/register/provider"
              className={buttonClasses({ size: "md", className: "min-h-11" })}
            >
              <BilingualText tKey="auth.editAndResubmit" bothLayout="inline" />
            </Link>
          ) : null}

          {status === ProviderApplicationStatus.APPROVED ? (
            <Link
              href="/provider/dashboard"
              className={buttonClasses({ size: "md", className: "min-h-11" })}
            >
              <BilingualText tKey="auth.myDashboard" bothLayout="inline" />
            </Link>
          ) : null}

          <button
            type="button"
            onClick={() => void refreshSession()}
            className={buttonClasses({
              variant: "outline",
              size: "md",
              className: "min-h-11",
            })}
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Refresh Status</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => void logout("/")}
          className={buttonClasses({
            variant: "ghost",
            size: "md",
            className: "min-h-11 text-danger-fg hover:bg-danger-bg",
          })}
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <BilingualText tKey="auth.logout" bothLayout="inline" />
        </button>
      </div>
    </div>
  );
}
