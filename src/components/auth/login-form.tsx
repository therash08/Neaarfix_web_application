"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Compass,
  EnvelopeSimple,
} from "@phosphor-icons/react";
import { BDPhoneInput } from "@/components/auth/bd-phone-input";
import { PasswordInput } from "@/components/auth/password-input";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Badge,
  Button,
  Checkbox,
  Input,
  LinkButton,
  Tabs,
  TabsList,
  TabsTrigger,
  useToast,
} from "@/components/ui";
import { formatBDPhoneDisplay, isValidBDPhone } from "@/lib/phone";

type LoginMethod = "phone" | "email";

export function LoginForm() {
  const { pick } = useLanguage();
  const { toast } = useToast();
  const [method, setMethod] = React.useState<LoginMethod>("phone");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [rememberMe, setRememberMe] = React.useState(false);
  const [errors, setErrors] = React.useState<{
    identifier?: string;
    password?: string;
  }>({});
  const [loading, setLoading] = React.useState(false);
  const [signedInLabel, setSignedInLabel] = React.useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: { identifier?: string; password?: string } = {};

    if (method === "phone") {
      if (!isValidBDPhone(phone)) {
        nextErrors.identifier = pick(
          "Enter a valid 11-digit Bangladesh mobile number (e.g., 01711-234567).",
          "সঠিক ১১-সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01711-234567)।",
        );
      }
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.identifier = pick(
        "Enter a valid email address.",
        "সঠিক ইমেইল ঠিকানা লিখুন।",
      );
    }

    if (password.length < 6) {
      nextErrors.password = pick(
        "Enter at least 6 characters to preview simulated sign-in.",
        "সিমুলেটেড সাইন-ইন প্রিভিউ দেখতে কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন।",
      );
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    // Simulated frontend preview only — password is never stored or transmitted.
    window.setTimeout(() => {
      setLoading(false);
      const identity =
        method === "phone" ? formatBDPhoneDisplay(phone) : email.trim();
      setPassword("");
      setSignedInLabel(identity);
      toast({
        title: pick(
          "Simulated customer sign-in complete",
          "সিমুলেটেড কাস্টমার সাইন-ইন সম্পন্ন",
        ),
        description: pick(
          `Previewing customer state for ${identity}${rememberMe ? " (Remember preference UI only)" : ""}. No real session created.`,
          `${identity}-এর জন্য কাস্টমার প্রিভিউ চালু হয়েছে। কোনো প্রকৃত সেশন তৈরি হয়নি।`,
        ),
        variant: "success",
      });
    }, 550);
  };

  if (signedInLabel) {
    return (
      <div className="space-y-6 py-2">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-success-border bg-success-bg text-success-fg">
          <CheckCircle size={22} weight="fill" aria-hidden={true} />
        </div>
        <div>
          <Badge variant="success" dot>
            {pick(
              "Simulated customer sign-in active",
              "সিমুলেটেড কাস্টমার সাইন-ইন সক্রিয়",
            )}
          </Badge>
          <h1 className="mt-3 font-display text-3xl font-medium text-fg-primary">
            {pick("Welcome back", "স্বাগতম")}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
            {pick(
              "Frontend prototype preview signed in for ",
              "প্রোটোটাইপ প্রিভিউ সাইন-ইন সম্পন্ন হয়েছে: ",
            )}
            <span className="font-mono font-medium text-fg-primary">
              {signedInLabel}
            </span>
            {pick(
              ". No password was saved and no backend session exists.",
              "। কোনো পাসওয়ার্ড সংরক্ষিত হয়নি এবং এটি প্রকৃত অথেন্টিকেশন নয়।",
            )}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
          <LinkButton
            href="/customer/dashboard"
            size="lg"
            className="w-full flex-1"
            rightIcon={<ArrowRight size={16} aria-hidden={true} />}
          >
            {pick("Open Customer Portal", "কাস্টমার পোর্টাল খুলুন")}
          </LinkButton>
          <LinkButton
            href="/services"
            variant="outline"
            size="lg"
            className="w-full flex-1"
          >
            {pick("Browse Sylhet Services", "সিলেটের সার্ভিস দেখুন")}
          </LinkButton>
        </div>

        <button
          type="button"
          onClick={() => setSignedInLabel(null)}
          className="cursor-pointer text-xs font-medium text-fg-muted hover:text-fg-primary hover:underline"
        >
          {pick(
            "Sign in with a different demo account",
            "অন্য ডেমো অ্যাকাউন্ট দিয়ে চেষ্টা করুন",
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-role-customer-border bg-role-customer-bg px-2.5 py-0.5 text-xs font-semibold text-role-customer-fg">
          {pick("Customer Login · Prototype", "কাস্টমার লগইন · প্রোটোটাইপ")}
        </span>
        <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-fg-primary">
          {pick("Sign in to Nearfix", "Nearfix-এ সাইন ইন করুন")}
        </h1>
        <p className="mt-1.5 text-sm text-fg-secondary">
          {pick(
            "Track Sylhet home service bookings, saved addresses, and visit updates.",
            "সিলেটের হোম সার্ভিস বুকিং, সংরক্ষিত ঠিকানা ও ভিজিট আপডেট পরিচালনা করুন।",
          )}
        </p>
      </div>

      <Tabs
        value={method}
        onValueChange={(value) => {
          setMethod(value as LoginMethod);
          setErrors({});
        }}
      >
        <TabsList variant="segmented" className="w-full">
          <TabsTrigger value="phone" variant="segmented" className="flex-1">
            {pick("Mobile (+880)", "মোবাইল (+৮৮০)")}
          </TabsTrigger>
          <TabsTrigger value="email" variant="segmented" className="flex-1">
            {pick("Email", "ইমেইল")}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {method === "phone" ? (
          <BDPhoneInput
            id="customer-login-phone"
            label={pick("Phone number", "মোবাইল নম্বর")}
            hint={pick(
              "Enter an 11-digit BD number (013–019), e.g. 01711-234567.",
              "১১-সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন, যেমন 01711-234567।",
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
            id="customer-login-email"
            type="email"
            label={pick("Email address", "ইমেইল ঠিকানা")}
            placeholder="name@example.com"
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

        <div className="space-y-2">
          <PasswordInput
            id="customer-login-password"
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

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs">
            <Link
              href="/verify-phone"
              className="font-medium text-brand-ink hover:underline"
            >
              {pick("Sign in with phone OTP", "ফোন ওটিপি দিয়ে প্রবেশ করুন")}
            </Link>
            <Link
              href="/forgot-password"
              className="font-medium text-fg-secondary hover:text-fg-primary hover:underline"
            >
              {pick("Forgot password?", "পাসওয়ার্ড ভুলে গেছেন?")}
            </Link>
          </div>
        </div>

        <Checkbox
          id="customer-remember-me"
          label={pick("Remember me on this device", "এই ডিভাইসে মনে রাখুন")}
          description={pick(
            "UI preview option only — no session cookie is issued yet.",
            "কেবল UI প্রিভিউ অপশন — এখনো কোনো সেশন কুকি সংরক্ষণ হয় না।",
          )}
          checked={rememberMe}
          onCheckedChange={(checked) => setRememberMe(checked === true)}
        />

        <Button
          type="submit"
          size="lg"
          loading={loading}
          className="mt-2 w-full"
        >
          {loading
            ? pick("Signing in (demo)...", "সাইন ইন হচ্ছে (ডেমো)...")
            : pick("Sign in", "সাইন ইন করুন")}
        </Button>
      </form>

      <div className="space-y-3 border-t border-border-subtle pt-5 text-center text-xs text-fg-secondary">
        <p>
          {pick("New to Nearfix?", "Nearfix-এ নতুন?")}{" "}
          <Link
            href="/register"
            className="font-medium text-brand-ink hover:underline"
          >
            {pick("Create account", "নতুন অ্যাকাউন্ট তৈরি করুন")}
          </Link>
        </p>

        <div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 font-medium text-fg-primary hover:text-brand-ink hover:underline"
          >
            <Compass size={14} aria-hidden={true} />
            <span>
              {pick(
                "Continue browsing as guest",
                "অ্যাকাউন্ট ছাড়াই সার্ভিস দেখুন",
              )}
            </span>
          </Link>
        </div>

        <p className="pt-1 text-fg-muted">
          {pick("Are you a service technician?", "আপনি কি সার্ভিস টেকনিশিয়ান?")}{" "}
          <Link
            href="/login/provider"
            className="font-medium text-fg-secondary hover:text-fg-primary hover:underline"
          >
            {pick("Go to Provider Login", "প্রোভাইডার লগইনে যান")}
          </Link>
        </p>
      </div>
    </div>
  );
}
