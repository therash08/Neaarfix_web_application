"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Upload,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { PasswordStrength } from "@/components/auth/password-strength";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { buttonClasses } from "@/components/ui";
import { DEFAULT_CITY_ID, getAreasByCity } from "@/data/mock-areas";
import { MOCK_SERVICE_CATEGORIES } from "@/data/mock-services";
import type { TranslationKey } from "@/i18n";
import { ProviderApplicationStatus, UserRole } from "@/lib/auth/types";
import { cn } from "@/lib/cn";

const STEP_LABELS: TranslationKey[] = [
  "auth.providerStep1",
  "auth.providerStep2",
  "auth.providerStep3",
  "auth.providerStep4",
  "auth.providerStep5",
  "auth.providerStep6",
];

/**
 * 6-Step Real Database-Backed Provider Onboarding Wizard:
 * Step 1 establishes a persisted PROVIDER user + DRAFT application via POST /api/provider/register.
 * Steps 2–5 persist drafts server-side via PATCH /api/provider/application (never storing passwords in storage).
 * Step 6 validates & submits via POST /api/provider/application -> status=PENDING -> /provider/application-status.
 */
export function ProviderOnboardingWizard() {
  const router = useRouter();
  const { mode } = useLanguage();
  const { user, loading, refreshSession } = useAuth();

  const sylhetAreas = React.useMemo(() => getAreasByCity(DEFAULT_CITY_ID), []);

  const [step, setStep] = React.useState(1);
  const [accountCreated, setAccountCreated] = React.useState(false);

  // Step 1 — Personal info
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  // Step 2 — Professional info
  const [primaryProfession, setPrimaryProfession] = React.useState("");
  const [yearsExperience, setYearsExperience] = React.useState(2);
  const [bio, setBio] = React.useState("");
  const [providerType, setProviderType] = React.useState<"INDIVIDUAL" | "BUSINESS">("INDIVIDUAL");
  const [businessName, setBusinessName] = React.useState("");

  // Step 3 & 4 — Categories & Working areas
  const [serviceCategories, setServiceCategories] = React.useState<string[]>([]);
  const [categorySearch, setCategorySearch] = React.useState("");
  const [workingAreas, setWorkingAreas] = React.useState<string[]>([]);

  // Step 5 — Profile details
  const [profilePhotoUrl, setProfilePhotoUrl] = React.useState<string | null>(null);
  const [certificationsSummary, setCertificationsSummary] = React.useState("");

  // Step 6 — Consent
  const [acceptTerms, setAcceptTerms] = React.useState(false);

  const [submitting, setSubmitting] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  // Restore server-side draft cleanly if user is already an authenticated DRAFT/REJECTED provider
  React.useEffect(() => {
    if (loading || !user || user.role !== UserRole.PROVIDER) return;

    const app = user.providerApplication;
    if (app?.status === ProviderApplicationStatus.APPROVED) {
      router.replace("/provider/dashboard");
      return;
    }
    if (
      app?.status === ProviderApplicationStatus.PENDING ||
      app?.status === ProviderApplicationStatus.SUSPENDED
    ) {
      router.replace("/provider/application-status");
      return;
    }

    setAccountCreated(true);
    setFullName(user.fullName);
    setEmail(user.email);
    setPhone(user.phone ?? "");
    if (app) {
      setPrimaryProfession(app.primaryProfession);
      setYearsExperience(app.yearsExperience);
      setBio(app.bio);
      setProviderType(app.providerType);
      setBusinessName(app.businessName ?? "");
      setServiceCategories(app.serviceCategories);
      setWorkingAreas(app.workingAreas);
      setProfilePhotoUrl(app.profilePhotoUrl);
      setCertificationsSummary(app.certificationsSummary ?? "");
    }
    setStep((prev) => (prev === 1 ? 2 : prev));
  }, [loading, user, router]);

  const toggleItem = (
    list: string[],
    value: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>,
  ) => {
    setter(
      list.includes(value)
        ? list.filter((x) => x !== value)
        : [...list, value],
    );
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setErrorMsg("Please choose a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > 300 * 1024) {
      setErrorMsg("Profile photo must be smaller than 300KB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setProfilePhotoUrl(reader.result);
        setErrorMsg(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const saveDraftToServer = async () => {
    const res = await fetch("/api/provider/application", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        primaryProfession,
        yearsExperience: Number(yearsExperience) || 0,
        bio,
        providerType,
        businessName: providerType === "BUSINESS" ? businessName : null,
        serviceCategories,
        workingAreas,
        profilePhotoUrl,
        certificationsSummary: certificationsSummary || null,
      }),
    });
    if (!res.ok) {
      const err = (await res.json()) as { error?: string };
      throw new Error(err.error ?? "Unable to save progress.");
    }
  };

  const handleNext = async () => {
    if (submitting) return;
    setErrorMsg(null);
    setSubmitting(true);

    try {
      if (step === 1 && !accountCreated) {
        const res = await fetch("/api/provider/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            fullName,
            email,
            phone,
            password,
            confirmPassword,
          }),
        });
        const data = (await res.json()) as { error?: string };
        if (!res.ok) {
          setErrorMsg(data.error ?? "Please check your personal information.");
          return;
        }
        // Clear plaintext passwords from memory immediately after account creation
        setPassword("");
        setConfirmPassword("");
        setAccountCreated(true);
        await refreshSession();
        setStep(2);
        return;
      }

      if (step === 2) {
        if (primaryProfession.trim().length < 2) {
          setErrorMsg("Enter your primary profession (e.g. AC Technician, Electrician).");
          return;
        }
        if (bio.trim().length < 20) {
          setErrorMsg("Please write a short introduction of at least 20 characters.");
          return;
        }
        await saveDraftToServer();
        setStep(3);
        return;
      }

      if (step === 3) {
        if (serviceCategories.length === 0) {
          setErrorMsg("Select at least one service category.");
          return;
        }
        await saveDraftToServer();
        setStep(4);
        return;
      }

      if (step === 4) {
        if (workingAreas.length === 0) {
          setErrorMsg("Select at least one working area in Sylhet.");
          return;
        }
        await saveDraftToServer();
        setStep(5);
        return;
      }

      if (step === 5) {
        await saveDraftToServer();
        setStep(6);
        return;
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Unable to continue right now.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleFinalSubmit = async () => {
    if (submitting) return;
    setErrorMsg(null);
    if (!acceptTerms) {
      setErrorMsg("Please confirm your details and accept the provider terms.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/provider/application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          primaryProfession,
          yearsExperience: Number(yearsExperience) || 0,
          bio,
          providerType,
          businessName: providerType === "BUSINESS" ? businessName : null,
          serviceCategories,
          workingAreas,
          profilePhotoUrl,
          certificationsSummary: certificationsSummary || null,
          acceptTerms: true,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        destination?: string;
      };
      if (!res.ok) {
        setErrorMsg(data.error ?? "Unable to submit application.");
        return;
      }
      await refreshSession();
      router.push(data.destination ?? "/provider/application-status");
      router.refresh();
    } catch {
      setErrorMsg("Network error. Please try submitting again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6 shadow-[var(--shadow-sm)] sm:p-8">
      <BilingualText
        as="h1"
        tKey="auth.becomeProfessional"
        bothLayout="stacked"
        className="text-2xl font-extrabold tracking-[-0.02em] text-fg-primary"
        bnClassName="mt-0.5 text-base font-semibold text-fg-secondary"
      />

      {/* Responsive 6-Step Progress Stepper */}
      <nav aria-label="Onboarding progress" className="mt-5">
        <ol className="grid grid-cols-6 gap-1.5">
          {STEP_LABELS.map((labelKey, idx) => {
            const num = idx + 1;
            const isComplete = num < step;
            const isCurrent = num === step;
            return (
              <li key={labelKey} className="flex flex-col gap-1.5">
                <div
                  className={cn(
                    "h-1.5 rounded-full transition-colors",
                    isComplete
                      ? "bg-[#059669]"
                      : isCurrent
                        ? "bg-brand"
                        : "bg-border-subtle",
                  )}
                />
                <span
                  className={cn(
                    "hidden text-[11px] font-semibold sm:block",
                    isCurrent ? "text-fg-primary" : "text-fg-muted",
                  )}
                >
                  {num}. <BilingualText tKey={labelKey} bothLayout="primary-only" />
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-2 text-xs font-semibold text-fg-secondary sm:hidden">
          Step {step} / 6 —{" "}
          <BilingualText tKey={STEP_LABELS[step - 1]} bothLayout="inline" />
        </p>
      </nav>

      {errorMsg ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-[var(--radius-md)] border border-danger-border bg-danger-bg px-3.5 py-3 text-sm text-danger-fg"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      ) : null}

      <div className="mt-6 space-y-4">
        {/* STEP 1 — Personal Account */}
        {step === 1 ? (
          <>
            <div>
              <label htmlFor="prv-name" className="mb-1.5 block text-sm font-semibold text-fg-primary">
                <BilingualText tKey="auth.fullName" bothLayout="inline" />
              </label>
              <input
                id="prv-name"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={accountCreated}
                placeholder="e.g. Kamal Hossain"
                className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary focus:border-brand focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="prv-email" className="mb-1.5 block text-sm font-semibold text-fg-primary">
                  <BilingualText tKey="auth.emailAddress" bothLayout="inline" />
                </label>
                <input
                  id="prv-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={accountCreated}
                  placeholder="tech@example.com"
                  className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary focus:border-brand focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="prv-phone" className="mb-1.5 block text-sm font-semibold text-fg-primary">
                  <BilingualText tKey="auth.phoneNumber" bothLayout="inline" />
                </label>
                <input
                  id="prv-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={accountCreated}
                  placeholder="017XXXXXXXX"
                  className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary focus:border-brand focus:outline-none"
                />
              </div>
            </div>

            {!accountCreated ? (
              <>
                <div>
                  <label htmlFor="prv-pass" className="mb-1.5 block text-sm font-semibold text-fg-primary">
                    <BilingualText tKey="auth.password" bothLayout="inline" />
                  </label>
                  <div className="relative">
                    <input
                      id="prv-pass"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas pl-3.5 pr-11 text-sm text-fg-primary focus:border-brand focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center text-fg-muted"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <PasswordStrength password={password} />
                </div>

                <div>
                  <label htmlFor="prv-cpass" className="mb-1.5 block text-sm font-semibold text-fg-primary">
                    <BilingualText tKey="auth.confirmPassword" bothLayout="inline" />
                  </label>
                  <input
                    id="prv-cpass"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary focus:border-brand focus:outline-none"
                  />
                </div>
              </>
            ) : null}
          </>
        ) : null}

        {/* STEP 2 — Professional Information */}
        {step === 2 ? (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="prv-prof" className="mb-1.5 block text-sm font-semibold text-fg-primary">
                  Primary Profession / মূল পেশা
                </label>
                <input
                  id="prv-prof"
                  type="text"
                  value={primaryProfession}
                  onChange={(e) => setPrimaryProfession(e.target.value)}
                  placeholder="e.g. AC & Electrical Technician"
                  className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary focus:border-brand focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="prv-exp" className="mb-1.5 block text-sm font-semibold text-fg-primary">
                  Years of Experience / অভিজ্ঞতা (বছর)
                </label>
                <input
                  id="prv-exp"
                  type="number"
                  min={0}
                  max={50}
                  value={yearsExperience}
                  onChange={(e) => setYearsExperience(Number(e.target.value))}
                  className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary focus:border-brand focus:outline-none"
                />
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-sm font-semibold text-fg-primary">
                Provider Type / সেবাদাতার ধরন
              </span>
              <div className="grid grid-cols-2 gap-3">
                {(["INDIVIDUAL", "BUSINESS"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setProviderType(type)}
                    className={cn(
                      "min-h-11 cursor-pointer rounded-[var(--radius-md)] border px-3 text-sm font-semibold transition-colors",
                      providerType === type
                        ? "border-[#059669] bg-[#ECFDF5] text-[#047857] dark:bg-emerald-950/70 dark:text-emerald-300"
                        : "border-border-default bg-canvas text-fg-secondary",
                    )}
                  >
                    {type === "INDIVIDUAL" ? "Individual / ব্যক্তিগত" : "Business / প্রতিষ্ঠান"}
                  </button>
                ))}
              </div>
            </div>

            {providerType === "BUSINESS" ? (
              <div>
                <label htmlFor="prv-biz" className="mb-1.5 block text-sm font-semibold text-fg-primary">
                  Business Name / প্রতিষ্ঠানের নাম
                </label>
                <input
                  id="prv-biz"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Sylhet CoolCare Services"
                  className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary focus:border-brand focus:outline-none"
                />
              </div>
            ) : null}

            <div>
              <label htmlFor="prv-bio" className="mb-1.5 block text-sm font-semibold text-fg-primary">
                Short Professional Introduction / সংক্ষিপ্ত পরিচিতি
              </label>
              <textarea
                id="prv-bio"
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Describe your hands-on household service skills, tools, and experience in Sylhet..."
                className="w-full rounded-[var(--radius-md)] border border-border-default bg-canvas p-3.5 text-sm text-fg-primary focus:border-brand focus:outline-none"
              />
            </div>
          </>
        ) : null}

        {/* STEP 3 — Service Categories from real 30-category catalog */}
        {step === 3 ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-fg-secondary">
                Select all household service categories you are qualified to perform ({serviceCategories.length} selected):
              </p>
            </div>
            <input
              type="search"
              value={categorySearch}
              onChange={(e) => setCategorySearch(e.target.value)}
              placeholder="Filter 30 categories (e.g. Fan, AC, Plumbing, CCTV, ফ্যান, এসি)..."
              aria-label="Filter service categories"
              className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3.5 text-sm text-fg-primary focus:border-brand focus:outline-none"
            />
            <div className="grid max-h-80 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
              {MOCK_SERVICE_CATEGORIES.filter((cat) => {
                const q = categorySearch.trim().toLowerCase();
                if (!q) return true;
                return (
                  cat.name.toLowerCase().includes(q) ||
                  cat.nameBn.toLowerCase().includes(q) ||
                  cat.slug.includes(q)
                );
              }).map((cat) => {
                const selected = serviceCategories.includes(cat.slug);
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      toggleItem(serviceCategories, cat.slug, setServiceCategories)
                    }
                    className={cn(
                      "flex min-h-12 cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3.5 py-2 text-left text-xs font-medium transition-colors sm:text-sm",
                      selected
                        ? "border-[#059669] bg-[#ECFDF5] text-[#047857] dark:bg-emerald-950/70 dark:text-emerald-300"
                        : "border-border-subtle bg-canvas text-fg-primary hover:border-border-strong",
                    )}
                  >
                    <span>
                      {mode === "bn"
                        ? cat.nameBn
                        : mode === "en"
                          ? cat.name
                          : `${cat.name} · ${cat.nameBn}`}
                    </span>
                    {selected ? <Check className="h-4 w-4 shrink-0" /> : null}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-fg-muted">
              Note: Selected skills remain pending until administrator approval—unapproved applications never appear in live customer availability.
            </p>
          </div>
        ) : null}

        {/* STEP 4 — Sylhet Working Areas */}
        {step === 4 ? (
          <div>
            <p className="mb-3 text-sm text-fg-secondary">
              Select the Sylhet City neighborhoods where you can accept service visits:
            </p>
            <div className="flex flex-wrap gap-2">
              {sylhetAreas.map((area) => {
                const selected = workingAreas.includes(area.id);
                return (
                  <button
                    key={area.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleItem(workingAreas, area.id, setWorkingAreas)}
                    className={cn(
                      "inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-[var(--radius-md)] border px-3.5 py-2 text-sm font-medium transition-colors",
                      selected
                        ? "border-[#059669] bg-[#ECFDF5] font-semibold text-[#047857] dark:bg-emerald-950/70 dark:text-emerald-300"
                        : "border-border-subtle bg-canvas text-fg-secondary hover:border-border-strong",
                    )}
                  >
                    {selected ? <Check className="h-3.5 w-3.5" /> : null}
                    <span>
                      {mode === "bn"
                        ? area.nameBn
                        : mode === "en"
                          ? area.name
                          : `${area.name} · ${area.nameBn}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* STEP 5 — Profile Photo & Optional Certifications */}
        {step === 5 ? (
          <div className="space-y-4">
            <div>
              <span className="mb-1.5 block text-sm font-semibold text-fg-primary">
                Profile Photograph (Optional, JPG/PNG/WebP under 300KB)
              </span>
              <div className="flex items-center gap-4">
                {profilePhotoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profilePhotoUrl}
                    alt="Profile preview"
                    className="h-16 w-16 rounded-full border border-border-subtle object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-border-default bg-canvas text-fg-muted">
                    <Upload className="h-5 w-5" />
                  </div>
                )}
                <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border border-border-default bg-canvas px-4 text-sm font-semibold text-fg-primary hover:bg-subtle">
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span>Choose photo</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePhotoUpload}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            <div>
              <label htmlFor="prv-cert" className="mb-1.5 block text-sm font-semibold text-fg-primary">
                Training or Trade Certifications (Optional)
              </label>
              <textarea
                id="prv-cert"
                rows={3}
                value={certificationsSummary}
                onChange={(e) => setCertificationsSummary(e.target.value)}
                placeholder="e.g. Technical Training Center Sylhet — Electrical House Wiring Certificate"
                className="w-full rounded-[var(--radius-md)] border border-border-default bg-canvas p-3.5 text-sm text-fg-primary focus:border-brand focus:outline-none"
              />
            </div>
          </div>
        ) : null}

        {/* STEP 6 — Review & Submit (NEVER displays password) */}
        {step === 6 ? (
          <div className="space-y-4">
            <div className="divide-y divide-border-subtle rounded-[var(--radius-lg)] border border-border-subtle bg-canvas p-4 text-sm">
              <div className="flex items-center justify-between py-2">
                <span className="text-fg-muted">Applicant</span>
                <span className="font-semibold text-fg-primary">
                  {fullName} ({email})
                </span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-fg-muted">Profession</span>
                <span className="font-semibold text-fg-primary">
                  {primaryProfession} · {yearsExperience} yrs
                </span>
              </div>
              <div className="flex items-start justify-between gap-4 py-2">
                <span className="text-fg-muted">Categories</span>
                <span className="text-right font-semibold text-fg-primary">
                  {serviceCategories.join(", ")}
                </span>
              </div>
              <div className="flex items-start justify-between gap-4 py-2">
                <span className="text-fg-muted">Sylhet Areas</span>
                <span className="text-right font-semibold text-fg-primary">
                  {workingAreas.join(", ")}
                </span>
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-fg-secondary">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-default accent-[#059669]"
              />
              <BilingualText tKey="auth.acceptTermsLabel" bothLayout="inline" />
            </label>
          </div>
        ) : null}
      </div>

      {/* Navigation Buttons */}
      <div className="mt-7 flex items-center justify-between gap-3 border-t border-border-subtle pt-5">
        {step > (accountCreated ? 2 : 1) ? (
          <button
            type="button"
            onClick={() => {
              setErrorMsg(null);
              setStep((prev) => prev - 1);
            }}
            disabled={submitting}
            className={buttonClasses({ variant: "outline", size: "md", className: "min-h-11" })}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </button>
        ) : (
          <Link
            href="/login/provider"
            className="text-xs font-semibold text-fg-secondary hover:text-brand hover:underline"
          >
            <BilingualText tKey="auth.login" bothLayout="inline" />
          </Link>
        )}

        {step < 6 ? (
          <button
            type="button"
            onClick={handleNext}
            disabled={submitting}
            className={cn(
              buttonClasses({ size: "md", className: "min-h-11 px-6" }),
              "from-[#059669] to-[#047857] hover:from-[#047857] hover:to-[#065F46]",
            )}
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : null}
            <BilingualText tKey="auth.continue" bothLayout="primary-only" />
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleFinalSubmit}
            disabled={submitting}
            className={cn(
              buttonClasses({ size: "md", className: "min-h-11 px-6" }),
              "from-[#059669] to-[#047857] hover:from-[#047857] hover:to-[#065F46]",
            )}
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Submit Application</span>
          </button>
        )}
      </div>
    </div>
  );
}
