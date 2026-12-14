"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle, Info } from "@phosphor-icons/react";
import { OtpInput } from "@/components/auth/otp-input";
import { useLanguage } from "@/components/i18n/language-provider";
import { Badge, Button, LinkButton, useToast } from "@/components/ui";
import { maskBDPhone } from "@/lib/phone";

const DEMO_OTP_CODE = "123456";

export function VerifyOtpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { pick } = useLanguage();
  const { toast } = useToast();

  const rawPhone = searchParams.get("phone") ?? "1711-234567";
  const flow = searchParams.get("flow") ?? "phone-verify";
  const maskedPhone = maskBDPhone(rawPhone);

  const [code, setCode] = React.useState("");
  const [error, setError] = React.useState<string | undefined>();
  const [loading, setLoading] = React.useState(false);
  const [verified, setVerified] = React.useState(false);
  const [resendSeconds, setResendSeconds] = React.useState(30);

  React.useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setResendSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendSeconds]);

  const handleVerify = (event: React.FormEvent) => {
    event.preventDefault();
    if (code.length < 6) {
      setError(
        pick(
          "Enter all 6 digits of the verification code.",
          "ভেরিফিকেশন কোডের সবগুলো ৬টি সংখ্যা লিখুন।",
        ),
      );
      return;
    }

    if (code !== DEMO_OTP_CODE) {
      setError(
        pick(
          `Invalid demo code. Enter ${DEMO_OTP_CODE} to test successful verification.`,
          `ভুল ডেমো কোড। সফল যাচাই দেখতে ${DEMO_OTP_CODE} লিখুন।`,
        ),
      );
      return;
    }

    setError(undefined);
    setLoading(true);

    window.setTimeout(() => {
      setLoading(false);
      if (flow === "reset") {
        toast({
          title: pick("Demo code verified", "ডেমো কোড যাচাই সম্পন্ন"),
          description: pick(
            "Proceed to set a new demo password.",
            "নতুন ডেমো পাসওয়ার্ড সেট করতে এগিয়ে যান।",
          ),
          variant: "success",
        });
        router.push("/reset-password?verified=demo");
        return;
      }

      setVerified(true);
      toast({
        title: pick(
          "Mobile number verified (Demo)",
          "মোবাইল নম্বর যাচাই সম্পন্ন (ডেমো)",
        ),
        description: pick(
          `Simulated verification completed for ${maskedPhone}.`,
          `${maskedPhone}-এর জন্য সিমুলেটেড যাচাই সম্পন্ন হয়েছে।`,
        ),
        variant: "success",
      });
    }, 550);
  };

  const handleResend = () => {
    setResendSeconds(30);
    setError(undefined);
    toast({
      title: pick("Simulated code refreshed", "সিমুলেটেড কোড পুনরায় প্রস্তুত"),
      description: pick(
        `Prototype demo code remains ${DEMO_OTP_CODE} (no real SMS sent).`,
        `ডেমো কোড ${DEMO_OTP_CODE} অপরিবর্তিত আছে (কোনো প্রকৃত এসএমএস পাঠানো হয়নি)।`,
      ),
      variant: "info",
    });
  };

  if (verified) {
    return (
      <div className="space-y-6 py-2">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-success-border bg-success-bg text-success-fg">
          <CheckCircle size={22} weight="fill" aria-hidden={true} />
        </div>

        <div>
          <Badge variant="success" dot>
            {pick("Verification complete (Demo)", "যাচাই সম্পন্ন (ডেমো)")}
          </Badge>
          <h1 className="mt-3 font-display text-3xl font-medium text-fg-primary">
            {pick("Number verified", "নম্বর যাচাই সম্পন্ন")}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
            <span className="font-mono font-medium text-fg-primary">
              {maskedPhone}
            </span>{" "}
            {pick(
              "passed simulated OTP verification. No real account session was persisted.",
              "সিমুলেটেড ওটিপি যাচাই সম্পন্ন করেছে। কোনো প্রকৃত সেশন সংরক্ষণ করা হয়নি।",
            )}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <LinkButton
            href="/customer/dashboard"
            size="lg"
            className="w-full flex-1"
            rightIcon={<ArrowRight size={16} aria-hidden={true} />}
          >
            {pick("Open Customer Portal", "কাস্টমার পোর্টালে যান")}
          </LinkButton>
          <LinkButton
            href="/services"
            variant="outline"
            size="lg"
            className="w-full flex-1"
          >
            {pick("Explore Sylhet Services", "সিলেটের সার্ভিস দেখুন")}
          </LinkButton>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="neutral">
          {pick("OTP Verification · Prototype", "ওটিপি যাচাই · প্রোটোটাইপ")}
        </Badge>
        <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-fg-primary">
          {pick("Enter verification code", "ভেরিফিকেশন কোড লিখুন")}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
          {pick(
            "Simulated 6-digit code prepared for ",
            "সিমুলেটেড ৬-সংখ্যার কোড প্রস্তুত করা হয়েছে: ",
          )}
          <span className="font-mono font-medium text-fg-primary">
            {maskedPhone}
          </span>
          {pick(
            ". You can type or paste all 6 digits at once.",
            "। আপনি একসাথে ৬টি সংখ্যা টাইপ বা পেস্ট করতে পারবেন।",
          )}
        </p>
      </div>

      <form onSubmit={handleVerify} noValidate className="space-y-5">
        <OtpInput
          label={pick(
            "6-digit verification code",
            "৬-সংখ্যার ভেরিফিকেশন কোড",
          )}
          value={code}
          onChange={(next) => {
            setCode(next);
            if (error) setError(undefined);
          }}
          error={error}
          disabled={loading}
        />

        <div className="flex items-start justify-between gap-3 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/70 p-3.5 text-xs leading-relaxed text-fg-secondary">
          <div className="flex items-start gap-2">
            <Info
              size={15}
              className="mt-0.5 shrink-0 text-brand"
              aria-hidden={true}
            />
            <span>
              {pick("Demo OTP code:", "ডেমো ওটিপি কোড:")}{" "}
              <strong className="font-mono text-fg-primary">
                {DEMO_OTP_CODE}
              </strong>{" "}
              {pick("(no SMS sent).", "(কোনো এসএমএস পাঠানো হয় না)।")}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setCode(DEMO_OTP_CODE);
              setError(undefined);
            }}
            className="shrink-0 cursor-pointer font-medium text-brand-ink hover:underline"
          >
            {pick("Fill demo", "ডেমো বসান")}
          </button>
        </div>

        <Button
          type="submit"
          size="lg"
          loading={loading}
          className="w-full"
        >
          {loading
            ? pick("Verifying code...", "যাচাই হচ্ছে...")
            : pick("Verify code", "কোড যাচাই করুন")}
        </Button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-5 text-xs text-fg-secondary">
        {resendSeconds > 0 ? (
          <span className="text-fg-muted">
            {pick("Resend available in ", "পুনরায় পাঠানোর সময় বাকি ")}{" "}
            <span className="font-mono font-medium text-fg-primary">
              {resendSeconds}s
            </span>
          </span>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            className="cursor-pointer font-medium text-brand-ink hover:underline"
          >
            {pick("Resend simulated code", "সিমুলেটেড কোড পুনরায় পাঠান")}
          </button>
        )}

        <Link
          href="/verify-phone"
          className="hover:text-fg-primary hover:underline"
        >
          {pick("Change phone number", "নম্বর পরিবর্তন করুন")}
        </Link>
      </div>
    </div>
  );
}
