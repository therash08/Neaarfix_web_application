"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle } from "@phosphor-icons/react";
import { PasswordInput } from "@/components/auth/password-input";
import { useLanguage } from "@/components/i18n/language-provider";
import { Badge, Button, LinkButton, useToast } from "@/components/ui";

export function ResetPasswordForm() {
  const { pick } = useLanguage();
  const { toast } = useToast();
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [errors, setErrors] = React.useState<{
    password?: string;
    confirm?: string;
  }>({});
  const [loading, setLoading] = React.useState(false);
  const [updated, setUpdated] = React.useState(false);

  const hasMinLen = newPassword.length >= 8;
  const hasLetter = /[a-zA-Z]/.test(newPassword);
  const hasNumber = /\d/.test(newPassword);
  const passwordsMatch =
    confirmPassword.length > 0 && confirmPassword === newPassword;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: { password?: string; confirm?: string } = {};

    if (!hasMinLen || !hasLetter || !hasNumber) {
      next.password = pick(
        "Use at least 8 characters with both letters and numbers.",
        "অক্ষর ও সংখ্যাসহ অন্তত ৮ অক্ষরের পাসওয়ার্ড ব্যবহার করুন।",
      );
    }
    if (confirmPassword !== newPassword) {
      next.confirm = pick(
        "Passwords do not match.",
        "পাসওয়ার্ড দুটি মেলেনি।",
      );
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setLoading(true);

    // Simulated only — never persists or transmits password values.
    window.setTimeout(() => {
      setLoading(false);
      setNewPassword("");
      setConfirmPassword("");
      setUpdated(true);
      toast({
        title: pick("Password updated (Demo)", "পাসওয়ার্ড হালনাগাদ (ডেমো)"),
        description: pick(
          "No real credential was changed in this prototype.",
          "এই প্রোটোটাইপে কোনো প্রকৃত পাসওয়ার্ড পরিবর্তন হয়নি।",
        ),
        variant: "success",
      });
    }, 550);
  };

  if (updated) {
    return (
      <div className="space-y-6 py-2">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-success-border bg-success-bg text-success-fg">
          <CheckCircle size={22} weight="fill" aria-hidden={true} />
        </div>

        <div>
          <Badge variant="success" dot>
            {pick("Updated (Demo)", "হালনাগাদ সম্পন্ন (ডেমো)")}
          </Badge>
          <h1 className="mt-3 font-display text-3xl font-medium text-fg-primary">
            {pick("Password reset complete", "পাসওয়ার্ড রিসেট সম্পন্ন")}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
            {pick(
              "Your simulated password update succeeded. In production, existing sessions would refresh and you could sign in immediately.",
              "আপনার সিমুলেটেড পাসওয়ার্ড পরিবর্তন সম্পন্ন হয়েছে। প্রোডাকশনে এর পরপরই সাইন ইন করা যাবে।",
            )}
          </p>
        </div>

        <LinkButton
          href="/login/customer"
          size="lg"
          className="w-full"
          rightIcon={<ArrowRight size={16} aria-hidden={true} />}
        >
          {pick("Return to Customer Login", "কাস্টমার লগইনে ফিরুন")}
        </LinkButton>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="neutral">
          {pick("Reset Password · Prototype", "পাসওয়ার্ড রিসেট · প্রোটোটাইপ")}
        </Badge>
        <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-fg-primary">
          {pick("Set a new password", "নতুন পাসওয়ার্ড নির্ধারণ করুন")}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
          {pick(
            "Choose a strong password you do not reuse elsewhere. Password managers and paste are supported.",
            "অন্য কোথাও ব্যবহার করা হয়নি এমন একটি শক্তিশালী পাসওয়ার্ড দিন।",
          )}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <PasswordInput
          id="reset-new-password"
          label={pick("New password", "নতুন পাসওয়ার্ড")}
          placeholder={pick("At least 8 characters", "অন্তত ৮ অক্ষরের পাসওয়ার্ড")}
          autoComplete="new-password"
          required
          value={newPassword}
          onChange={(e) => {
            setNewPassword(e.target.value);
            if (errors.password)
              setErrors((p) => ({ ...p, password: undefined }));
          }}
          error={errors.password}
        />

        <ul className="space-y-1.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/50 p-3 text-xs">
          <li
            className={`flex items-center gap-2 ${
              hasMinLen ? "text-success-fg" : "text-fg-muted"
            }`}
          >
            <Check size={13} weight="bold" aria-hidden={true} />
            <span>{pick("At least 8 characters", "কমপক্ষে ৮ অক্ষর")}</span>
          </li>
          <li
            className={`flex items-center gap-2 ${
              hasLetter && hasNumber ? "text-success-fg" : "text-fg-muted"
            }`}
          >
            <Check size={13} weight="bold" aria-hidden={true} />
            <span>
              {pick(
                "Contains both letters and numbers",
                "অক্ষর ও সংখ্যা উভয়ই থাকতে হবে",
              )}
            </span>
          </li>
          <li
            className={`flex items-center gap-2 ${
              passwordsMatch ? "text-success-fg" : "text-fg-muted"
            }`}
          >
            <Check size={13} weight="bold" aria-hidden={true} />
            <span>
              {pick("Confirmation matches", "উভয় পাসওয়ার্ড মিলতে হবে")}
            </span>
          </li>
        </ul>

        <PasswordInput
          id="reset-confirm-password"
          label={pick("Confirm new password", "নতুন পাসওয়ার্ড নিশ্চিত করুন")}
          placeholder={pick(
            "Re-enter your new password",
            "নতুন পাসওয়ার্ড পুনরায় লিখুন",
          )}
          autoComplete="new-password"
          required
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (errors.confirm)
              setErrors((p) => ({ ...p, confirm: undefined }));
          }}
          error={errors.confirm}
        />

        <Button
          type="submit"
          size="lg"
          loading={loading}
          className="mt-2 w-full"
        >
          {loading
            ? pick("Updating (demo)...", "হালনাগাদ হচ্ছে (ডেমো)...")
            : pick("Update password", "পাসওয়ার্ড হালনাগাদ করুন")}
        </Button>
      </form>

      <div className="border-t border-border-subtle pt-5 text-center text-xs text-fg-secondary">
        <Link
          href="/login/customer"
          className="font-medium text-brand-ink hover:underline"
        >
          {pick("Back to Customer Login", "কাস্টমার লগইনে ফিরুন")}
        </Link>
      </div>
    </div>
  );
}
