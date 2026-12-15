"use client";

import * as React from "react";
import {
  AlertCircle,
  Ban,
  CheckCircle2,
  Loader2,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { buttonClasses } from "@/components/ui";

interface AdminProviderAppItem {
  id: string;
  referenceCode: string;
  fullName: string;
  email: string;
  phone: string | null;
  status: string;
  primaryProfession: string;
  yearsExperience: number;
  bio: string;
  serviceCategories: string[];
  workingAreas: string[];
  rejectionReason: string | null;
  submittedAt: string | null;
}

export function ProviderApplicationsManager() {
  const [applications, setApplications] = React.useState<AdminProviderAppItem[]>(
    [],
  );
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [busyId, setBusyId] = React.useState<string | null>(null);
  const [reasonDrafts, setReasonDrafts] = React.useState<Record<string, string>>(
    {},
  );

  const load = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/providers/applications", {
        credentials: "include",
        cache: "no-store",
      });
      const data = (await res.json()) as {
        applications?: AdminProviderAppItem[];
        error?: string;
      };
      if (!res.ok) {
        setError(data.error ?? "Unable to load provider applications.");
        return;
      }
      setApplications(data.applications ?? []);
    } catch {
      setError("Network error while loading applications.");
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void load();
  }, [load]);

  const handleAction = async (
    id: string,
    action: "APPROVE" | "REJECT" | "SUSPEND",
  ) => {
    const reason = reasonDrafts[id]?.trim();
    if (action === "REJECT" && (!reason || reason.length < 5)) {
      setError("Enter a clear applicant-facing rejection reason before rejecting.");
      return;
    }

    setBusyId(id);
    setError(null);
    try {
      const res = await fetch(
        `/api/admin/providers/applications/${encodeURIComponent(id)}/review`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            action,
            rejectionReason: reason || undefined,
          }),
        },
      );
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Action failed.");
        return;
      }
      await load();
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <BilingualText
            as="h1"
            tKey="auth.providerApplications"
            bothLayout="stacked"
            className="text-2xl font-extrabold text-fg-primary"
            bnClassName="mt-0.5 text-base font-semibold text-fg-secondary"
          />
          <p className="mt-1 text-sm text-fg-secondary">
            Review persisted Service Provider applications, approve qualified professionals, or restrict accounts.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void load()}
          className={buttonClasses({ variant: "outline", size: "md" })}
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>Refresh</span>
        </button>
      </div>

      {error ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-[var(--radius-md)] border border-danger-border bg-danger-bg p-3.5 text-sm text-danger-fg"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      {loading ? (
        <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-8 text-center text-sm text-fg-muted">
          Loading provider applications...
        </div>
      ) : applications.length === 0 ? (
        <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-8 text-center text-sm text-fg-secondary">
          No provider applications have been submitted yet.
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => {
            const isBusy = busyId === app.id;
            return (
              <article
                key={app.id}
                className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-5 shadow-[var(--shadow-xs)]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-bold text-fg-primary">
                        {app.fullName}
                      </h2>
                      <span className="rounded-[var(--radius-sm)] bg-subtle px-2 py-0.5 font-mono text-xs font-semibold text-fg-secondary">
                        {app.referenceCode}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-fg-muted">
                      {app.email} {app.phone ? `· ${app.phone}` : ""}
                    </p>
                  </div>

                  <span className="rounded-[var(--radius-sm)] border border-border-default bg-canvas px-2.5 py-1 text-xs font-bold text-fg-primary">
                    {app.status}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                  <div>
                    <span className="text-xs font-semibold text-fg-muted">
                      Profession &amp; Experience
                    </span>
                    <p className="font-medium text-fg-primary">
                      {app.primaryProfession || "—"} ({app.yearsExperience} yrs)
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-fg-muted">
                      Categories
                    </span>
                    <p className="font-medium text-fg-primary">
                      {app.serviceCategories.join(", ") || "—"}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-fg-muted">
                      Sylhet Areas
                    </span>
                    <p className="font-medium text-fg-primary">
                      {app.workingAreas.join(", ") || "—"}
                    </p>
                  </div>
                </div>

                {app.bio ? (
                  <p className="mt-3 text-sm text-fg-secondary">{app.bio}</p>
                ) : null}

                {/* Review Controls */}
                <div className="mt-4 flex flex-col gap-3 border-t border-border-subtle pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <input
                    type="text"
                    value={reasonDrafts[app.id] ?? ""}
                    onChange={(e) =>
                      setReasonDrafts((prev) => ({
                        ...prev,
                        [app.id]: e.target.value,
                      }))
                    }
                    placeholder="Applicant-facing reason (required for Reject / optional for Suspend)"
                    className="min-h-10 flex-1 rounded-[var(--radius-md)] border border-border-default bg-canvas px-3 text-xs text-fg-primary"
                  />

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={isBusy || app.status === "APPROVED"}
                      onClick={() => void handleAction(app.id, "APPROVE")}
                      className={buttonClasses({ size: "sm", className: "min-h-9" })}
                    >
                      {isBusy ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      )}
                      <span>Approve</span>
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void handleAction(app.id, "REJECT")}
                      className={buttonClasses({
                        variant: "outline",
                        size: "sm",
                        className: "min-h-9 text-danger-fg",
                      })}
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      <span>Reject</span>
                    </button>

                    {app.status === "APPROVED" ? (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleAction(app.id, "SUSPEND")}
                        className={buttonClasses({
                          variant: "destructive",
                          size: "sm",
                          className: "min-h-9",
                        })}
                      >
                        <Ban className="h-3.5 w-3.5" />
                        <span>Suspend</span>
                      </button>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
