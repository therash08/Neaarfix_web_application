"use client";

import * as React from "react";
import {
  AlertCircle,
  CheckCircle2,
  KeyRound,
  Loader2,
  ShieldCheck,
  Trash2,
  UserPlus,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { buttonClasses } from "@/components/ui";

interface AdminInviteItem {
  id: string;
  email: string;
  status: string;
  expiresAt: string;
  createdAt: string;
}

export function AdminSecurityManager() {
  const { user, refreshSession } = useAuth();

  // MFA enrollment state
  const [mfaSecret, setMfaSecret] = React.useState<string | null>(null);
  const [otpauthUri, setOtpauthUri] = React.useState<string | null>(null);
  const [verifyCode, setVerifyCode] = React.useState("");
  const [recoveryCodes, setRecoveryCodes] = React.useState<string[] | null>(null);
  const [mfaBusy, setMfaBusy] = React.useState(false);

  // Admin invitation state
  const [invitations, setInvitations] = React.useState<AdminInviteItem[]>([]);
  const [inviteEmail, setInviteEmail] = React.useState("");
  const [createdInvitePath, setCreatedInvitePath] = React.useState<string | null>(
    null,
  );
  const [inviteBusy, setInviteBusy] = React.useState(false);

  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const loadInvites = React.useCallback(async () => {
    const res = await fetch("/api/admin/invitations", {
      credentials: "include",
      cache: "no-store",
    });
    if (res.ok) {
      const data = (await res.json()) as { invitations?: AdminInviteItem[] };
      setInvitations(data.invitations ?? []);
    }
  }, []);

  React.useEffect(() => {
    void loadInvites();
  }, [loadInvites]);

  const startMfa = async () => {
    setMfaBusy(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/mfa", {
        method: "POST",
        credentials: "include",
      });
      const data = (await res.json()) as {
        secret?: string;
        otpauthUri?: string;
        error?: string;
      };
      if (!res.ok) {
        setErrorMsg(data.error ?? "Unable to start MFA enrollment.");
        return;
      }
      setMfaSecret(data.secret ?? null);
      setOtpauthUri(data.otpauthUri ?? null);
    } finally {
      setMfaBusy(false);
    }
  };

  const confirmMfa = async (e: React.FormEvent) => {
    e.preventDefault();
    setMfaBusy(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/mfa", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ code: verifyCode }),
      });
      const data = (await res.json()) as {
        recoveryCodes?: string[];
        error?: string;
      };
      if (!res.ok) {
        setErrorMsg(data.error ?? "Invalid code.");
        return;
      }
      setRecoveryCodes(data.recoveryCodes ?? null);
      setMfaSecret(null);
      setOtpauthUri(null);
      setVerifyCode("");
      await refreshSession();
    } finally {
      setMfaBusy(false);
    }
  };

  const createInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setInviteBusy(true);
    setErrorMsg(null);
    setCreatedInvitePath(null);
    try {
      const res = await fetch("/api/admin/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: inviteEmail, expiresHours: 48 }),
      });
      const data = (await res.json()) as {
        error?: string;
        invitePath?: string | null;
      };
      if (!res.ok) {
        setErrorMsg(data.error ?? "Unable to create invitation.");
        return;
      }
      setInviteEmail("");
      setCreatedInvitePath(data.invitePath ?? null);
      await loadInvites();
    } finally {
      setInviteBusy(false);
    }
  };

  const revokeInvite = async (id: string) => {
    await fetch(`/api/admin/invitations?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      credentials: "include",
    });
    await loadInvites();
  };

  return (
    <div className="space-y-8">
      <div>
        <BilingualText
          as="h1"
          tKey="auth.securitySettings"
          bothLayout="stacked"
          className="text-2xl font-extrabold text-fg-primary"
          bnClassName="mt-0.5 text-base font-semibold text-fg-secondary"
        />
        <p className="mt-1 text-sm text-fg-secondary">
          Manage Administrator TOTP multi-factor authentication and single-use admin invitations.
        </p>
      </div>

      {errorMsg ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-[var(--radius-md)] border border-danger-border bg-danger-bg p-3.5 text-sm text-danger-fg"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      ) : null}

      {/* TOTP MFA Enrollment Section */}
      <section className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[#F5F3FF] text-[#6D28D9] dark:bg-violet-950/70 dark:text-violet-300">
              <KeyRound className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-fg-primary">
                Authenticator App (TOTP MFA)
              </h2>
              <p className="text-xs text-fg-muted">
                Status: {user?.mfaEnabled ? "Enabled" : "Not enrolled yet"}
              </p>
            </div>
          </div>

          {!user?.mfaEnabled && !mfaSecret ? (
            <button
              type="button"
              disabled={mfaBusy}
              onClick={startMfa}
              className={buttonClasses({ size: "md" })}
            >
              {mfaBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
              <span>Set Up Authenticator</span>
            </button>
          ) : null}
        </div>

        {mfaSecret ? (
          <form onSubmit={confirmMfa} className="mt-5 space-y-4 border-t border-border-subtle pt-5">
            <p className="text-sm text-fg-secondary">
              Add this manual key to Google Authenticator, Authy, or 1Password, then enter the 6-digit code below:
            </p>
            <div className="rounded-[var(--radius-md)] border border-border-default bg-canvas p-3 font-mono text-sm font-bold text-fg-primary break-all">
              {mfaSecret}
            </div>
            {otpauthUri ? (
              <p className="break-all text-xs text-fg-muted">{otpauthUri}</p>
            ) : null}
            <div className="flex flex-wrap gap-3">
              <input
                type="text"
                inputMode="numeric"
                required
                value={verifyCode}
                onChange={(e) => setVerifyCode(e.target.value)}
                placeholder="Enter 6-digit code"
                className="min-h-11 w-48 rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 font-mono text-sm text-fg-primary"
              />
              <button
                type="submit"
                disabled={mfaBusy}
                className={buttonClasses({ size: "md" })}
              >
                {mfaBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                <span>Verify &amp; Enable MFA</span>
              </button>
            </div>
          </form>
        ) : null}

        {recoveryCodes ? (
          <div className="mt-5 rounded-[var(--radius-lg)] border border-emerald-300/70 bg-emerald-50/70 p-4 dark:border-emerald-800 dark:bg-emerald-950/40">
            <p className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 className="h-4 w-4" />
              MFA Enabled — Save these single-use recovery codes securely (shown once):
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs sm:grid-cols-4">
              {recoveryCodes.map((code) => (
                <span
                  key={code}
                  className="rounded border border-emerald-300/60 bg-surface px-2 py-1 text-center font-semibold text-fg-primary"
                >
                  {code}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      {/* Admin Invitations Section */}
      <section className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6">
        <h2 className="text-lg font-bold text-fg-primary">
          Administrator Invitations
        </h2>
        <p className="mt-1 text-xs text-fg-muted">
          Invite an authorized team member using an expiring single-use token (48h validity).
        </p>

        <form onSubmit={createInvite} className="mt-4 flex flex-wrap gap-3">
          <input
            type="email"
            required
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="admin-colleague@example.com"
            className="min-h-11 flex-1 rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary"
          />
          <button
            type="submit"
            disabled={inviteBusy}
            className={buttonClasses({ size: "md" })}
          >
            {inviteBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
            <span>Create Invitation</span>
          </button>
        </form>

        {createdInvitePath ? (
          <div className="mt-4 rounded-[var(--radius-md)] border border-amber-300/70 bg-amber-50/70 p-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            <p className="font-semibold">
              Email provider is not configured. Share this single-use path privately with the recipient:
            </p>
            <code className="mt-1 block break-all font-mono">{createdInvitePath}</code>
          </div>
        ) : null}

        <div className="mt-5 divide-y divide-border-subtle rounded-[var(--radius-lg)] border border-border-subtle">
          {invitations.length === 0 ? (
            <p className="p-4 text-xs text-fg-muted">No invitations created yet.</p>
          ) : (
            invitations.map((inv) => (
              <div
                key={inv.id}
                className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm"
              >
                <div>
                  <p className="font-semibold text-fg-primary">{inv.email}</p>
                  <p className="text-xs text-fg-muted">
                    Status: {inv.status} · Expires: {new Date(inv.expiresAt).toLocaleString()}
                  </p>
                </div>
                {inv.status === "PENDING" ? (
                  <button
                    type="button"
                    onClick={() => void revokeInvite(inv.id)}
                    className={buttonClasses({
                      variant: "ghost",
                      size: "sm",
                      className: "text-danger-fg",
                    })}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Revoke</span>
                  </button>
                ) : null}
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
