"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Info,
  User,
  Wrench,
} from "@phosphor-icons/react";
import { BDPhoneInput } from "@/components/auth/bd-phone-input";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Badge,
  Button,
  Checkbox,
  Input,
  LinkButton,
  Select,
  useToast,
} from "@/components/ui";
import {
  DEFAULT_AREA_ID,
  DEFAULT_CITY_ID,
  getAreasByCity,
} from "@/data/mock-areas";
import { MOCK_SERVICE_CATEGORIES } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import { formatBDPhoneDisplay, isValidBDPhone } from "@/lib/phone";

export function TechnicianOnboardingForm() {
  const { locale, pick } = useLanguage();
  const { toast } = useToast();
  const [step, setStep] = React.useState<1 | 2 | 3>(1);

  // Step 1: Identity & Sample Sylhet Areas
  const [fullName, setFullName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [nidDemoCode, setNidDemoCode] = React.useState("");
  const [selectedZones, setSelectedZones] = React.useState<string[]>([
    DEFAULT_AREA_ID,
  ]);

  // Step 2: Trade & Readiness
  const [primaryTrade, setPrimaryTrade] = React.useState("ac-repair");
  const [experience, setExperience] = React.useState("3-5");
  const [schedule, setSchedule] = React.useState("full-week");
  const [ownsTools, setOwnsTools] = React.useState(true);
  const [speaksBanglaEnglish, setSpeaksBanglaEnglish] = React.useState(true);

  // Step 3: Standards & Acknowledgement
  const [acceptStandards, setAcceptStandards] = React.useState(false);
  const [acceptTerms, setAcceptTerms] = React.useState(false);

  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [loading, setLoading] = React.useState(false);
  const [applicantRef, setApplicantRef] = React.useState<string | null>(null);

  const sylhetAreas = React.useMemo(
    () => getAreasByCity(DEFAULT_CITY_ID),
    [],
  );

  const tradeOptions = React.useMemo(
    () =>
      MOCK_SERVICE_CATEGORIES.map((cat) => ({
        value: cat.slug,
        label:
          locale === "bn"
            ? `${cat.nameBn} (${cat.name})`
            : `${cat.name} (${cat.nameBn})`,
      })),
    [locale],
  );

  const experienceOptions = React.useMemo(
    () => [
      { value: "1-2", label: pick("1 – 2 years field experience", "১ – ২ বছরের কাজের অভিজ্ঞতা") },
      { value: "3-5", label: pick("3 – 5 years field experience", "৩ – ৫ বছরের কাজের অভিজ্ঞতা") },
      { value: "6-10", label: pick("6 – 10 years field experience", "৬ – ১০ বছরের কাজের অভিজ্ঞতা") },
      { value: "10+", label: pick("10+ years senior specialist", "১০+ বছরের অভিজ্ঞ টেকনিশিয়ান") },
    ],
    [pick],
  );

  const scheduleOptions = React.useMemo(
    () => [
      { value: "full-week", label: pick("Full week (Sat – Thu, 8 AM – 9 PM)", "সপ্তাহজুড়ে (শনি – বৃহস্পতি, সকাল ৮টা – রাত ৯টা)") },
      { value: "daytime", label: pick("Daytime shifts (8 AM – 5 PM)", "দিনের শিফট (সকাল ৮টা – বিকেল ৫টা)") },
      { value: "flexible", label: pick("Flexible / scheduled slots", "ফ্লেক্সিবল / নির্ধারিত স্লট") },
    ],
    [pick],
  );

  const onboardingStages = React.useMemo(
    () => [
      {
        title: pick("Application received (Demo)", "আবেদন গৃহীত হয়েছে (ডেমো)"),
        detail: pick(
          "Your trade profile and preferred Sylhet sample areas are recorded for preview.",
          "আপনার কাজের বিভাগ ও সিলেটের পছন্দের নমুনা এলাকাগুলো প্রিভিউতে রেকর্ড হয়েছে।",
        ),
        done: true,
      },
      {
        title: pick("Coordination phone screening", "ফোনে প্রাথমিক আলোচনা"),
        detail: pick(
          "Nearfix operations reviews your field experience and standard tool readiness.",
          "Nearfix অপারেশনস আপনার কাজের অভিজ্ঞতা ও যন্ত্রপাতির প্রস্তুতি যাচাই করবে।",
        ),
        done: false,
      },
      {
        title: pick("In-person trade & ID review", "সাক্ষাতে দক্ষতা ও পরিচয় যাচাই"),
        detail: pick(
          "Practical skill check and document review coordinated at the Sylhet desk.",
          "সিলেট কোঅর্ডিনেশন ডেস্কে হাতে-কলমে দক্ষতা ও কাগজপত্র পর্যালোচনা।",
        ),
        done: false,
      },
      {
        title: pick("Provider portal activation", "প্রোভাইডার পোর্টাল চালু"),
        detail: pick(
          "Assigned scheduled visits in Sylhet with clear scope notes beforehand.",
          "কাজের স্পষ্ট বিবরণসহ সিলেটের নির্ধারিত ভিজিট পরিচালনা শুরু।",
        ),
        done: false,
      },
    ],
    [pick],
  );

  const toggleZone = (areaId: string) => {
    setSelectedZones((prev) =>
      prev.includes(areaId)
        ? prev.filter((id) => id !== areaId)
        : [...prev, areaId],
    );
    if (errors.zones) setErrors((e) => ({ ...e, zones: "" }));
  };

  const validateStep1 = (): boolean => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      next.fullName = pick("Enter your full name.", "আপনার পূর্ণ নাম লিখুন।");
    }
    if (!isValidBDPhone(phone)) {
      next.phone = pick(
        "Enter a valid 11-digit Bangladesh mobile number.",
        "সঠিক ১১-সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন।",
      );
    }
    if (selectedZones.length === 0) {
      next.zones = pick(
        "Select at least one Sylhet sample area you prefer.",
        "কমপক্ষে একটি সিলেটের নমুনা এলাকা নির্বাচন করুন।",
      );
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    setErrors({});
    setStep((prev) => (prev < 3 ? ((prev + 1) as 1 | 2 | 3) : prev));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!acceptStandards) {
      next.standards = pick(
        "Acknowledge Nearfix's punctuality, scope-clarity, and tidy-workspace standards.",
        "সময়ানুবর্তিতা, স্বচ্ছ মূল্য ও পরিচ্ছন্ন কাজের মানদণ্ডে সম্মতি দিন।",
      );
    }
    if (!acceptTerms) {
      next.terms = pick(
        "Accept the Terms of Service and Privacy Policy.",
        "ব্যবহারের শর্তাবলি ও গোপনীয়তা নীতিতে সম্মতি দিন।",
      );
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      const ref = `NF-PROV-${Math.floor(1000 + Math.random() * 9000)}`;
      setApplicantRef(ref);
      toast({
        title: pick(
          `Demo application ${ref} recorded`,
          `ডেমো আবেদন ${ref} সংরক্ষিত হয়েছে`,
        ),
        description: pick(
          "Frontend onboarding prototype only — no personal data was submitted.",
          "কেবল ফ্রন্টএন্ড অনবোর্ডিং প্রোটোটাইপ — কোনো ব্যক্তিগত তথ্য পাঠানো হয়নি।",
        ),
        variant: "success",
      });
    }, 600);
  };

  if (applicantRef) {
    const matchedCat = MOCK_SERVICE_CATEGORIES.find(
      (c) => c.slug === primaryTrade,
    );
    const chosenTradeLabel = matchedCat
      ? locale === "bn"
        ? matchedCat.nameBn
        : matchedCat.name
      : primaryTrade;

    return (
      <div className="space-y-6 py-2">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-5">
          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-success-border bg-success-bg text-success-fg">
              <CheckCircle size={22} weight="fill" aria-hidden={true} />
            </span>
            <div>
              <Badge variant="success" dot>
                {pick("Application received (Demo)", "আবেদন গৃহীত (ডেমো)")}
              </Badge>
              <h1 className="mt-2 font-display text-2xl font-medium text-fg-primary sm:text-3xl">
                {pick(
                  `Thank you for applying, ${fullName}`,
                  `আবেদনের জন্য ধন্যবাদ, ${fullName}`,
                )}
              </h1>
              <p className="mt-1 text-xs text-fg-secondary">
                {chosenTradeLabel} · {formatBDPhoneDisplay(phone)} ·{" "}
                {selectedZones.length}{" "}
                {pick(
                  selectedZones.length === 1 ? "Sylhet area" : "Sylhet areas",
                  "টি সিলেটের এলাকা",
                )}
              </p>
            </div>
          </div>

          <div className="rounded-[var(--radius-md)] border border-border-default bg-subtle px-3.5 py-2">
            <span className="block text-[11px] text-fg-muted">
              {pick("Demo Applicant ID", "ডেমো আবেদন আইডি")}
            </span>
            <span className="font-mono text-sm font-semibold text-fg-primary">
              {applicantRef}
            </span>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-fg-primary">
            {pick("Onboarding review stages", "আবেদন পর্যালোচনার ধাপ")}
          </h2>
          <ol className="mt-3.5 space-y-3.5">
            {onboardingStages.map((stage, idx) => (
              <li key={stage.title} className="flex items-start gap-3">
                <span
                  className={cn(
                    "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-medium",
                    stage.done
                      ? "bg-brand text-on-brand"
                      : "border border-border-default bg-subtle text-fg-muted",
                  )}
                >
                  {idx + 1}
                </span>
                <div>
                  <p className="text-sm font-medium text-fg-primary">
                    {stage.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-fg-secondary">
                    {stage.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-wrap gap-3 border-t border-border-subtle pt-5">
          <LinkButton href="/login/provider" variant="outline" size="md">
            {pick("Go to Provider Login", "প্রোভাইডার লগইনে যান")}
          </LinkButton>
          <Button
            variant="ghost"
            size="md"
            onClick={() => {
              setApplicantRef(null);
              setStep(1);
            }}
          >
            {pick(
              "Submit another demo application",
              "আরেকটি ডেমো আবেদন করুন",
            )}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-role-provider-border bg-role-provider-bg px-2.5 py-0.5 text-xs font-semibold text-role-provider-fg">
            {pick("Provider Application", "প্রোভাইডার আবেদন")}
          </span>
          <Badge variant="neutral">
            {pick(`Step ${step} of 3`, `ধাপ ${step} / ৩`)}
          </Badge>
        </div>
        <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-fg-primary">
          {pick(
            "Apply as a Nearfix provider in Sylhet",
            "সিলেটে Nearfix প্রোভাইডার হিসেবে আবেদন করুন",
          )}
        </h1>
        <p className="mt-1.5 text-sm text-fg-secondary">
          {pick(
            "Submit your trade background and sample Sylhet neighborhood preferences.",
            "আপনার কাজের অভিজ্ঞতা এবং সিলেটের পছন্দের নমুনা এলাকা নির্বাচন করে আবেদন করুন।",
          )}
        </p>
      </div>

      {/* Compact 3-Step Indicator */}
      <ol className="grid grid-cols-3 gap-2">
        {[
          { num: 1, label: pick("1. Profile & areas", "১. তথ্য ও এলাকা") },
          { num: 2, label: pick("2. Trade & tools", "২. কাজ ও সরঞ্জাম") },
          { num: 3, label: pick("3. Standards", "৩. নীতিমালা") },
        ].map((item) => (
          <li
            key={item.num}
            aria-current={step === item.num ? "step" : undefined}
            className={cn(
              "border-t-2 pt-2 text-xs font-medium",
              step === item.num
                ? "border-brand text-fg-primary"
                : step > item.num
                  ? "border-brand/50 text-fg-secondary"
                  : "border-border-subtle text-fg-muted",
            )}
          >
            {item.label}
          </li>
        ))}
      </ol>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {step === 1 ? (
          <div className="space-y-4">
            <Input
              id="tech-name"
              label={pick("Full name", "পূর্ণ নাম")}
              placeholder={pick("e.g., Kamal Hossain", "যেমন: কামাল হোসেন")}
              required
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((p) => ({ ...p, fullName: "" }));
              }}
              error={errors.fullName}
              leftAdornment={<User size={16} aria-hidden={true} />}
            />

            <BDPhoneInput
              id="tech-phone"
              label={pick(
                "Active Bangladesh mobile number",
                "সচল বাংলাদেশি মোবাইল নম্বর",
              )}
              hint={pick(
                "Enter an 11-digit BD number (013–019), e.g. 01711-234567.",
                "১১-সংখ্যার বাংলাদেশি নম্বর দিন, যেমন 01711-234567।",
              )}
              value={phone}
              onChange={(val) => {
                setPhone(val);
                if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
              }}
              error={errors.phone}
              required
            />

            <Input
              id="tech-nid-demo"
              label={pick(
                "NID format preview (optional · demo only)",
                "এনআইডি ফরম্যাট প্রিভিউ (ঐচ্ছিক · কেবল ডেমো)",
              )}
              placeholder={pick(
                "e.g., DEMO-0000 (do not enter real NID)",
                "যেমন: DEMO-0000 (আসল এনআইডি নম্বর দেবেন না)",
              )}
              value={nidDemoCode}
              onChange={(e) => setNidDemoCode(e.target.value)}
              hint={pick(
                "Prototype field only — identity verification is reviewed separately during production onboarding.",
                "কেবল প্রোটোটাইপ ফিল্ড — প্রোডাকশনে পরিচয়পত্র আলাদাভাবে যাচাই করা হবে।",
              )}
            />

            <fieldset className="space-y-2 pt-1">
              <legend className="text-sm font-medium text-fg-primary">
                {pick(
                  "Preferred Sylhet areas (sample options)",
                  "পছন্দের সিলেটের এলাকা (নমুনা)",
                )}
                <span className="ml-1 text-danger-fg" aria-hidden="true">
                  *
                </span>
              </legend>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {sylhetAreas.map((area) => (
                  <Checkbox
                    key={area.id}
                    label={locale === "bn" ? area.nameBn : area.name}
                    checked={selectedZones.includes(area.id)}
                    onCheckedChange={() => toggleZone(area.id)}
                  />
                ))}
              </div>
              {errors.zones ? (
                <p role="alert" className="text-xs text-danger-fg">
                  {errors.zones}
                </p>
              ) : null}
            </fieldset>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-4">
            <Select
              id="tech-trade"
              label={pick("Primary service category", "প্রধান কাজের বিভাগ")}
              value={primaryTrade}
              onValueChange={setPrimaryTrade}
              options={tradeOptions}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Select
                id="tech-exp"
                label={pick("Field experience", "কাজের অভিজ্ঞতা")}
                value={experience}
                onValueChange={setExperience}
                options={experienceOptions}
              />

              <Select
                id="tech-schedule"
                label={pick("Schedule preference", "কাজের সময়সূচি")}
                value={schedule}
                onValueChange={setSchedule}
                options={scheduleOptions}
              />
            </div>

            <div className="space-y-3 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/50 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-fg-primary">
                <Wrench size={15} className="text-brand" aria-hidden={true} />
                <span>{pick("Field readiness", "কাজের প্রস্তুতি")}</span>
              </div>
              <Checkbox
                label={pick(
                  "I carry standard diagnostic and repair hand tools for my trade",
                  "আমার কাজের জন্য প্রয়োজনীয় প্রাথমিক যন্ত্রপাতি সাথে থাকে",
                )}
                checked={ownsTools}
                onCheckedChange={(v) => setOwnsTools(v === true)}
              />
              <Checkbox
                label={pick(
                  "Comfortable communicating clearly in Bangla (and basic English for booking notes)",
                  "বাংলায় স্পষ্টভাবে এবং বুকিং নোটের জন্য মৌলিক ইংরেজিতে যোগাযোগে স্বাচ্ছন্দ্যবোধ করি",
                )}
                checked={speaksBanglaEnglish}
                onCheckedChange={(v) => setSpeaksBanglaEnglish(v === true)}
              />
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-4">
            <div className="rounded-[var(--radius-md)] border border-border-subtle bg-subtle/60 p-4 text-xs leading-relaxed text-fg-secondary">
              <div className="flex items-center gap-2 text-sm font-semibold text-fg-primary">
                <Info size={16} className="text-brand" aria-hidden={true} />
                <span>
                  {pick(
                    "Nearfix Sylhet service expectations",
                    "Nearfix সিলেটের সার্ভিস মানদণ্ড",
                  )}
                </span>
              </div>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-4">
                <li>
                  {pick(
                    "Coordinate arrival clearly ahead of the agreed Sylhet visit window.",
                    "নির্ধারিত সময়ের আগে সিলেটের গ্রাহকের সাথে যোগাযোগ করে উপস্থিতি নিশ্চিত করা।",
                  )}
                </li>
                <li>
                  {pick(
                    "Inspect the task on site and confirm labor or spare-part costs before starting work.",
                    "কাজ শুরুর আগে ঘটনাস্থলে দেখে শ্রমমূল্য ও যন্ত্রাংশের খরচ গ্রাহকের সাথে নিশ্চিত করা।",
                  )}
                </li>
                <li>
                  {pick(
                    "Protect household surfaces and leave the workspace neat upon completion.",
                    "বাসার আসবাব ও মেঝে সুরক্ষিত রেখে কাজ শেষে জায়গাটি পরিষ্কার রাখা।",
                  )}
                </li>
              </ul>
            </div>

            <Checkbox
              id="tech-standards"
              label={pick(
                "I agree to follow Nearfix's punctuality, scope-clarity, and clean-workspace standards",
                "আমি সময়ানুবর্তিতা, স্বচ্ছ মূল্য ও পরিচ্ছন্ন কাজের মানদণ্ড মেনে চলতে সম্মত",
              )}
              checked={acceptStandards}
              onCheckedChange={(v) => {
                setAcceptStandards(v === true);
                if (errors.standards)
                  setErrors((p) => ({ ...p, standards: "" }));
              }}
              error={errors.standards}
              required
            />

            <Checkbox
              id="tech-terms"
              label={pick(
                "I accept Nearfix's Terms of Service and Privacy Policy (Prototype)",
                "আমি Nearfix-এর শর্তাবলি ও গোপনীয়তা নীতিতে সম্মত (প্রোটোটাইপ)",
              )}
              description={pick(
                "Simulated onboarding submission — no real personal data is stored.",
                "সিমুলেটেড আবেদন — কোনো ব্যক্তিগত তথ্য সংরক্ষণ করা হয় না।",
              )}
              checked={acceptTerms}
              onCheckedChange={(v) => {
                setAcceptTerms(v === true);
                if (errors.terms) setErrors((p) => ({ ...p, terms: "" }));
              }}
              error={errors.terms}
              required
            />
          </div>
        ) : null}

        {/* Navigation Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-border-subtle pt-5">
          {step > 1 ? (
            <Button
              variant="outline"
              size="md"
              disabled={loading}
              leftIcon={<ArrowLeft size={15} aria-hidden={true} />}
              onClick={() => {
                setErrors({});
                setStep((prev) =>
                  prev > 1 ? ((prev - 1) as 1 | 2 | 3) : prev,
                );
              }}
            >
              {pick("Previous", "পূর্ববর্তী")}
            </Button>
          ) : (
            <Link
              href="/login/provider"
              className="text-xs font-medium text-role-provider-fg hover:underline"
            >
              {pick("Already registered? Provider Login", "ইতিমধ্যে যুক্ত? প্রোভাইডার লগইন")}
            </Link>
          )}

          {step < 3 ? (
            <Button
              size="md"
              rightIcon={<ArrowRight size={15} aria-hidden={true} />}
              onClick={handleNext}
            >
              {pick("Next step", "পরবর্তী ধাপ")}
            </Button>
          ) : (
            <Button type="submit" size="md" loading={loading}>
              {loading
                ? pick("Submitting demo...", "জমা হচ্ছে (ডেমো)...")
                : pick("Submit application", "আবেদন জমা দিন")}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
