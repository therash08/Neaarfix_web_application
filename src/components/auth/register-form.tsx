"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, EnvelopeSimple, User } from "@phosphor-icons/react";
import { BDPhoneInput } from "@/components/auth/bd-phone-input";
import { PasswordInput } from "@/components/auth/password-input";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Button,
  Checkbox,
  Input,
  Select,
  useToast,
} from "@/components/ui";
import {
  DEFAULT_AREA_ID,
  DEFAULT_CITY_ID,
  getAreasByCity,
} from "@/data/mock-areas";
import { formatBDPhoneDisplay, isValidBDPhone } from "@/lib/phone";

interface RegisterErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
}

export function RegisterForm() {
  const router = useRouter();
  const { locale, pick } = useLanguage();
  const { toast } = useToast();

  const [fullName, setFullName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [areaId, setAreaId] = React.useState(DEFAULT_AREA_ID);
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [acceptedTerms, setAcceptedTerms] = React.useState(false);
  const [errors, setErrors] = React.useState<RegisterErrors>({});
  const [loading, setLoading] = React.useState(false);

  const areaOptions = React.useMemo(
    () =>
      getAreasByCity(DEFAULT_CITY_ID).map((area) => ({
        value: area.id,
        label:
          locale === "bn"
            ? `${area.nameBn}, সিলেট`
            : `${area.name}, Sylhet`,
      })),
    [locale],
  );

  const hasMinLen = password.length >= 8;
  const hasLetterAndDigit = /[a-zA-Z]/.test(password) && /\d/.test(password);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: RegisterErrors = {};

    if (fullName.trim().length < 2) {
      next.fullName = pick(
        "Enter your full name.",
        "আপনার পূর্ণ নাম লিখুন।",
      );
    }
    if (!isValidBDPhone(phone)) {
      next.phone = pick(
        "Enter a valid 11-digit Bangladesh mobile number.",
        "সঠিক ১১-সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন।",
      );
    }
    if (
      email.trim().length > 0 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      next.email = pick(
        "Enter a valid email address or leave blank.",
        "সঠিক ইমেইল দিন অথবা ফাঁকা রাখুন।",
      );
    }
    if (!hasMinLen || !hasLetterAndDigit) {
      next.password = pick(
        "Use at least 8 characters including both a letter and a number.",
        "অন্তত ৮ অক্ষরের পাসওয়ার্ড দিন যাতে অক্ষর ও সংখ্যা উভয়ই থাকে।",
      );
    }
    if (confirmPassword !== password) {
      next.confirmPassword = pick(
        "Passwords do not match.",
        "পাসওয়ার্ড দুটি মেলেনি।",
      );
    }
    if (!acceptedTerms) {
      next.terms = pick(
        "Accept the Terms of Service and Privacy Policy to continue.",
        "এগিয়ে যেতে শর্তাবলি ও গোপনীয়তা নীতিতে সম্মতি দিন।",
      );
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setLoading(true);

    // Prototype flow: clears passwords immediately and forwards formatted phone to OTP demo screen.
    window.setTimeout(() => {
      const displayPhone = formatBDPhoneDisplay(phone);
      setPassword("");
      setConfirmPassword("");
      toast({
        title: pick(
          "Account preview created — verify phone",
          "অ্যাকাউন্ট প্রিভিউ তৈরি হয়েছে — ফোন যাচাই করুন",
        ),
        description: pick(
          `Demo OTP code is 123456 for ${displayPhone} (no SMS sent).`,
          `${displayPhone}-এর জন্য ডেমো ওটিপি কোড 123456 (কোনো এসএমএস পাঠানো হয়নি)।`,
        ),
        variant: "info",
      });
      router.push(
        `/verify-otp?phone=${encodeURIComponent(phone)}&flow=register`,
      );
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-role-customer-border bg-role-customer-bg px-2.5 py-0.5 text-xs font-semibold text-role-customer-fg">
          {pick(
            "Customer Registration · Prototype",
            "কাস্টমার নিবন্ধন · প্রোটোটাইপ",
          )}
        </span>
        <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-fg-primary">
          {pick("Create customer account", "কাস্টমার অ্যাকাউন্ট খুলুন")}
        </h1>
        <p className="mt-1.5 text-sm text-fg-secondary">
          {pick(
            "Save a sample Sylhet neighborhood and follow your service requests in one place.",
            "সিলেটের এলাকা বেছে নিন এবং এক জায়গা থেকেই সার্ভিস রিকোয়েস্ট পরিচালনা করুন।",
          )}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          id="reg-name"
          label={pick("Full name", "পূর্ণ নাম")}
          placeholder={pick("e.g., Nadia Rahman", "যেমন: নাদিয়া রহমান")}
          autoComplete="name"
          required
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (errors.fullName)
              setErrors((p) => ({ ...p, fullName: undefined }));
          }}
          error={errors.fullName}
          leftAdornment={<User size={16} aria-hidden={true} />}
        />

        <BDPhoneInput
          id="reg-phone"
          label={pick("Bangladesh mobile number", "বাংলাদেশি মোবাইল নম্বর")}
          hint={pick(
            "Enter an 11-digit BD number (013–019), e.g. 01711-234567.",
            "১১-সংখ্যার বাংলাদেশি নম্বর দিন, যেমন 01711-234567।",
          )}
          value={phone}
          onChange={(val) => {
            setPhone(val);
            if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
          }}
          error={errors.phone}
          required
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            id="reg-email"
            type="email"
            label={pick("Email (optional)", "ইমেইল (ঐচ্ছিক)")}
            placeholder="name@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
            error={errors.email}
            leftAdornment={<EnvelopeSimple size={16} aria-hidden={true} />}
          />

          <Select
            id="reg-area"
            label={pick("Sylhet area (sample)", "সিলেটের এলাকা (নমুনা)")}
            value={areaId}
            onValueChange={setAreaId}
            options={areaOptions}
          />
        </div>

        <PasswordInput
          id="reg-password"
          label={pick("Create password", "পাসওয়ার্ড তৈরি করুন")}
          placeholder={pick("At least 8 characters", "অন্তত ৮ অক্ষরের পাসওয়ার্ড")}
          autoComplete="new-password"
          required
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password)
              setErrors((p) => ({ ...p, password: undefined }));
          }}
          error={errors.password}
        />

        {/* Password Rule Indicators */}
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
          <li
            className={`inline-flex items-center gap-1.5 ${
              hasMinLen ? "text-success-fg" : "text-fg-muted"
            }`}
          >
            <Check size={13} weight="bold" aria-hidden={true} />
            <span>{pick("8+ characters", "৮+ অক্ষর")}</span>
          </li>
          <li
            className={`inline-flex items-center gap-1.5 ${
              hasLetterAndDigit ? "text-success-fg" : "text-fg-muted"
            }`}
          >
            <Check size={13} weight="bold" aria-hidden={true} />
            <span>
              {pick("Includes letter & number", "অক্ষর ও সংখ্যা উভয়ই")}
            </span>
          </li>
        </ul>

        <PasswordInput
          id="reg-confirm-password"
          label={pick("Confirm password", "পাসওয়ার্ড নিশ্চিত করুন")}
          placeholder={pick(
            "Re-enter your password",
            "পুনরায় পাসওয়ার্ড দিন",
          )}
          autoComplete="new-password"
          required
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (errors.confirmPassword) {
              setErrors((p) => ({ ...p, confirmPassword: undefined }));
            }
          }}
          error={errors.confirmPassword}
        />

        <Checkbox
          id="reg-terms"
          label={pick(
            "I agree to Nearfix's Terms of Service and Privacy Policy",
            "আমি Nearfix-এর ব্যবহারের শর্তাবলি ও গোপনীয়তা নীতিতে সম্মত",
          )}
          description={pick(
            "Prototype notice: no real password or personal data is saved.",
            "প্রোটোটাইপ বিজ্ঞপ্তি: কোনো প্রকৃত পাসওয়ার্ড বা ব্যক্তিগত তথ্য সংরক্ষণ হয় না।",
          )}
          checked={acceptedTerms}
          onCheckedChange={(checked) => {
            setAcceptedTerms(checked === true);
            if (errors.terms) setErrors((p) => ({ ...p, terms: undefined }));
          }}
          error={errors.terms}
          required
        />

        <Button
          type="submit"
          size="lg"
          loading={loading}
          className="mt-2 w-full"
        >
          {loading
            ? pick("Preparing verification...", "ভেরিফিকেশন প্রস্তুত হচ্ছে...")
            : pick("Continue to OTP verification", "ওটিপি যাচাইয়ে এগিয়ে যান")}
        </Button>
      </form>

      <div className="space-y-2 border-t border-border-subtle pt-5 text-center text-xs text-fg-secondary">
        <p>
          {pick("Already have an account?", "ইতিমধ্যেই অ্যাকাউন্ট আছে?")}{" "}
          <Link
            href="/login/customer"
            className="font-medium text-brand-ink hover:underline"
          >
            {pick("Customer Login", "কাস্টমার লগইন")}
          </Link>
        </p>
        <p className="text-fg-muted">
          <Link href="/services" className="hover:text-fg-primary hover:underline">
            {pick("Continue browsing as guest", "অ্যাকাউন্ট ছাড়াই সার্ভিস দেখুন")}
          </Link>
        </p>
      </div>
    </div>
  );
}
