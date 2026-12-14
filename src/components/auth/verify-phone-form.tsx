"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Info } from "@phosphor-icons/react";
import { BDPhoneInput } from "@/components/auth/bd-phone-input";
import { useLanguage } from "@/components/i18n/language-provider";
import { Badge, Button, useToast } from "@/components/ui";
import { formatBDPhoneDisplay, isValidBDPhone } from "@/lib/phone";

export function VerifyPhoneForm() {
  const router = useRouter();
  const { pick } = useLanguage();
  const { toast } = useToast();

  const [phone, setPhone] = React.useState("");
  const [error, setError] = React.useState<string | undefined>();
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isValidBDPhone(phone)) {
      setError(
        pick(
          "Enter a valid 11-digit Bangladesh mobile number (starts with 013–019).",
          "সঠিক ১১-সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন (০১৩–০১৯ দিয়ে শুরু)।",
        ),
      );
      return;
    }

    setError(undefined);
    setLoading(true);

    window.setTimeout(() => {
      const formatted = formatBDPhoneDisplay(phone);
      toast({
        title: pick("Simulated OTP ready", "সিমুলেটেড ওটিপি প্রস্তুত"),
        description: pick(
          `No real SMS was sent to ${formatted}. Use demo code 123456.`,
          `${formatted}-এ কোনো প্রকৃত এসএমএস পাঠানো হয়নি। ডেমো কোড 123456 ব্যবহার করুন।`,
        ),
        variant: "info",
      });
      router.push(
        `/verify-otp?phone=${encodeURIComponent(phone)}&flow=phone-verify`,
      );
    }, 550);
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="neutral">
          {pick("Phone Verification · Prototype", "ফোন যাচাই · প্রোটোটাইপ")}
        </Badge>
        <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-fg-primary">
          {pick("Verify your mobile number", "আপনার মোবাইল নম্বর যাচাই করুন")}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
          {pick(
            "Enter your Bangladesh mobile number to preview OTP sign-in or booking updates in Sylhet.",
            "সিলেটের বুকিং আপডেট বা ওটিপি সাইন-ইন প্রিভিউ দেখতে আপনার মোবাইল নম্বর দিন।",
          )}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <BDPhoneInput
          id="verify-phone-input"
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
          autoFocus
        />

        <div className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/70 p-3.5 text-xs leading-relaxed text-fg-secondary">
          <Info
            size={16}
            className="mt-0.5 shrink-0 text-brand"
            aria-hidden={true}
          />
          <span>
            {pick(
              "Prototype mode: no SMS is transmitted. On the next screen, enter demo code ",
              "প্রোটোটাইপ মোড: কোনো প্রকৃত এসএমএস পাঠানো হয় না। পরবর্তী স্ক্রিনে ডেমো কোড দিন: ",
            )}
            <strong className="font-mono text-fg-primary">123456</strong>.
          </span>
        </div>

        <Button
          type="submit"
          size="lg"
          loading={loading}
          className="w-full"
          rightIcon={<ArrowRight size={16} aria-hidden={true} />}
        >
          {loading
            ? pick("Preparing demo code...", "ডেমো কোড প্রস্তুত হচ্ছে...")
            : pick("Send verification code", "ভেরিফিকেশন কোড দেখুন")}
        </Button>
      </form>

      <div className="flex items-center justify-between border-t border-border-subtle pt-5 text-xs text-fg-secondary">
        <Link
          href="/login/customer"
          className="font-medium text-brand-ink hover:underline"
        >
          {pick("Back to Customer Login", "কাস্টমার লগইনে ফিরুন")}
        </Link>
        <Link href="/register" className="hover:text-fg-primary hover:underline">
          {pick("Create account", "নতুন অ্যাকাউন্ট")}
        </Link>
      </div>
    </div>
  );
}
