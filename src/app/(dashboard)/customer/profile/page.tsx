"use client";

import * as React from "react";
import {
  Camera,
  Check,
  EnvelopeSimple,
  Globe,
  Key,
  MapPin,
  PencilSimple,
  Phone,
  ShieldCheck,
  Trash,
  User,
} from "@phosphor-icons/react";
import { AccountProfilePanel } from "@/components/auth/account-profile-panel";
import { BDPhoneInput } from "@/components/auth/bd-phone-input";
import { useCustomerPortal } from "@/components/dashboard/customer-portal-context";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Button,
  Checkbox,
  Input,
  LinkButton,
  Select,
  useToast,
} from "@/components/ui";
import {
  DEFAULT_CITY_ID,
  getAreaById,
  getAreasByCity,
} from "@/data/mock-areas";
import {
  formatBDPhoneDisplay,
  isValidBDPhone,
  normalizeBDLocalDigits,
} from "@/lib/phone";

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "NF";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatBDLocalNumber(raw: string): string {
  const local = normalizeBDLocalDigits(raw);
  if (local.length !== 10) return raw;
  return `0${local}`;
}

export default function CustomerProfileSettingsPage() {
  const { locale, setLocale, pick } = useLanguage();
  const { profile, updateProfile } = useCustomerPortal();
  const { toast } = useToast();

  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const [isEditing, setIsEditing] = React.useState(false);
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

  // Inline simulated password form
  const [showPasswordForm, setShowPasswordForm] = React.useState(false);
  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [passwordError, setPasswordError] = React.useState<string | undefined>();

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

  const currentArea = getAreaById(defaultAreaId);

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast({
        title: pick("Unsupported file", "সঠিক ছবি নির্বাচন করুন"),
        description: pick(
          "Please select a JPG, PNG, or WebP image.",
          "অনুগ্রহ করে JPG, PNG বা WebP ছবি নির্বাচন করুন।",
        ),
        variant: "error",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateProfile({ avatarPreviewUrl: reader.result });
        toast({
          title: pick(
            "Profile photo preview updated",
            "প্রোফাইল ছবি হালনাগাদ হয়েছে",
          ),
          description: pick(
            "Stored locally for this browser session.",
            "বর্তমান ব্রাউজার সেশনের জন্য সংরক্ষিত হয়েছে।",
          ),
          variant: "success",
        });
      }
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const handleRemovePhoto = () => {
    updateProfile({ avatarPreviewUrl: undefined });
    toast({
      title: pick("Profile photo removed", "প্রোফাইল ছবি সরানো হয়েছে"),
      variant: "info",
    });
  };

  const handleCancelEdit = () => {
    setName(profile.name);
    setPhone(profile.phone);
    setEmail(profile.email);
    setDefaultAreaId(profile.defaultAreaId);
    setPreferredLanguage(locale);
    setErrors({});
    setIsEditing(false);
  };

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
      setIsEditing(false);
      toast({
        title: pick("Profile settings saved", "প্রোফাইল সেটিংস সংরক্ষিত"),
        description: pick(
          "Your Sylhet account preferences have been updated.",
          "আপনার অ্যাকাউন্টের তথ্য হালনাগাদ হয়েছে।",
        ),
        variant: "success",
      });
    }, 300);
  };

  const handleNotificationToggle = (
    field: "smsArrivalAlerts" | "emailReceipts" | "seasonalReminders",
    value: boolean,
  ) => {
    if (field === "smsArrivalAlerts") setSmsArrivalAlerts(value);
    if (field === "emailReceipts") setEmailReceipts(value);
    if (field === "seasonalReminders") setSeasonalReminders(value);
    updateProfile({ [field]: value });
  };

  const handlePasswordPreviewSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (currentPassword.length < 4) {
      setPasswordError(
        pick("Enter your current password.", "বর্তমান পাসওয়ার্ড লিখুন।"),
      );
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError(
        pick(
          "New password must be at least 8 characters.",
          "নতুন পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।",
        ),
      );
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError(
        pick("New passwords do not match.", "নতুন পাসওয়ার্ড দুটি মেলেনি।"),
      );
      return;
    }
    setPasswordError(undefined);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowPasswordForm(false);
    toast({
      title: pick(
        "Password update simulated",
        "পাসওয়ার্ড পরিবর্তন সিমুলেট হয়েছে",
      ),
      description: pick(
        "No live credentials are stored in this local prototype.",
        "এই লোকাল প্রোটোটাইপে কোনো প্রকৃত পাসওয়ার্ড সংরক্ষিত হয় না।",
      ),
      variant: "success",
    });
  };

  return (
    <div className="-mx-4 -mt-6 sm:-mx-6 lg:-mx-8 lg:-mt-8">
      <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 lg:px-10">
        <AccountProfilePanel />
      </div>
      {/* Full-Width Warm Sand Editorial Profile Banner (Zero Rectangular Card Box) */}
      <header className="border-b border-border-default bg-subtle px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            {/* Tactile Circular Avatar + Upload Control */}
            <div className="relative shrink-0">
              <div className="inline-flex h-[84px] w-[84px] items-center justify-center overflow-hidden rounded-full bg-brand font-display text-3xl font-medium text-on-brand ring-4 ring-canvas">
                {profile.avatarPreviewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.avatarPreviewUrl}
                    alt={profile.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  getInitials(profile.name)
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="sr-only"
                aria-label={pick("Upload profile photo", "প্রোফাইল ছবি আপলোড করুন")}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label={pick(
                  "Change profile photo",
                  "প্রোফাইল ছবি পরিবর্তন করুন",
                )}
                className="absolute -right-0.5 -bottom-0.5 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border-default bg-surface text-fg-primary shadow-[var(--shadow-sm)] transition-[background-color,transform] duration-150 hover:bg-canvas active:scale-95"
              >
                <Camera size={14} aria-hidden={true} />
              </button>
            </div>

            {/* Identity & Scannable Contact Metadata */}
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
                {pick(
                  "Customer Account · Sylhet, Bangladesh",
                  "কাস্টমার অ্যাকাউন্ট · সিলেট, বাংলাদেশ",
                )}
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl">
                {profile.name}
              </h1>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-fg-secondary sm:text-sm">
                <span className="inline-flex items-center gap-1.5 font-mono text-fg-primary">
                  <Phone size={14} className="text-brand-ink" aria-hidden={true} />
                  {formatBDLocalNumber(profile.phone)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-fg-primary">
                  <EnvelopeSimple
                    size={14}
                    className="text-brand-ink"
                    aria-hidden={true}
                  />
                  {profile.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} className="text-brand-ink" aria-hidden={true} />
                  {locale === "bn"
                    ? `${currentArea.nameBn}, সিলেট`
                    : `${currentArea.name}, Sylhet`}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="cursor-pointer font-medium text-brand-ink underline decoration-brand/40 underline-offset-4 transition-colors hover:text-fg-primary hover:decoration-fg-primary"
                >
                  {profile.avatarPreviewUrl
                    ? pick("Replace photo", "ছবি পরিবর্তন")
                    : pick("Upload photo (optional)", "ছবি যোগ করুন (ঐচ্ছিক)")}
                </button>
                {profile.avatarPreviewUrl ? (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="inline-flex cursor-pointer items-center gap-1 text-fg-muted transition-colors hover:text-danger-fg"
                  >
                    <Trash size={12} aria-hidden={true} />
                    {pick("Remove", "সরান")}
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            {!isEditing ? (
              <Button
                variant="primary"
                size="md"
                leftIcon={<PencilSimple size={15} aria-hidden={true} />}
                onClick={() => setIsEditing(true)}
              >
                {pick("Edit profile", "প্রোফাইল সম্পাদনা")}
              </Button>
            ) : (
              <Button
                variant="outline"
                size="md"
                className="bg-surface"
                onClick={handleCancelEdit}
              >
                {pick("Cancel editing", "বাতিল করুন")}
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Open Architectural Settings Canvas (Zero Floating White Cards) */}
      <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6 lg:px-10">
        {/* SECTION 01: Personal & Contact Details */}
        <section
          aria-labelledby="personal-info-heading"
          className="grid grid-cols-1 gap-8 border-b border-border-default py-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
              01
            </p>
            <h2
              id="personal-info-heading"
              className="mt-1.5 font-display text-2xl font-medium text-fg-primary"
            >
              {pick("Personal & contact details", "ব্যক্তিগত ও যোগাযোগের তথ্য")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
              {pick(
                "Used to prefill your Sylhet booking requests, arrival updates, and service summaries.",
                "সিলেটে আপনার বুকিং রিকোয়েস্ট, আগমন সতর্কতা ও রসিদে এই তথ্য ব্যবহৃত হয়।",
              )}
            </p>
          </div>

          <div className="lg:col-span-8">
            {!isEditing ? (
              <dl className="nearfix-step-enter divide-y divide-border-subtle border-y border-border-subtle">
                <div className="grid grid-cols-1 gap-1.5 py-4.5 sm:grid-cols-12 sm:items-center">
                  <dt className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.06em] text-fg-muted sm:col-span-4">
                    <User size={14} aria-hidden={true} />
                    {pick("Full name", "পূর্ণ নাম")}
                  </dt>
                  <dd className="text-base font-medium text-fg-primary sm:col-span-8">
                    {profile.name}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1.5 py-4.5 sm:grid-cols-12 sm:items-center">
                  <dt className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.06em] text-fg-muted sm:col-span-4">
                    <Phone size={14} aria-hidden={true} />
                    {pick("Mobile number", "মোবাইল নম্বর")}
                  </dt>
                  <dd className="font-mono text-sm font-medium text-fg-primary sm:col-span-8">
                    {formatBDLocalNumber(profile.phone)}{" "}
                    <span className="ml-2 text-xs font-normal text-fg-muted">
                      ({formatBDPhoneDisplay(profile.phone)})
                    </span>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1.5 py-4.5 sm:grid-cols-12 sm:items-center">
                  <dt className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.06em] text-fg-muted sm:col-span-4">
                    <EnvelopeSimple size={14} aria-hidden={true} />
                    {pick("Email address", "ইমেইল ঠিকানা")}
                  </dt>
                  <dd className="text-sm font-medium text-fg-primary sm:col-span-8">
                    {profile.email}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1.5 py-4.5 sm:grid-cols-12 sm:items-center">
                  <dt className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.06em] text-fg-muted sm:col-span-4">
                    <MapPin size={14} aria-hidden={true} />
                    {pick("Default Sylhet area", "ডিফল্ট সিলেটের এলাকা")}
                  </dt>
                  <dd className="text-sm text-fg-primary sm:col-span-8">
                    {locale === "bn"
                      ? `${currentArea.nameBn}, সিলেট (${currentArea.postalRange})`
                      : `${currentArea.name}, Sylhet (${currentArea.postalRange})`}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1.5 py-4.5 sm:grid-cols-12 sm:items-center">
                  <dt className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.06em] text-fg-muted sm:col-span-4">
                    <Globe size={14} aria-hidden={true} />
                    {pick("Preferred language", "পছন্দের ভাষা")}
                  </dt>
                  <dd className="text-sm text-fg-primary sm:col-span-8">
                    {locale === "bn" ? "বাংলা (Bangla)" : "English"}
                  </dd>
                </div>
              </dl>
            ) : (
              <form
                onSubmit={handleSave}
                noValidate
                className="nearfix-step-enter space-y-5"
              >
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
                    label={pick("Mobile number (Bangladesh)", "মোবাইল নম্বর")}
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
                    label={pick("Preferred language", "পছন্দের ভাষা")}
                    value={preferredLanguage}
                    onValueChange={(v) => setPreferredLanguage(v as "en" | "bn")}
                    options={[
                      { value: "en", label: "English" },
                      { value: "bn", label: "বাংলা (Bangla)" },
                    ]}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border-subtle pt-5">
                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    onClick={handleCancelEdit}
                  >
                    {pick("Cancel", "বাতিল")}
                  </Button>
                  <Button
                    type="submit"
                    size="md"
                    loading={saving}
                    leftIcon={<Check size={15} aria-hidden={true} />}
                  >
                    {saving
                      ? pick("Saving...", "সংরক্ষণ হচ্ছে...")
                      : pick("Save changes", "পরিবর্তন সংরক্ষণ")}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* SECTION 02: Notification Preferences (Open Hairline Rows, Zero Outer Box) */}
        <section
          aria-labelledby="notifications-pref-heading"
          className="grid grid-cols-1 gap-8 border-b border-border-default py-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
              02
            </p>
            <h2
              id="notifications-pref-heading"
              className="mt-1.5 font-display text-2xl font-medium text-fg-primary"
            >
              {pick("Notification preferences", "বিজ্ঞপ্তি পছন্দসমূহ")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
              {pick(
                "Choose how Nearfix keeps you informed about Sylhet technician arrivals, receipts, and seasonal home care.",
                "টেকনিশিয়ানের আগমন, রসিদ এবং মৌসুমি রক্ষণাবেক্ষণের আপডেট কীভাবে পেতে চান তা বেছে নিন।",
              )}
            </p>
          </div>

          <div className="divide-y divide-border-subtle border-y border-border-subtle lg:col-span-8">
            <div className="py-5">
              <Checkbox
                label={pick(
                  "Arrival & coordination alerts",
                  "ভিজিট ও সমন্বয় সতর্কতা",
                )}
                description={pick(
                  "Receive timely status notifications when your technician is assigned or on the way.",
                  "টেকনিশিয়ান নির্ধারণ বা রওনা হলে সময়মতো আপডেট পান।",
                )}
                checked={smsArrivalAlerts}
                onCheckedChange={(v) =>
                  handleNotificationToggle("smsArrivalAlerts", v === true)
                }
              />
            </div>

            <div className="py-5">
              <Checkbox
                label={pick(
                  "Itemized booking & receipt copies",
                  "বিস্তারিত বুকিং ও রসিদ কপি",
                )}
                description={pick(
                  "Keep itemized BDT labor and approved parts breakdowns saved in your account history.",
                  "কাজ শেষে শ্রমমূল্য ও অনুমোদিত যন্ত্রাংশের বিবরণ অ্যাকাউন্টে সংরক্ষিত থাকবে।",
                )}
                checked={emailReceipts}
                onCheckedChange={(v) =>
                  handleNotificationToggle("emailReceipts", v === true)
                }
              />
            </div>

            <div className="py-5">
              <Checkbox
                label={pick(
                  "Seasonal maintenance reminders",
                  "মৌসুমি রক্ষণাবেক্ষণ রিমাইন্ডার",
                )}
                description={pick(
                  "Occasional reminders ahead of Sylhet summer AC season or monsoon home checks.",
                  "গ্রীষ্মের আগে এসি সার্ভিসিং বা বর্ষার আগে বাসার রক্ষণাবেক্ষণের রিমাইন্ডার।",
                )}
                checked={seasonalReminders}
                onCheckedChange={(v) =>
                  handleNotificationToggle("seasonalReminders", v === true)
                }
              />
            </div>
          </div>
        </section>

        {/* SECTION 03: Password & Account Security (Open Hairline Rows) */}
        <section
          aria-labelledby="security-heading"
          className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
              03
            </p>
            <h2
              id="security-heading"
              className="mt-1.5 font-display text-2xl font-medium text-fg-primary"
            >
              {pick("Password & security", "পাসওয়ার্ড ও নিরাপত্তা")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
              {pick(
                "Manage your sign-in password and mobile verification settings.",
                "আপনার লগইন পাসওয়ার্ড এবং মোবাইল যাচাইকরণ সেটিংস পরিচালনা করুন।",
              )}
            </p>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {/* Password Row */}
              <div className="py-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Key
                      size={17}
                      className="mt-0.5 shrink-0 text-brand-ink"
                      aria-hidden={true}
                    />
                    <div>
                      <p className="text-sm font-semibold text-fg-primary">
                        {pick("Account password", "অ্যাকাউন্ট পাসওয়ার্ড")}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-fg-secondary">
                        {pick(
                          "Use a strong password of at least 8 characters to protect your bookings.",
                          "আপনার অ্যাকাউন্ট সুরক্ষিত রাখতে কমপক্ষে ৮ অক্ষরের পাসওয়ার্ড ব্যবহার করুন।",
                        )}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setShowPasswordForm((prev) => !prev);
                      setPasswordError(undefined);
                    }}
                  >
                    {showPasswordForm
                      ? pick("Close", "বন্ধ করুন")
                      : pick("Update password", "পাসওয়ার্ড পরিবর্তন")}
                  </Button>
                </div>

                {showPasswordForm ? (
                  <form
                    onSubmit={handlePasswordPreviewSubmit}
                    className="nearfix-step-enter mt-5 space-y-4 border-t border-border-subtle pt-5"
                  >
                    <Input
                      type="password"
                      label={pick("Current password", "বর্তমান পাসওয়ার্ড")}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                    />
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Input
                        type="password"
                        label={pick("New password", "নতুন পাসওয়ার্ড")}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                      />
                      <Input
                        type="password"
                        label={pick(
                          "Confirm new password",
                          "পাসওয়ার্ড নিশ্চিত করুন",
                        )}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                    </div>
                    {passwordError ? (
                      <p
                        role="alert"
                        className="nearfix-step-enter text-xs text-danger-fg"
                      >
                        {passwordError}
                      </p>
                    ) : null}
                    <div className="flex justify-end gap-2.5">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowPasswordForm(false)}
                      >
                        {pick("Cancel", "বাতিল")}
                      </Button>
                      <Button type="submit" size="sm">
                        {pick("Save password", "পাসওয়ার্ড সংরক্ষণ")}
                      </Button>
                    </div>
                  </form>
                ) : null}
              </div>

              {/* Mobile Verification Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 py-5">
                <div>
                  <p className="text-sm font-semibold text-fg-primary">
                    {pick(
                      "Mobile number verification",
                      "মোবাইল নম্বর যাচাইকরণ",
                    )}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-fg-secondary">
                    {formatBDLocalNumber(profile.phone)} ·{" "}
                    {formatBDPhoneDisplay(profile.phone)}
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <LinkButton href="/verify-phone" variant="outline" size="sm">
                    {pick("Verify mobile", "নম্বর যাচাই")}
                  </LinkButton>
                  <LinkButton href="/reset-password" variant="ghost" size="sm">
                    {pick("Reset flow", "রিসেট পেজ")}
                  </LinkButton>
                </div>
              </div>
            </div>

            {/* Unobtrusive Local Prototype Disclosure */}
            <p className="flex items-start gap-2.5 text-xs leading-relaxed text-fg-muted">
              <ShieldCheck
                size={15}
                className="mt-0.5 shrink-0 text-fg-muted"
                aria-hidden={true}
              />
              <span>
                {pick(
                  "Local preview session: edits made to this demonstration profile stay in your browser and are not transmitted to a live backend.",
                  "লোকাল প্রিভিউ সেশন: এই ডেমো প্রোফাইলের পরিবর্তনগুলো কেবল আপনার ব্রাউজারেই থাকে এবং কোনো লাইভ সার্ভারে পাঠানো হয় না।",
                )}
              </span>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
