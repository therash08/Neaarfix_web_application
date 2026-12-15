"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  EnvelopeSimple,
  Lifebuoy,
  LockKey,
  MapPin,
  Phone,
  ShieldCheck,
  UserCircle,
} from "@phosphor-icons/react";
import { PasswordInput } from "@/components/auth/password-input";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Badge,
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  LinkButton,
  useToast,
} from "@/components/ui";
import { NEARFIX_SUPPORT_CONTACT } from "@/data/support-contact";

export function AdminLoginForm() {
  const { locale, pick } = useLanguage();
  const { toast } = useToast();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<{
    email?: string;
    password?: string;
  }>({});
  const [loading, setLoading] = React.useState(false);
  const [signedInEmail, setSignedInEmail] = React.useState<string | null>(null);
  const [assistanceOpen, setAssistanceOpen] = React.useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = pick(
        "Enter a valid operations email address.",
        "সঠিক অ্যাডমিন অপারেশনস ইমেইল দিন।",
      );
    }

    if (password.length < 8) {
      nextErrors.password = pick(
        "Enter at least 8 characters to preview the Admin Ops UI.",
        "অ্যাডমিন কনসোল প্রিভিউ দেখতে কমপক্ষে ৮ অক্ষরের পাসওয়ার্ড দিন।",
      );
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    // Simulated frontend UI state only — real authorization & RBAC must live on the backend.
    window.setTimeout(() => {
      setLoading(false);
      const cleanEmail = email.trim();
      setPassword("");
      setSignedInEmail(cleanEmail);
      toast({
        title: pick(
          "Simulated admin UI preview active",
          "সিমুলেটেড অ্যাডমিন UI প্রিভিউ সক্রিয়",
        ),
        description: pick(
          `Previewing Admin Operations UI for ${cleanEmail}. No server authentication occurred.`,
          `${cleanEmail}-এর জন্য অ্যাডমিন কনসোল প্রিভিউ চালু হয়েছে। কোনো সার্ভার অথেন্টিকেশন হয়নি।`,
        ),
        variant: "info",
      });
    }, 550);
  };

  if (signedInEmail) {
    return (
      <div className="space-y-6 py-2">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-role-admin-border bg-role-admin-bg text-role-admin-fg">
          <CheckCircle size={22} weight="fill" aria-hidden={true} />
        </div>
        <div>
          <Badge variant="neutral" dot>
            {pick("Frontend UI Preview Only", "কেবল ফ্রন্টএন্ড UI প্রিভিউ")}
          </Badge>
          <h1 className="mt-3 font-display text-2xl font-medium text-fg-primary sm:text-3xl">
            {pick("Admin preview ready", "অ্যাডমিন প্রিভিউ প্রস্তুত")}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
            {pick(
              "Signed in locally as ",
              "লোকাল প্রিভিউতে প্রবেশ সম্পন্ন: ",
            )}
            <span className="font-mono font-medium text-fg-primary">
              {signedInEmail}
            </span>
            {pick(
              ". Remember: UI separation does not grant security; real admin authorization will be enforced server-side during backend integration.",
              "। মনে রাখবেন: কেবল আলাদা UI রুট নিরাপত্তা নিশ্চিত করে না—ভবিষ্যৎ ব্যাকএন্ড ধাপে প্রকৃত অ্যাডমিন অথোরাইজেশন যুক্ত হবে।",
            )}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
          <LinkButton
            href="/admin/dashboard"
            size="lg"
            className="w-full flex-1"
            rightIcon={<ArrowRight size={16} aria-hidden={true} />}
          >
            {pick("Open Admin Operations", "অ্যাডমিন কনসোল খুলুন")}
          </LinkButton>
          <LinkButton
            href="/"
            variant="outline"
            size="lg"
            className="w-full flex-1"
          >
            {pick("Return to Home", "হোমে ফিরুন")}
          </LinkButton>
        </div>

        <button
          type="button"
          onClick={() => setSignedInEmail(null)}
          className="cursor-pointer text-xs font-medium text-fg-muted hover:text-fg-primary hover:underline"
        >
          {pick("Reset prototype form", "প্রোটোটাইপ ফর্ম রিসেট করুন")}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-role-admin-border bg-role-admin-bg px-2.5 py-0.5 text-xs font-semibold text-role-admin-fg">
          <LockKey size={13} aria-hidden={true} />
          {pick("Admin Operations · Prototype", "অ্যাডমিন অপারেশনস · প্রোটোটাইপ")}
        </span>
        <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-fg-primary">
          {pick("Administrator Sign In", "অ্যাডমিনিস্ট্রেটর সাইন ইন")}
        </h1>
        <p className="mt-1.5 text-sm text-fg-secondary">
          {pick(
            "Restricted operations workspace for Nearfix Sylhet coordination and catalog administration.",
            "Nearfix সিলেটের অপারেশনস সমন্বয় ও ক্যাটালগ পরিচালনার জন্য নির্ধারিত পোর্টাল।",
          )}
        </p>
      </div>

      {/* Transparent Prototype & Future Backend Security Messaging */}
      <div className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-role-admin-border bg-role-admin-bg/60 p-3.5 text-xs leading-relaxed text-fg-secondary">
        <ShieldCheck
          size={17}
          className="mt-0.5 shrink-0 text-role-admin-fg"
          aria-hidden={true}
        />
        <div>
          <p className="font-semibold text-fg-primary">
            {pick(
              "Prototype security notice",
              "নিরাপত্তা ও প্রোটোটাইপ তথ্য",
            )}
          </p>
          <p className="mt-0.5">
            {pick(
              "This screen simulates the admin sign-in experience only. No credentials are verified or stored, and backend role-based access control (RBAC) will enforce real admin authorization in a future phase.",
              "এই স্ক্রিনটি কেবল অ্যাডমিন লগইনের প্রোটোটাইপ অভিজ্ঞতা দেখায়। এখানে কোনো পাসওয়ার্ড যাচাই বা সংরক্ষণ হয় না—প্রকৃত নিরাপত্তা ও রোল-ভিত্তিক অনুমতি ভবিষ্যতে ব্যাকএন্ড থেকে কার্যকর করা হবে।",
            )}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          id="admin-login-email"
          type="email"
          label={pick("Admin email", "অ্যাডমিন ইমেইল")}
          placeholder="admin@example.com"
          autoComplete="username"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
          }}
          error={errors.email}
          leftAdornment={<EnvelopeSimple size={16} aria-hidden={true} />}
          required
        />

        <PasswordInput
          id="admin-login-password"
          label={pick("Password", "পাসওয়ার্ড")}
          placeholder={pick(
            "Enter administrator password",
            "অ্যাডমিন পাসওয়ার্ড দিন",
          )}
          autoComplete="current-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password)
              setErrors((p) => ({ ...p, password: undefined }));
          }}
          error={errors.password}
          required
        />

        <div className="flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={() => setAssistanceOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-brand-ink hover:underline"
          >
            <Lifebuoy size={14} aria-hidden={true} />
            <span>{pick("Login assistance", "লগইন সহায়তা")}</span>
          </button>

          <Link
            href="/forgot-password"
            className="font-medium text-fg-secondary hover:text-fg-primary hover:underline"
          >
            {pick("Password recovery", "পাসওয়ার্ড পুনরুদ্ধার")}
          </Link>
        </div>

        <Button
          type="submit"
          size="lg"
          loading={loading}
          className="mt-2 w-full"
        >
          {loading
            ? pick("Checking preview...", "প্রিভিউ যাচাই হচ্ছে...")
            : pick("Sign in to Admin Console", "অ্যাডমিন কনসোলে প্রবেশ করুন")}
        </Button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-4 text-xs text-fg-muted">
        <Link href="/login/customer" className="hover:text-fg-primary hover:underline">
          {pick("Customer Login", "কাস্টমার লগইন")}
        </Link>
        <Link href="/login/provider" className="hover:text-fg-primary hover:underline">
          {pick("Provider Login", "প্রোভাইডার লগইন")}
        </Link>
      </div>

      {/* Admin Login Assistance Dialog */}
      <Dialog open={assistanceOpen} onOpenChange={setAssistanceOpen}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {pick("Admin Login Assistance", "অ্যাডমিন লগইন সহায়তা")}
            </DialogTitle>
            <DialogDescription>
              {pick(
                "Guidance for Sylhet operations administrators.",
                "সিলেট অপারেশনস অ্যাডমিনদের জন্য সহায়তা নির্দেশিকা।",
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="space-y-3 text-xs leading-relaxed text-fg-secondary sm:text-sm">
            <p>
              {pick(
                "In this frontend prototype, enter any valid email format and an 8+ character password to inspect the Admin Operations UI.",
                "এই ফ্রন্টএন্ড প্রোটোটাইপে অ্যাডমিন কনসোল প্রিভিউ দেখতে যেকোনো বৈধ ইমেইল ও ৮+ অক্ষরের পাসওয়ার্ড ব্যবহার করা যাবে।",
              )}
            </p>
            <p>
              {pick(
                "Once backend authentication is integrated, staff accounts will require organization email verification, server-issued role tokens, and two-factor approval.",
                "ব্যাকএন্ড যুক্ত হওয়ার পর প্রতিষ্ঠানের নির্ধারিত ইমেইল, সার্ভার-ভিত্তিক অনুমতি এবং দ্বি-স্তর যাচাইকরণ বাধ্যতামূলক হবে।",
              )}
            </p>
            <div className="space-y-2 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/70 p-3.5 text-xs">
              <div className="flex items-center gap-2 text-fg-primary">
                <UserCircle size={14} className="shrink-0 text-brand-ink" aria-hidden={true} />
                <span className="font-medium">
                  {locale === "bn"
                    ? NEARFIX_SUPPORT_CONTACT.contactPersonBn
                    : NEARFIX_SUPPORT_CONTACT.contactPerson}
                </span>
              </div>
              <div className="flex items-center gap-2 text-fg-primary">
                <Phone size={14} className="shrink-0 text-brand-ink" aria-hidden={true} />
                <a
                  href={NEARFIX_SUPPORT_CONTACT.phoneHref}
                  className="font-mono font-medium hover:text-brand-ink hover:underline"
                >
                  {NEARFIX_SUPPORT_CONTACT.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-fg-primary">
                <EnvelopeSimple size={14} className="shrink-0 text-brand-ink" aria-hidden={true} />
                <a
                  href={NEARFIX_SUPPORT_CONTACT.emailHref}
                  className="break-all font-medium hover:text-brand-ink hover:underline"
                >
                  {NEARFIX_SUPPORT_CONTACT.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-fg-muted">
                <MapPin size={14} className="shrink-0 text-brand-ink" aria-hidden={true} />
                <span>
                  {locale === "bn"
                    ? NEARFIX_SUPPORT_CONTACT.locationBn
                    : NEARFIX_SUPPORT_CONTACT.location}
                </span>
              </div>
            </div>
          </DialogBody>
          <DialogFooter>
            <LinkButton href="/contact" variant="ghost" size="sm">
              {pick("Contact page", "যোগাযোগ পেজ")}
            </LinkButton>
            <LinkButton href="/forgot-password" variant="outline" size="sm">
              {pick("Recovery screen", "রিসেট পেজ")}
            </LinkButton>
            <DialogClose asChild>
              <Button size="sm">{pick("Close", "বন্ধ করুন")}</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
