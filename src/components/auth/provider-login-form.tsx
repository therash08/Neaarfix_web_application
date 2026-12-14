"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  EnvelopeSimple,
  Lifebuoy,
  MapPin,
  Phone,
  UserCircle,
  Wrench,
} from "@phosphor-icons/react";
import { BDPhoneInput } from "@/components/auth/bd-phone-input";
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
  Tabs,
  TabsList,
  TabsTrigger,
  useToast,
} from "@/components/ui";
import { NEARFIX_SUPPORT_CONTACT } from "@/data/support-contact";
import { formatBDPhoneDisplay, isValidBDPhone } from "@/lib/phone";

type ProviderLoginMethod = "phone" | "email";

export function ProviderLoginForm() {
  const { locale, pick } = useLanguage();
  const { toast } = useToast();
  const [method, setMethod] = React.useState<ProviderLoginMethod>("phone");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<{
    identifier?: string;
    password?: string;
  }>({});
  const [loading, setLoading] = React.useState(false);
  const [signedInLabel, setSignedInLabel] = React.useState<string | null>(null);
  const [supportOpen, setSupportOpen] = React.useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: { identifier?: string; password?: string } = {};

    if (method === "phone") {
      if (!isValidBDPhone(phone)) {
        nextErrors.identifier = pick(
          "Enter a valid 11-digit Bangladesh mobile number (e.g., 01711-234567).",
          "সঠিক ১১-সংখ্যার মোবাইল নম্বর দিন (যেমন: 01711-234567)।",
        );
      }
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.identifier = pick(
        "Enter a valid provider email address.",
        "সঠিক প্রোভাইডার ইমেইল ঠিকানা লিখুন।",
      );
    }

    if (password.length < 6) {
      nextErrors.password = pick(
        "Enter at least 6 characters to preview simulated provider sign-in.",
        "প্রোভাইডার প্রিভিউ দেখতে কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন।",
      );
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    // Simulated frontend preview only — never stores or transmits credentials.
    window.setTimeout(() => {
      setLoading(false);
      const identity =
        method === "phone" ? formatBDPhoneDisplay(phone) : email.trim();
      setPassword("");
      setSignedInLabel(identity);
      toast({
        title: pick(
          "Simulated provider sign-in complete",
          "সিমুলেটেড প্রোভাইডার সাইন-ইন সম্পন্ন",
        ),
        description: pick(
          `Previewing field portal access for ${identity} (no live session created).`,
          `${identity}-এর জন্য ফিল্ড পোর্টাল প্রিভিউ চালু হয়েছে (প্রকৃত সেশন তৈরি হয়নি)।`,
        ),
        variant: "success",
      });
    }, 550);
  };

  if (signedInLabel) {
    return (
      <div className="space-y-6 py-2">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-role-provider-border bg-role-provider-bg text-role-provider-fg">
          <CheckCircle size={22} weight="fill" aria-hidden={true} />
        </div>
        <div>
          <Badge variant="neutral" dot>
            {pick(
              "Simulated provider sign-in active",
              "সিমুলেটেড প্রোভাইডার সাইন-ইন সক্রিয়",
            )}
          </Badge>
          <h1 className="mt-3 font-display text-3xl font-medium text-fg-primary">
            {pick("Field workspace ready", "ফিল্ড ওয়ার্কস্পেস প্রস্তুত")}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
            {pick(
              "Prototype preview active for provider ",
              "প্রোভাইডার প্রিভিউ সক্রিয় হয়েছে: ",
            )}
            <span className="font-mono font-medium text-fg-primary">
              {signedInLabel}
            </span>
            {pick(
              ". No credentials were stored and backend verification is not connected yet.",
              "। কোনো পাসওয়ার্ড সংরক্ষিত হয়নি এবং এটি এখনো ব্যাকএন্ড অথেন্টিকেশন নয়।",
            )}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
          <LinkButton
            href="/provider/dashboard"
            size="lg"
            className="w-full flex-1"
            rightIcon={<ArrowRight size={16} aria-hidden={true} />}
          >
            {pick("Open Provider Portal", "প্রোভাইডার পোর্টাল খুলুন")}
          </LinkButton>
          <LinkButton
            href="/provider/active"
            variant="outline"
            size="lg"
            className="w-full flex-1"
          >
            {pick("View Active Jobs", "চলমান কাজ দেখুন")}
          </LinkButton>
        </div>

        <button
          type="button"
          onClick={() => setSignedInLabel(null)}
          className="cursor-pointer text-xs font-medium text-fg-muted hover:text-fg-primary hover:underline"
        >
          {pick(
            "Sign in with another provider account",
            "অন্য প্রোভাইডার অ্যাকাউন্ট দিয়ে চেষ্টা করুন",
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-role-provider-border bg-role-provider-bg px-2.5 py-0.5 text-xs font-semibold text-role-provider-fg">
          <Wrench size={13} aria-hidden={true} />
          {pick("Provider Login · Prototype", "প্রোভাইডার লগইন · প্রোটোটাইপ")}
        </span>
        <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-fg-primary">
          {pick("Service Provider Sign In", "সার্ভিস প্রোভাইডার সাইন ইন")}
        </h1>
        <p className="mt-1.5 text-sm text-fg-secondary">
          {pick(
            "Access assigned Sylhet service jobs, schedules, and field progress updates.",
            "সিলেটের নির্ধারিত সার্ভিস জব, সময়সূচি এবং কাজের অগ্রগতি পরিচালনা করুন।",
          )}
        </p>
      </div>

      <Tabs
        value={method}
        onValueChange={(value) => {
          setMethod(value as ProviderLoginMethod);
          setErrors({});
        }}
      >
        <TabsList variant="segmented" className="w-full">
          <TabsTrigger value="phone" variant="segmented" className="flex-1">
            {pick("Provider Phone (+880)", "প্রোভাইডার ফোন (+৮৮০)")}
          </TabsTrigger>
          <TabsTrigger value="email" variant="segmented" className="flex-1">
            {pick("Provider Email", "প্রোভাইডার ইমেইল")}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {method === "phone" ? (
          <BDPhoneInput
            id="provider-login-phone"
            label={pick("Provider mobile number", "প্রোভাইডার মোবাইল নম্বর")}
            hint={pick(
              "Registered Bangladesh mobile number (e.g. 01711-234567).",
              "নিবন্ধিত বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01711-234567)।",
            )}
            value={phone}
            onChange={(val) => {
              setPhone(val);
              if (errors.identifier)
                setErrors((e) => ({ ...e, identifier: undefined }));
            }}
            error={errors.identifier}
            required
          />
        ) : (
          <Input
            id="provider-login-email"
            type="email"
            label={pick("Provider email", "প্রোভাইডার ইমেইল")}
            placeholder="technician@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.identifier)
                setErrors((e) => ({ ...e, identifier: undefined }));
            }}
            error={errors.identifier}
            leftAdornment={<EnvelopeSimple size={16} aria-hidden={true} />}
            required
          />
        )}

        <div className="space-y-1.5">
          <PasswordInput
            id="provider-login-password"
            label={pick("Password", "পাসওয়ার্ড")}
            placeholder={pick("Enter your password", "আপনার পাসওয়ার্ড দিন")}
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password)
                setErrors((e) => ({ ...e, password: undefined }));
            }}
            error={errors.password}
            required
          />
          <div className="flex items-center justify-between pt-0.5 text-xs">
            <button
              type="button"
              onClick={() => setSupportOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1 font-medium text-fg-secondary hover:text-fg-primary hover:underline"
            >
              <Lifebuoy size={13} aria-hidden={true} />
              <span>{pick("Provider support", "প্রোভাইডার সহায়তা")}</span>
            </button>
            <Link
              href="/forgot-password"
              className="font-medium text-brand-ink hover:underline"
            >
              {pick("Forgot password?", "পাসওয়ার্ড ভুলে গেছেন?")}
            </Link>
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          loading={loading}
          className="mt-2 w-full"
        >
          {loading
            ? pick("Signing in (demo)...", "সাইন ইন হচ্ছে (ডেমো)...")
            : pick("Sign in to Provider Portal", "প্রোভাইডার পোর্টালে প্রবেশ করুন")}
        </Button>
      </form>

      <div className="space-y-3 border-t border-border-subtle pt-5 text-center text-xs text-fg-secondary">
        <p>
          {pick(
            "Want to join Nearfix in Sylhet as a skilled technician?",
            "দক্ষ টেকনিশিয়ান হিসেবে সিলেটে Nearfix-এ যুক্ত হতে চান?",
          )}{" "}
          <Link
            href="/technician/apply"
            className="font-medium text-role-provider-fg hover:underline"
          >
            {pick("Apply as a Provider", "প্রোভাইডার হিসেবে আবেদন করুন")}
          </Link>
        </p>
        <p className="text-fg-muted">
          {pick("Booking a service for your home?", "বাসার জন্য সার্ভিস বুক করবেন?")}{" "}
          <Link
            href="/login/customer"
            className="font-medium text-fg-secondary hover:text-fg-primary hover:underline"
          >
            {pick("Customer Login", "কাস্টমার লগইন")}
          </Link>
        </p>
      </div>

      {/* Provider Support Dialog */}
      <Dialog open={supportOpen} onOpenChange={setSupportOpen}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {pick(
                "Sylhet Provider Support Desk",
                "সিলেট প্রোভাইডার সাপোর্ট ডেস্ক",
              )}
            </DialogTitle>
            <DialogDescription>
              {pick(
                "Coordination help for active and applicant service providers.",
                "সক্রিয় এবং আবেদনকারী টেকনিশিয়ানদের জন্য সমন্বয় সহায়তা।",
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="space-y-3 text-sm text-fg-secondary">
            <p>
              {pick(
                "Need help updating your registered phone number, reviewing an onboarding application, or resolving a field schedule conflict?",
                "নিবন্ধিত মোবাইল নম্বর পরিবর্তন, আবেদন যাচাই বা কাজের সময়সূচি নিয়ে সহায়তার জন্য যোগাযোগ করুন।",
              )}
            </p>
            <div className="space-y-2.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/70 p-3.5 text-xs">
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
            <LinkButton href="/support#provider-assistance" variant="ghost" size="sm">
              {pick("Provider help", "প্রোভাইডার সহায়তা")}
            </LinkButton>
            <LinkButton href="/technician/apply" variant="outline" size="sm">
              {pick("New Provider Application", "নতুন প্রোভাইডার আবেদন")}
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
