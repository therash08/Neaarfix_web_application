"use client";

import * as React from "react";
import {
  EnvelopeSimple,
  LockKey,
  ShieldCheck,
  User,
} from "@phosphor-icons/react";
import { BDPhoneInput } from "@/components/auth/bd-phone-input";
import { useCustomerPortal } from "@/components/dashboard/customer-portal-context";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  LinkButton,
  Select,
  useToast,
} from "@/components/ui";
import { DEFAULT_CITY_ID, getAreasByCity } from "@/data/mock-areas";
import { isValidBDPhone } from "@/lib/phone";

export default function CustomerProfileSettingsPage() {
  const { locale, setLocale, pick } = useLanguage();
  const { profile, updateProfile } = useCustomerPortal();
  const { toast } = useToast();

  const [name, setName] = React.useState(profile.name);
  const [phone, setPhone] = React.useState(profile.phone);
  const [email, setEmail] = React.useState(profile.email);
  const [defaultAreaId, setDefaultAreaId] = React.useState(profile.defaultAreaId);
  const [preferredLanguage, setPreferredLanguage] = React.useState<"en" | "bn">(
    locale,
  );
  const [smsArrivalAlerts, setSmsArrivalAlerts] = React.useState(
    profile.smsArrivalAlerts,
  );
  const [emailReceipts, setEmailReceipts] = React.useState(
    profile.emailReceipts,
  );
  const [seasonalReminders, setSeasonalReminders] = React.useState(
    profile.seasonalReminders,
  );

  const [errors, setErrors] = React.useState<{
    name?: string;
    phone?: string;
    email?: string;
  }>({});
  const [saving, setSaving] = React.useState(false);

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

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    const next: { name?: string; phone?: string; email?: string } = {};
    if (name.trim().length < 2) {
      next.name = pick("Enter your full name.", "আপনার পূর্ণ নাম লিখুন।");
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
      next.email = pick("Enter a valid email address.", "সঠিক ইমেইল দিন।");
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setSaving(true);
    window.setTimeout(() => {
      updateProfile({
        name: name.trim(),
        phone,
        email: email.trim(),
        defaultAreaId,
        preferredLanguage,
        smsArrivalAlerts,
        emailReceipts,
        seasonalReminders,
      });
      setLocale(preferredLanguage);
      setSaving(false);
      toast({
        title: pick("Profile settings saved", "প্রোফাইল সেটিংস সংরক্ষিত"),
        description: pick(
          "Updated in local customer portal state.",
          "লোকাল কাস্টমার পোর্টাল স্টেটে হালনাগাদ হয়েছে।",
        ),
        variant: "success",
      });
    }, 450);
  };

  return (
    <div className="space-y-6">
      <header className="border-b border-border-subtle pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            {pick("Profile settings", "প্রোফাইল সেটিংস")}
          </h1>
          <Badge variant="neutral">
            {pick("Local Demo State", "লোকাল ডেমো স্টেট")}
          </Badge>
        </div>
        <p className="mt-1 text-sm text-fg-secondary">
          {pick(
            "Keep your Sylhet contact details, preferred language, and notification settings up to date.",
            "আপনার সিলেটের যোগাযোগের তথ্য, পছন্দের ভাষা ও নোটিফিকেশন সেটিংস হালনাগাদ রাখুন।",
          )}
        </p>
      </header>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSave}
          noValidate
          className="space-y-6 lg:col-span-8"
        >
          <Card>
            <CardHeader className="border-b border-border-subtle pb-3.5">
              <CardTitle>
                {pick("Personal information", "ব্যক্তিগত তথ্য")}
              </CardTitle>
              <CardDescription>
                {pick(
                  "Used to prefill Sylhet booking requests and visit updates.",
                  "বুকিং রিকোয়েস্ট ও ভিজিট আপডেটের জন্য ব্যবহৃত হয়।",
                )}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-5">
              <Input
                label={pick("Full name", "পূর্ণ নাম")}
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                }}
                error={errors.name}
                leftAdornment={<User size={16} aria-hidden={true} />}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <BDPhoneInput
                  label={pick("Primary mobile number", "প্রধান মোবাইল নম্বর")}
                  value={phone}
                  onChange={(val) => {
                    setPhone(val);
                    if (errors.phone)
                      setErrors((p) => ({ ...p, phone: undefined }));
                  }}
                  error={errors.phone}
                  hint=""
                  required
                />

                <Input
                  type="email"
                  label={pick("Email address", "ইমেইল ঠিকানা")}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email)
                      setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  error={errors.email}
                  leftAdornment={<EnvelopeSimple size={16} aria-hidden={true} />}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Select
                  label={pick(
                    "Default Sylhet area (sample)",
                    "ডিফল্ট সিলেটের এলাকা (নমুনা)",
                  )}
                  value={defaultAreaId}
                  onValueChange={setDefaultAreaId}
                  options={areaOptions}
                />

                <Select
                  label={pick("Interface language", "প্ল্যাটফর্মের ভাষা")}
                  value={preferredLanguage}
                  onValueChange={(v) => setPreferredLanguage(v as "en" | "bn")}
                  options={[
                    { value: "en", label: "English" },
                    { value: "bn", label: "বাংলা (Bangla)" },
                  ]}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b border-border-subtle pb-3.5">
              <CardTitle>
                {pick("Communication preferences", "যোগাযোগ পছন্দসমূহ")}
              </CardTitle>
              <CardDescription>
                {pick(
                  "Choose which visit updates Nearfix previews in your account.",
                  "কোন কোন ভিজিট আপডেট দেখতে চান তা নির্বাচন করুন।",
                )}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-5">
              <Checkbox
                label={pick(
                  "Arrival & coordination alerts",
                  "ভিজিট ও সমন্বয় সতর্কতা",
                )}
                description={pick(
                  "Simulated alert ahead of an assigned Sylhet visit.",
                  "নির্ধারিত ভিজিটের আগে সিমুলেটেড আপডেট।",
                )}
                checked={smsArrivalAlerts}
                onCheckedChange={(v) => setSmsArrivalAlerts(v === true)}
              />
              <Checkbox
                label={pick(
                  "Itemized booking & receipt copies",
                  "বিস্তারিত বুকিং ও রসিদ কপি",
                )}
                description={pick(
                  "Keep itemized sample receipts available after completion.",
                  "কাজ শেষে বিস্তারিত নমুনা রসিদ সংরক্ষিত থাকবে।",
                )}
                checked={emailReceipts}
                onCheckedChange={(v) => setEmailReceipts(v === true)}
              />
              <Checkbox
                label={pick(
                  "Seasonal maintenance reminders",
                  "মৌসুমি রক্ষণাবেক্ষণ রিমাইন্ডার",
                )}
                description={pick(
                  "Occasional reminders ahead of Sylhet summer or monsoon seasons.",
                  "গ্রীষ্ম বা বর্ষা মৌসুমের আগে বাসার রক্ষণাবেক্ষণের রিমাইন্ডার।",
                )}
                checked={seasonalReminders}
                onCheckedChange={(v) => setSeasonalReminders(v === true)}
              />

              <div className="flex justify-end border-t border-border-subtle pt-4">
                <Button type="submit" size="md" loading={saving}>
                  {saving
                    ? pick("Saving...", "সংরক্ষণ হচ্ছে...")
                    : pick("Save changes", "পরিবর্তন সংরক্ষণ")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>

        {/* Account Security Links */}
        <div className="space-y-4 lg:col-span-4">
          <Card variant="subtle">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <LockKey size={17} className="text-brand" aria-hidden={true} />
                <CardTitle>
                  {pick("Account verification", "অ্যাকাউন্ট যাচাই")}
                </CardTitle>
              </div>
              <CardDescription>
                {pick(
                  "Preview phone verification or password reset via the simulated authentication pages.",
                  "ফোন যাচাই বা পাসওয়ার্ড রিসেট প্রিভিউ পেজ দেখুন।",
                )}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2.5 pt-2">
              <LinkButton
                href="/verify-phone"
                variant="outline"
                size="sm"
                className="w-full"
              >
                {pick("Verify mobile number", "মোবাইল নম্বর যাচাই")}
              </LinkButton>
              <LinkButton
                href="/reset-password"
                variant="outline"
                size="sm"
                className="w-full"
              >
                {pick("Change password (demo)", "পাসওয়ার্ড পরিবর্তন (ডেমো)")}
              </LinkButton>
            </CardContent>
          </Card>

          <div className="flex items-start gap-2.5 rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-4 text-xs leading-relaxed text-fg-secondary">
            <ShieldCheck
              size={17}
              className="mt-0.5 shrink-0 text-brand"
              aria-hidden={true}
            />
            <span>
              {pick(
                "Frontend prototype only — changes remain in memory during this session and are not saved to any database.",
                "কেবল ফ্রন্টএন্ড প্রোটোটাইপ — পরিবর্তনগুলো এই সেশনেই সীমাবদ্ধ এবং কোনো ডাটাবেসে পাঠানো হয় না।",
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
