"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle, EnvelopeSimple } from "@phosphor-icons/react";
import { BDPhoneInput } from "@/components/auth/bd-phone-input";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Badge,
  Button,
  Input,
  LinkButton,
  Tabs,
  TabsList,
  TabsTrigger,
  useToast,
} from "@/components/ui";
import { formatBDPhoneDisplay, isValidBDPhone } from "@/lib/phone";

type RecoveryMethod = "phone" | "email";

export function ForgotPasswordForm() {
  const { pick } = useLanguage();
  const { toast } = useToast();
  const [method, setMethod] = React.useState<RecoveryMethod>("phone");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string | undefined>();
  const [loading, setLoading] = React.useState(false);
  const [submittedTarget, setSubmittedTarget] = React.useState<string | null>(
    null,
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (method === "phone") {
      if (!isValidBDPhone(phone)) {
        setError(
          pick(
            "Enter a valid 11-digit Bangladesh mobile number.",
            "সঠিক ১১-সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন।",
          ),
        );
        return;
      }
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        pick(
          "Enter a valid email address.",
          "সঠিক ইমেইল ঠিকানা লিখুন।",
        ),
      );
      return;
    }

    setError(undefined);
    setLoading(true);

    window.setTimeout(() => {
      setLoading(false);
      const target =
        method === "phone" ? formatBDPhoneDisplay(phone) : email.trim();
      setSubmittedTarget(target);
      toast({
        title: pick("Simulated recovery ready", "সিমুলেটেড পুনরুদ্ধার প্রস্তুত"),
        description: pick(
          `No real SMS or email was sent to ${target}.`,
          `${target}-এ কোনো প্রকৃত এসএমএস বা ইমেইল পাঠানো হয়নি।`,
        ),
        variant: "info",
      });
    }, 550);
  };

  if (submittedTarget) {
    return (
      <div className="space-y-6 py-2">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-success-border bg-success-bg text-success-fg">
          <CheckCircle size={22} weight="fill" aria-hidden={true} />
        </div>

        <div>
          <Badge variant="neutral">
            {pick("Simulated Recovery", "সিমুলেটেড পুনরুদ্ধার")}
          </Badge>
          <h1 className="mt-3 font-display text-3xl font-medium text-fg-primary">
            {pick(
              "Recovery instructions ready",
              "পাসওয়ার্ড পুনরুদ্ধার নির্দেশনা প্রস্তুত",
            )}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
            {pick(
              `In production, we would send a ${method === "phone" ? "6-digit SMS code" : "time-limited reset link"} to `,
              `প্রোডাকশনে আপনার ${method === "phone" ? "নম্বরে ৬-সংখ্যার ওটিপি" : "ইমেইলে রিসেট লিংক"} পাঠানো হতো: `,
            )}
            <span className="font-mono font-medium text-fg-primary">
              {submittedTarget}
            </span>
            {pick(
              ". Continue below to test the next prototype screen.",
              "। পরবর্তী প্রোটোটাইপ স্ক্রিন দেখতে নিচে ক্লিক করুন।",
            )}
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          {method === "phone" ? (
            <LinkButton
              href={`/verify-otp?phone=${encodeURIComponent(phone)}&flow=reset`}
              size="lg"
              className="w-full"
              rightIcon={<ArrowRight size={16} aria-hidden={true} />}
            >
              {pick("Continue to OTP verification", "ওটিপি যাচাইয়ে এগিয়ে যান")}
            </LinkButton>
          ) : (
            <LinkButton
              href="/reset-password?verified=demo-email"
              size="lg"
              className="w-full"
              rightIcon={<ArrowRight size={16} aria-hidden={true} />}
            >
              {pick("Preview reset password screen", "নতুন পাসওয়ার্ড স্ক্রিন দেখুন")}
            </LinkButton>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSubmittedTarget(null)}
          >
            {pick("Use a different contact", "অন্য নম্বর বা ইমেইল ব্যবহার করুন")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="neutral">
          {pick("Password Recovery · Prototype", "পাসওয়ার্ড পুনরুদ্ধার · প্রোটোটাইপ")}
        </Badge>
        <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-fg-primary">
          {pick("Forgot your password?", "পাসওয়ার্ড ভুলে গেছেন?")}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
          {pick(
            "Choose how you want to preview account verification and password reset.",
            "অ্যাকাউন্ট যাচাই ও পাসওয়ার্ড রিসেট প্রিভিউয়ের মাধ্যম বেছে নিন।",
          )}
        </p>
      </div>

      <Tabs
        value={method}
        onValueChange={(value) => {
          setMethod(value as RecoveryMethod);
          setError(undefined);
        }}
      >
        <TabsList variant="segmented" className="w-full">
          <TabsTrigger value="phone" variant="segmented" className="flex-1">
            {pick("Mobile OTP (+880)", "মোবাইল ওটিপি (+৮৮০)")}
          </TabsTrigger>
          <TabsTrigger value="email" variant="segmented" className="flex-1">
            {pick("Email link", "ইমেইল লিংক")}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {method === "phone" ? (
          <BDPhoneInput
            id="forgot-phone"
            label={pick("Bangladesh mobile number", "বাংলাদেশি মোবাইল নম্বর")}
            hint={pick(
              "Enter an 11-digit BD number (013–019), e.g. 01711-234567.",
              "১১-সংখ্যার নম্বর দিন, যেমন 01711-234567।",
            )}
            value={phone}
            onChange={(val) => {
              setPhone(val);
              if (error) setError(undefined);
            }}
            error={error}
            required
          />
        ) : (
          <Input
            id="forgot-email"
            type="email"
            label={pick("Account email address", "অ্যাকাউন্ট ইমেইল ঠিকানা")}
            placeholder="name@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(undefined);
            }}
            error={error}
            leftAdornment={<EnvelopeSimple size={16} aria-hidden={true} />}
            required
          />
        )}

        <Button type="submit" size="lg" loading={loading} className="w-full">
          {loading
            ? pick("Preparing recovery...", "পুনরুদ্ধার প্রস্তুত হচ্ছে...")
            : method === "phone"
              ? pick("Send verification code", "ভেরিফিকেশন কোড পাঠান")
              : pick("Send reset link", "রিসেট লিংক পাঠান")}
        </Button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-5 text-xs text-fg-secondary">
        <Link
          href="/login/customer"
          className="font-medium text-brand-ink hover:underline"
        >
          {pick("Customer Login", "কাস্টমার লগইন")}
        </Link>
        <Link
          href="/login/provider"
          className="font-medium text-fg-secondary hover:text-fg-primary hover:underline"
        >
          {pick("Provider Login", "প্রোভাইডার লগইন")}
        </Link>
      </div>
    </div>
  );
}
