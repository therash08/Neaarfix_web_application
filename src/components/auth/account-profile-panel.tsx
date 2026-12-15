"use client";

import * as React from "react";
import {
  AlertCircle,
  CheckCircle2,
  KeyRound,
  Loader2,
  LogOut,
  Save,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { PasswordStrength } from "@/components/auth/password-strength";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { buttonClasses } from "@/components/ui";

/**
 * Live database-backed Account Profile & Password Security panel (Phase 04 Step 19).
 * Updates only safe self-managed fields via PATCH /api/account/profile and POST /api/account/password.
 */
export function AccountProfilePanel() {
  const { user, refreshSession, logout } = useAuth();

  const [fullName, setFullName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [avatarUrl, setAvatarUrl] = React.useState<string | null>(null);
  const [profileBusy, setProfileBusy] = React.useState(false);
  const [profileMsg, setProfileMsg] = React.useState<string | null>(null);
  const [profileErr, setProfileErr] = React.useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmNewPassword, setConfirmNewPassword] = React.useState("");
  const [passBusy, setPassBusy] = React.useState(false);
  const [passMsg, setPassMsg] = React.useState<string | null>(null);
  const [passErr, setPassErr] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!user) return;
    setFullName(user.fullName);
    setPhone(user.phone ?? "");
    setAvatarUrl(user.avatarUrl);
  }, [user]);

  if (!user) return null;

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setProfileErr("Please select a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > 300 * 1024) {
      setProfileErr("Profile image must be smaller than 300KB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarUrl(reader.result);
        setProfileErr(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileBusy(true);
    setProfileMsg(null);
    setProfileErr(null);
    try {
      const res = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          fullName,
          phone: phone || null,
          avatarUrl,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setProfileErr(data.error ?? "Unable to save profile.");
        return;
      }
      await refreshSession();
      setProfileMsg("Account profile updated successfully.");
    } finally {
      setProfileBusy(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassBusy(true);
    setPassMsg(null);
    setPassErr(null);
    try {
      const res = await fetch("/api/account/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          currentPassword,
          newPassword,
          confirmNewPassword,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setPassErr(data.error ?? "Unable to change password.");
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      setPassMsg("Password changed. Other active sessions have been signed out.");
    } finally {
      setPassBusy(false);
    }
  };

  return (
    <section className="mb-8 space-y-6 rounded-[var(--radius-xl)] border border-brand-border/60 bg-surface p-6 shadow-[var(--shadow-xs)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4">
        <div className="flex items-center gap-3">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={user.fullName}
              className="h-12 w-12 rounded-full border border-border-subtle object-cover"
            />
          ) : (
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand text-sm font-bold text-fg-on-brand">
              {user.fullName.slice(0, 2).toUpperCase()}
            </span>
          )}
          <div>
            <h2 className="text-lg font-bold text-fg-primary">{user.fullName}</h2>
            <p className="text-xs text-fg-muted">
              {user.email} · Role: <strong>{user.role}</strong> ·{" "}
              {user.emailVerified ? "Verified Email" : "Email Pending Verification"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void logout("/")}
          className={buttonClasses({
            variant: "outline",
            size: "sm",
            className: "text-danger-fg",
          })}
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <BilingualText tKey="auth.logout" bothLayout="inline" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Profile Form */}
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <h3 className="flex items-center gap-2 text-sm font-bold text-fg-primary">
            <ShieldCheck className="h-4 w-4 text-brand" />
            <span>Authenticated Account Profile</span>
          </h3>

          {profileErr ? (
            <p className="flex items-center gap-2 text-xs text-danger-fg">
              <AlertCircle className="h-4 w-4" />
              {profileErr}
            </p>
          ) : null}
          {profileMsg ? (
            <p className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              {profileMsg}
            </p>
          ) : null}

          <div>
            <label htmlFor="acct-name" className="mb-1 block text-xs font-semibold text-fg-secondary">
              <BilingualText tKey="auth.fullName" bothLayout="inline" />
            </label>
            <input
              id="acct-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="min-h-10 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3 text-sm text-fg-primary"
            />
          </div>

          <div>
            <label htmlFor="acct-phone" className="mb-1 block text-xs font-semibold text-fg-secondary">
              <BilingualText tKey="auth.phoneNumber" bothLayout="inline" />
            </label>
            <input
              id="acct-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+88017XXXXXXXX"
              className="min-h-10 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3 text-sm text-fg-primary"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-[var(--radius-md)] border border-border-default bg-canvas px-3 text-xs font-semibold text-fg-primary hover:bg-subtle">
              <Upload className="h-3.5 w-3.5" />
              <span>Update Photo</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleAvatarChange}
                className="sr-only"
              />
            </label>

            <button
              type="submit"
              disabled={profileBusy}
              className={buttonClasses({ size: "sm", className: "min-h-9" })}
            >
              {profileBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>Save Profile</span>
            </button>
          </div>
        </form>

        {/* Password Change Form */}
        <form onSubmit={handleChangePassword} className="space-y-4">
          <h3 className="flex items-center gap-2 text-sm font-bold text-fg-primary">
            <KeyRound className="h-4 w-4 text-brand" />
            <BilingualText tKey="auth.resetPassword" bothLayout="inline" />
          </h3>

          {passErr ? (
            <p className="flex items-center gap-2 text-xs text-danger-fg">
              <AlertCircle className="h-4 w-4" />
              {passErr}
            </p>
          ) : null}
          {passMsg ? (
            <p className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              {passMsg}
            </p>
          ) : null}

          <div>
            <label htmlFor="acct-cur-pass" className="mb-1 block text-xs font-semibold text-fg-secondary">
              <BilingualText tKey="auth.currentPassword" bothLayout="inline" />
            </label>
            <input
              id="acct-cur-pass"
              type="password"
              autoComplete="current-password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="min-h-10 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3 text-sm text-fg-primary"
            />
          </div>

          <div>
            <label htmlFor="acct-new-pass" className="mb-1 block text-xs font-semibold text-fg-secondary">
              <BilingualText tKey="auth.newPassword" bothLayout="inline" />
            </label>
            <input
              id="acct-new-pass"
              type="password"
              autoComplete="new-password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="min-h-10 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3 text-sm text-fg-primary"
            />
            <PasswordStrength password={newPassword} />
          </div>

          <div>
            <label htmlFor="acct-cnew-pass" className="mb-1 block text-xs font-semibold text-fg-secondary">
              <BilingualText tKey="auth.confirmPassword" bothLayout="inline" />
            </label>
            <input
              id="acct-cnew-pass"
              type="password"
              autoComplete="new-password"
              required
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              className="min-h-10 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3 text-sm text-fg-primary"
            />
          </div>

          <button
            type="submit"
            disabled={passBusy}
            className={buttonClasses({ variant: "outline", size: "sm", className: "min-h-9" })}
          >
            {passBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <KeyRound className="h-3.5 w-3.5" />}
            <span>Update Password</span>
          </button>
        </form>
      </div>
    </section>
  );
}
