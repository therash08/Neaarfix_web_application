"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Info,
  MapPin,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useDemoMarketplace } from "@/components/demo/demo-marketplace-provider";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { Button, Input, LinkButton, Select, Textarea } from "@/components/ui";
import {
  MOCK_SERVICE_AREAS,
  OTHER_SYLHET_AREA_ID,
} from "@/data/mock-areas";
import {
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";
import { STANDARD_INSPECTION_FEE_BDT } from "@/data/service-pricing";
import { cn } from "@/lib/cn";
import {
  createDemoBooking,
  formatScheduledDateLabel,
  generateUpcomingDhakaDates,
  getAvailableDhakaTimeSlots,
  getFirstValidDhakaDateAndSlot,
  getStatusLabel,
  type DemoBookingRecord,
} from "@/lib/demo-bookings";
import {
  formatBDT,
  formatDurationMinutes,
  formatLocalizedNumber,
} from "@/lib/format";
import {
  calculateDemoBookingPrice,
  formatDemoPriceSummary,
  formatPriceBreakdownTotal,
  formatQuantityLabel,
  sanitizeBookingQuantity,
} from "@/lib/pricing";
import { searchServices } from "@/lib/search";
import type { ServiceCategorySlug, ServiceItem } from "@/types/domain";

const QUICK_NOTES_EN = [
  "Unit runs but performance is weak",
  "Intermittent issue once or twice a day",
  "Leaking or dripping during normal use",
  "Unusual noise or vibration",
];

const QUICK_NOTES_BN = [
  "যন্ত্র চলে কিন্তু কাজ ঠিকমতো করে না",
  "দিনে এক-দুবার সমস্যা দেখা দেয়",
  "ব্যবহারের সময় পানি পড়ে বা লিক হয়",
  "অস্বাভাবিক শব্দ বা কাঁপুনি হচ্ছে",
];

export const CONFIRMED_BOOKING_STORAGE_KEY = "nearfix-confirmed-booking-demo";

type BookingStep = 1 | 2 | 3;

export function BookingFlowClient() {
  const searchParams = useSearchParams();
  const { mode, locale, pick } = useLanguage();
  const prefersReduced = useReducedMotion();
  const { user } = useAuth();
  const { createBooking } = useDemoMarketplace();
  const {
    selectedAreaId,
    setSelectedAreaId,
    customAreaText,
    setCustomAreaText,
  } = usePublicShell();

  const serviceSlugParam = searchParams.get("service");
  const categoryParam = searchParams.get("category");
  const variantParam = searchParams.get("variant");
  const qtyParam = Number(searchParams.get("qty") ?? "1");
  const areaParam = searchParams.get("area");

  const initialService = React.useMemo<ServiceItem>(() => {
    if (serviceSlugParam) {
      const bySlug = MOCK_SAMPLE_SERVICES.find(
        (s) => s.slug === serviceSlugParam,
      );
      if (bySlug) return bySlug;
    }
    if (categoryParam) {
      const byCat = MOCK_SAMPLE_SERVICES.find(
        (s) => s.category === categoryParam,
      );
      if (byCat) return byCat;
    }
    return (
      MOCK_SAMPLE_SERVICES.find((s) => s.slug === "ac-basic-servicing") ??
      MOCK_SAMPLE_SERVICES[0]
    );
  }, [serviceSlugParam, categoryParam]);

  const initialSchedule = React.useMemo(() => getFirstValidDhakaDateAndSlot(), []);

  const [step, setStep] = React.useState<BookingStep>(1);
  const [selectedServiceId, setSelectedServiceId] = React.useState(
    initialService.id,
  );
  const [serviceSearch, setServiceSearch] = React.useState("");
  const [showServicePicker, setShowServicePicker] = React.useState(false);

  const [selectedVariantSlug, setSelectedVariantSlug] = React.useState<string>(
    variantParam ?? initialService.variants?.[0]?.slug ?? "",
  );
  const [visitMode, setVisitMode] = React.useState<"standard" | "inspection">(
    "standard",
  );
  const [quantity, setQuantity] = React.useState<number>(
    sanitizeBookingQuantity(qtyParam),
  );
  const [notes, setNotes] = React.useState("");

  // Step 2: Location & Schedule
  const [areaId, setAreaId] = React.useState<string>(() => {
    if (areaParam && MOCK_SERVICE_AREAS.some((a) => a.id === areaParam)) {
      return areaParam;
    }
    return selectedAreaId;
  });
  const [manualAreaLabel, setManualAreaLabel] = React.useState(customAreaText);
  const [address, setAddress] = React.useState("");
  const [landmark, setLandmark] = React.useState("");
  const [scheduledDate, setScheduledDate] = React.useState(
    initialSchedule.dateStr,
  );
  const [slotId, setSlotId] = React.useState(initialSchedule.slot.id);
  const [contactName, setContactName] = React.useState("");
  const [contactPhone, setContactPhone] = React.useState("");

  // Validation & Submission
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [confirmedBooking, setConfirmedBooking] =
    React.useState<DemoBookingRecord | null>(null);
  const submitGuardRef = React.useRef(false);

  // Sync area from navbar selector if user hasn't customized it yet
  React.useEffect(() => {
    if (!areaParam && selectedAreaId) {
      setAreaId(selectedAreaId);
    }
  }, [selectedAreaId, areaParam]);

  const service = React.useMemo(
    () =>
      MOCK_SAMPLE_SERVICES.find((s) => s.id === selectedServiceId) ??
      initialService,
    [selectedServiceId, initialService],
  );

  const selectedVariant = React.useMemo(
    () =>
      service.variants?.find((v) => v.slug === selectedVariantSlug) ?? null,
    [service, selectedVariantSlug],
  );

  const categoryLookup = React.useMemo(() => {
    const map = new Map<ServiceCategorySlug, { en: string; bn: string }>();
    for (const c of MOCK_SERVICE_CATEGORIES) {
      map.set(c.slug, { en: c.name, bn: c.nameBn });
    }
    return map;
  }, []);

  const pickerResults = React.useMemo(
    () =>
      searchServices(MOCK_SAMPLE_SERVICES, serviceSearch, categoryLookup, 8).map(
        (h) => h.service,
      ),
    [serviceSearch, categoryLookup],
  );

  const upcomingDates = React.useMemo(() => generateUpcomingDhakaDates(7), []);
  const timeSlots = React.useMemo(
    () => getAvailableDhakaTimeSlots(scheduledDate),
    [scheduledDate],
  );

  // Ensure selected slot stays valid when user switches date
  React.useEffect(() => {
    const current = timeSlots.find((s) => s.id === slotId);
    if (!current || !current.available) {
      const firstOpen = timeSlots.find((s) => s.available);
      if (firstOpen) setSlotId(firstOpen.id);
    }
  }, [timeSlots, slotId]);

  const activeSlot =
    timeSlots.find((s) => s.id === slotId && s.available) ??
    timeSlots.find((s) => s.available) ??
    timeSlots[0];

  const activeArea =
    MOCK_SERVICE_AREAS.find((a) => a.id === areaId) ?? MOCK_SERVICE_AREAS[0];
  const isManualArea = activeArea.id === OTHER_SYLHET_AREA_ID;
  const displayAreaName =
    isManualArea && manualAreaLabel.trim()
      ? manualAreaLabel.trim()
      : mode === "bn"
        ? activeArea.nameBn
        : activeArea.name;

  const breakdown = React.useMemo(
    () =>
      calculateDemoBookingPrice({
        service,
        quantity,
        visitMode,
        variant: selectedVariant,
      }),
    [service, quantity, visitMode, selectedVariant],
  );

  const areaOptions = React.useMemo(
    () =>
      MOCK_SERVICE_AREAS.map((a) => ({
        value: a.id,
        label:
          mode === "bn"
            ? `${a.nameBn}${a.wardVerified && a.wardNumber ? ` (ওয়ার্ড ${formatLocalizedNumber(a.wardNumber, "bn")})` : ""}`
            : `${a.name}${a.wardVerified && a.wardNumber ? ` (Ward ${a.wardNumber})` : ""}`,
      })),
    [mode],
  );

  const stepsMeta: Array<{ num: BookingStep; en: string; bn: string }> = [
    { num: 1, en: "Service Details", bn: "সেবার বিবরণ" },
    { num: 2, en: "Location & Schedule", bn: "এলাকা ও সময়" },
    { num: 3, en: "Review & Confirm", bn: "পর্যালোচনা ও নিশ্চিতকরণ" },
  ];

  const validateStep2 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (isManualArea && manualAreaLabel.trim().length < 2) {
      nextErrors.manualArea = pick(
        "Please enter your Sylhet neighborhood name.",
        "অনুগ্রহ করে আপনার এলাকার নাম লিখুন।",
      );
    }
    if (address.trim().length < 5) {
      nextErrors.address = pick(
        "Please enter a house, road, or flat address (demo address is fine).",
        "অনুগ্রহ করে বাসা, রোড বা ফ্ল্যাট ঠিকানা লিখুন (ডেমো ঠিকানাও চলবে)।",
      );
    }
    if (!activeSlot?.available) {
      nextErrors.slot = pick(
        "Please select an available future time slot.",
        "অনুগ্রহ করে একটি উপলব্ধ ভবিষ্যৎ সময় নির্বাচন করুন।",
      );
    }
    if (contactName.trim().length < 2) {
      nextErrors.contactName = pick(
        "Please enter a name (or tap Fill sample info).",
        "অনুগ্রহ করে একটি নাম লিখুন (অথবা নমুনা তথ্য ব্যবহার করুন)।",
      );
    }
    const cleanPhone = contactPhone.replace(/[\s-]/g, "");
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanPhone)) {
      nextErrors.contactPhone = pick(
        "Enter a valid BD mobile format (e.g. 01700000000).",
        "সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01700000000)।",
      );
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleGoNext = () => {
    if (step === 1) {
      setErrors({});
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (step === 2) {
      if (validateStep2()) {
        // Sync selected Sylhet area back to global Navbar selector
        if (isManualArea && manualAreaLabel.trim()) {
          setCustomAreaText(manualAreaLabel.trim());
        }
        setSelectedAreaId(areaId);
        setStep(3);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  const handleConfirmBooking = () => {
    if (submitGuardRef.current || isSubmitting) return;
    if (!validateStep2()) {
      setStep(2);
      return;
    }
    submitGuardRef.current = true;
    setIsSubmitting(true);

    window.setTimeout(() => {
      const areaNameEn =
        isManualArea && manualAreaLabel.trim()
          ? manualAreaLabel.trim()
          : activeArea.name;
      const areaNameBn =
        isManualArea && manualAreaLabel.trim()
          ? manualAreaLabel.trim()
          : activeArea.nameBn;

      // Save into the centralized shared DemoMarketplace (visible to Customer, Provider, and Admin)
      const sharedRes = createBooking({
        customerId: user?.id ?? "demo-customer-001",
        customerName: contactName.trim(),
        customerPhone: contactPhone.trim(),
        serviceId: service.id,
        serviceSlug: service.slug,
        serviceTitleEn: service.title,
        serviceTitleBn: service.titleBn,
        categorySlug: service.category,
        variantSlug: selectedVariant?.slug ?? null,
        variantNameEn: selectedVariant?.name ?? null,
        variantNameBn: selectedVariant?.nameBn ?? null,
        visitMode,
        quantity: breakdown.quantity,
        isQuoteOnly: breakdown.isQuoteOnly,
        estimatedMinBDT: breakdown.minTotalBDT,
        estimatedMaxBDT: breakdown.maxTotalBDT,
        estimatedDurationMinutes: breakdown.estimatedDurationMinutes,
        areaId: activeArea.id,
        areaNameEn,
        areaNameBn,
        customAreaLabel: isManualArea ? manualAreaLabel.trim() : undefined,
        address: address.trim(),
        landmark: landmark.trim() || undefined,
        notes: notes.trim() || undefined,
        scheduledDate,
        slotId: activeSlot.id,
        slotLabelEn: activeSlot.labelEn,
        slotLabelBn: activeSlot.labelBn,
      });

      const saved = createDemoBooking({
        serviceId: service.id,
        serviceSlug: service.slug,
        serviceTitleEn: service.title,
        serviceTitleBn: service.titleBn,
        categorySlug: service.category,
        variantSlug: selectedVariant?.slug ?? null,
        variantNameEn: selectedVariant?.name ?? null,
        variantNameBn: selectedVariant?.nameBn ?? null,
        visitMode,
        quantity: breakdown.quantity,
        isQuoteOnly: breakdown.isQuoteOnly,
        estimatedMinBDT: breakdown.minTotalBDT,
        estimatedMaxBDT: breakdown.maxTotalBDT,
        inspectionFeeIncluded: breakdown.inspectionFeeIncluded,
        estimatedDurationMinutes: breakdown.estimatedDurationMinutes,
        areaId: activeArea.id,
        areaNameEn,
        areaNameBn,
        customAreaLabel: isManualArea ? manualAreaLabel.trim() : undefined,
        address: address.trim(),
        landmark: landmark.trim() || undefined,
        notes: notes.trim() || undefined,
        scheduledDate,
        slotId: activeSlot.id,
        slotLabelEn: activeSlot.labelEn,
        slotLabelBn: activeSlot.labelBn,
        contactName: contactName.trim(),
        contactPhone: contactPhone.trim(),
        paymentLabelEn: "Pay after service — Demo only",
        paymentLabelBn: "সেবার পর পেমেন্ট — শুধুমাত্র ডেমো",
      });

      // Align confirmation reference with the shared marketplace record ID
      setConfirmedBooking(
        sharedRes.createdId ? { ...saved, id: sharedRes.createdId } : saved,
      );
      setIsSubmitting(false);
      submitGuardRef.current = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 320);
  };

  const handleSelectService = (svc: ServiceItem) => {
    setSelectedServiceId(svc.id);
    setSelectedVariantSlug(svc.variants?.[0]?.slug ?? "");
    setVisitMode("standard");
    setShowServicePicker(false);
    setServiceSearch("");
  };

  const fillSampleDemoInfo = () => {
    if (!address.trim()) {
      setAddress(
        mode === "bn"
          ? "বাসা ১২ (ডেমো), রোড ৪, ফ্ল্যাট ৩বি"
          : "House 12 (Demo), Road 4, Flat 3B",
      );
    }
    if (!landmark.trim()) {
      setLandmark(
        mode === "bn" ? "মসজিদ মোড়ের কাছে" : "Near central mosque point",
      );
    }
    if (!contactName.trim()) {
      setContactName(mode === "bn" ? "ডেমো গ্রাহক" : "Demo Customer");
    }
    if (!contactPhone.trim()) {
      setContactPhone("01700000000");
    }
    setErrors({});
  };

  // Success Confirmation View with Animated Checkmark (450–600ms)
  if (confirmedBooking) {
    return (
      <section
        aria-live="polite"
        className="mx-auto max-w-2xl rounded-[18px] border border-border-subtle bg-surface p-6 text-center shadow-[var(--shadow-sm)] sm:p-10"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
          <svg
            viewBox="0 0 52 52"
            className="h-10 w-10"
            fill="none"
            aria-hidden="true"
          >
            <motion.circle
              cx="26"
              cy="26"
              r="22"
              stroke="currentColor"
              strokeWidth="3"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M15 27.5l7.5 7.5L37 18.5"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={prefersReduced ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </div>

        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {getStatusLabel(confirmedBooking.status, locale)}
        </span>

        <h2
          lang={mode}
          className={cn(
            "mt-3 font-display text-2xl font-semibold text-fg-primary sm:text-3xl",
            mode === "bn" && "font-bangla",
          )}
        >
          {confirmedBooking.isQuoteOnly
            ? pick("Demo Quote Request Saved!", "ডেমো কোটেশন অনুরোধ সংরক্ষিত হয়েছে!")
            : pick("Demo Booking Confirmed!", "ডেমো বুকিং নিশ্চিত হয়েছে!")}
        </h2>

        <p className="mt-2 text-sm text-fg-secondary">
          {pick(
            "Saved locally in this browser as a frontend demonstration. No real technician has been dispatched and no payment was charged.",
            "এটি আপনার ব্রাউজারে লোকালি ডেমো হিসেবে সংরক্ষিত হয়েছে। কোনো বাস্তব টেকনিশিয়ান পাঠানো হয়নি বা কোনো টাকা নেওয়া হয়নি।",
          )}
        </p>

        <div className="mt-6 rounded-[12px] border border-border-subtle bg-canvas p-4 text-left sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
            <span className="text-xs font-medium text-fg-muted">
              {pick("Demo Booking Reference", "ডেমো বুকিং রেফারেন্স")}
            </span>
            <span className="font-mono text-base font-bold tracking-wide text-brand-button dark:text-brand-ink">
              {confirmedBooking.id}
            </span>
          </div>

          <dl className="mt-3 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-fg-muted">{pick("Service", "সেবা")}</dt>
              <dd className="font-semibold text-fg-primary">
                {mode === "bn"
                  ? confirmedBooking.serviceTitleBn
                  : confirmedBooking.serviceTitleEn}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-fg-muted">{pick("Estimate", "আনুমানিক মূল্য")}</dt>
              <dd className="font-semibold text-fg-primary">
                {confirmedBooking.isQuoteOnly ||
                confirmedBooking.estimatedMinBDT === null
                  ? pick("Confirmed after review", "পর্যালোচনার পর নির্ধারিত")
                  : confirmedBooking.estimatedMinBDT ===
                      confirmedBooking.estimatedMaxBDT
                    ? formatBDT(confirmedBooking.estimatedMinBDT, locale)
                    : `${formatBDT(confirmedBooking.estimatedMinBDT, locale)}–${formatBDT(confirmedBooking.estimatedMaxBDT!, locale)}`}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-fg-muted">{pick("Date & Slot", "তারিখ ও সময়")}</dt>
              <dd className="font-medium text-fg-primary">
                {formatScheduledDateLabel(confirmedBooking.scheduledDate, locale)}
                <br />
                <span className="text-xs text-fg-secondary">
                  {mode === "bn"
                    ? confirmedBooking.slotLabelBn
                    : confirmedBooking.slotLabelEn}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-fg-muted">{pick("Sylhet Area", "সিলেটের এলাকা")}</dt>
              <dd className="font-medium text-fg-primary">
                {mode === "bn"
                  ? confirmedBooking.areaNameBn
                  : confirmedBooking.areaNameEn}
                , Sylhet
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <LinkButton href="/bookings" size="lg" className="min-h-11">
            {pick("View My Bookings", "আমার বুকিং দেখুন")}
          </LinkButton>
          <LinkButton
            href="/services"
            variant="outline"
            size="lg"
            className="min-h-11"
          >
            {pick("Continue Browsing", "সেবা ব্রাউজ করুন")}
          </LinkButton>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Honest Demo Mode Banner */}
      <div
        role="note"
        className="flex items-start gap-2.5 rounded-[12px] border border-brand-border bg-pastel-blue/45 px-4 py-3 text-xs leading-relaxed text-fg-primary dark:bg-brand-wash/30"
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-button dark:text-brand-ink" aria-hidden="true" />
        <p className={cn(mode === "bn" && "font-bangla")}>
          <strong className="font-semibold">
            {pick("Demo Booking Mode:", "ডেমো বুকিং মোড:")}
          </strong>{" "}
          {pick(
            "Saved locally in this browser — no login required, no real payment collected, and no real technician dispatched. You can manage requests anytime in My Bookings.",
            "এটি ব্রাউজারে লোকালি সংরক্ষিত হয় — কোনো লগইন, আসল পেমেন্ট বা বাস্তব টেকনিশিয়ান ডিসপ্যাচ নেই। যেকোনো সময় 'আমার বুকিং' পেজে দেখতে পারবেন।",
          )}
        </p>
      </div>

      {/* 3-Step Progress Header */}
      <nav
        aria-label={pick("Booking progress", "বুকিং ধাপসমূহ")}
        className="rounded-[14px] border border-border-subtle bg-surface p-3 sm:p-4"
      >
        <ol className="grid grid-cols-3 gap-2">
          {stepsMeta.map((s) => {
            const isCurrent = step === s.num;
            const isDone = step > s.num;
            return (
              <li key={s.num}>
                <button
                  type="button"
                  disabled={s.num > step}
                  onClick={() => {
                    if (s.num < step) setStep(s.num);
                  }}
                  className={cn(
                    "flex w-full items-center justify-center gap-2 rounded-[10px] px-2 py-2.5 text-center text-xs font-semibold transition-colors sm:justify-start sm:px-3",
                    isCurrent
                      ? "bg-brand-button text-on-brand shadow-[var(--shadow-xs)]"
                      : isDone
                        ? "cursor-pointer bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300"
                        : "cursor-not-allowed bg-subtle/60 text-fg-muted",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                      isCurrent
                        ? "bg-white/22 text-white"
                        : isDone
                          ? "bg-emerald-600 text-white"
                          : "bg-border-default text-fg-secondary",
                    )}
                  >
                    {isDone ? (
                      <Check className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      formatLocalizedNumber(s.num, locale)
                    )}
                  </span>
                  <span className="hidden truncate sm:inline">
                    {mode === "bn" ? s.bn : s.en}
                  </span>
                  <span className="truncate sm:hidden">
                    {mode === "bn" ? s.bn.split(" ")[0] : s.en.split(" ")[0]}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Main Layout: Active Step (8 cols) + Sticky Summary (4 cols) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-6 lg:col-span-8">
          {/* STEP 1: Service Details */}
          {step === 1 ? (
            <section className="space-y-6 rounded-[16px] border border-border-subtle bg-surface p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-button dark:text-brand-ink">
                    {pick("Step 1 of 3", "ধাপ ১ / ৩")}
                  </p>
                  <h2
                    lang={mode}
                    className={cn(
                      "mt-0.5 text-xl font-semibold text-fg-primary",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    {pick("Confirm Service Details", "সেবার বিবরণ নিশ্চিত করুন")}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowServicePicker((v) => !v)}
                  className="cursor-pointer rounded-[8px] border border-border-default bg-canvas px-3 py-1.5 text-xs font-semibold text-fg-primary transition-colors hover:border-brand hover:text-brand"
                >
                  {showServicePicker
                    ? pick("Close list", "তালিকা বন্ধ করুন")
                    : pick("Change service", "সেবা পরিবর্তন করুন")}
                </button>
              </div>

              {/* Quick Service Switcher */}
              {showServicePicker ? (
                <div className="space-y-3 rounded-[12px] border border-border-default bg-canvas p-3.5">
                  <div className="relative flex items-center">
                    <Search className="pointer-events-none absolute left-3 h-4 w-4 text-fg-muted" />
                    <input
                      type="text"
                      value={serviceSearch}
                      onChange={(e) => setServiceSearch(e.target.value)}
                      placeholder={pick(
                        "Search service (English, বাংলা, Banglish)...",
                        "সেবা খুঁজুন (ইংরেজি, বাংলা, বাংলিশ)...",
                      )}
                      className="h-10 w-full rounded-[9px] border border-border-subtle bg-surface pl-9 pr-3 text-sm text-fg-primary focus:border-brand focus:outline-none"
                    />
                  </div>
                  <div className="max-h-56 divide-y divide-border-subtle overflow-y-auto rounded-[9px] border border-border-subtle bg-surface">
                    {pickerResults.map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => handleSelectService(svc)}
                        className={cn(
                          "flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-subtle",
                          svc.id === service.id && "bg-brand-wash/70 font-semibold",
                        )}
                      >
                        <span className="truncate text-fg-primary">
                          {mode === "bn" ? svc.titleBn : svc.title}
                        </span>
                        <span className="shrink-0 text-xs font-medium text-fg-muted">
                          {formatDemoPriceSummary(svc, locale)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Selected Service Summary */}
              <div className="rounded-[12px] bg-canvas p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3
                      lang={mode}
                      className={cn(
                        "text-base font-semibold text-fg-primary",
                        mode === "bn" && "font-bangla",
                      )}
                    >
                      {mode === "bn" ? service.titleBn : service.title}
                    </h3>
                    <p
                      lang={mode}
                      className={cn(
                        "mt-1 text-xs leading-relaxed text-fg-secondary",
                        mode === "bn" && "font-bangla",
                      )}
                    >
                      {mode === "bn"
                        ? (service.summaryBn ?? service.summary)
                        : service.summary}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-fg-secondary border border-border-subtle">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatDurationMinutes(breakdown.estimatedDurationMinutes, mode)}
                  </span>
                </div>
              </div>

              {/* Optional Visit Mode (Standard vs Inspection-only for priced services) */}
              {!breakdown.isQuoteOnly || service.pricingModel !== "quote" ? (
                <fieldset className="space-y-2.5">
                  <legend className="text-xs font-semibold uppercase tracking-wide text-fg-muted">
                    {pick("Visit type", "ভিজিটের ধরন")}
                  </legend>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setVisitMode("standard")}
                      className={cn(
                        "cursor-pointer rounded-[11px] border p-3.5 text-left transition-colors",
                        visitMode === "standard"
                          ? "border-brand bg-brand-wash/60"
                          : "border-border-subtle bg-canvas hover:border-border-strong",
                      )}
                    >
                      <p className="text-sm font-semibold text-fg-primary">
                        {pick("Standard service visit", "স্ট্যান্ডার্ড সার্ভিস ভিজিট")}
                      </p>
                      <p className="mt-0.5 text-xs text-fg-secondary">
                        {pick(
                          "Includes inspection — never charged twice.",
                          "পরিদর্শন অন্তর্ভুক্ত — দুইবার ধরা হয় না।",
                        )}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisitMode("inspection")}
                      className={cn(
                        "cursor-pointer rounded-[11px] border p-3.5 text-left transition-colors",
                        visitMode === "inspection"
                          ? "border-brand bg-brand-wash/60"
                          : "border-border-subtle bg-canvas hover:border-border-strong",
                      )}
                    >
                      <p className="text-sm font-semibold text-fg-primary">
                        {pick(
                          "Inspection & quote only",
                          "শুধু পরিদর্শন ও কোটেশন",
                        )}
                      </p>
                      <p className="mt-0.5 text-xs text-fg-secondary">
                        {pick(
                          `Single ${formatBDT(service.inspectionFeeBDT ?? STANDARD_INSPECTION_FEE_BDT)} diagnosis visit.`,
                          `একক ${formatBDT(service.inspectionFeeBDT ?? STANDARD_INSPECTION_FEE_BDT, "bn")} ডায়াগনসিস ভিজিট।`,
                        )}
                      </p>
                    </button>
                  </div>
                </fieldset>
              ) : null}

              {/* Optional Variant Selection */}
              {service.variants && service.variants.length > 0 ? (
                <fieldset className="space-y-2.5">
                  <legend className="text-xs font-semibold uppercase tracking-wide text-fg-muted">
                    {pick("Service option / variant", "সেবার ধরন / অপশন")}
                  </legend>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {service.variants.map((v) => {
                      const active = v.slug === selectedVariantSlug;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setSelectedVariantSlug(v.slug)}
                          className={cn(
                            "cursor-pointer rounded-[10px] border p-3 text-left text-xs transition-colors",
                            active
                              ? "border-brand bg-brand-wash/60 font-semibold text-brand-ink"
                              : "border-border-subtle bg-canvas text-fg-primary hover:border-border-strong",
                          )}
                        >
                          <p className="text-sm font-semibold text-fg-primary">
                            {mode === "bn" ? v.nameBn : v.name}
                          </p>
                          <p className="mt-0.5 text-fg-secondary">
                            {mode === "bn" ? v.descriptionBn : v.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ) : null}

              {/* Quantity Stepper (minimum 1) */}
              {visitMode !== "inspection" ? (
                <div className="flex items-center justify-between gap-4 border-t border-border-subtle pt-4">
                  <div>
                    <p className="text-sm font-semibold text-fg-primary">
                      {pick("Quantity / Units", "সংখ্যা / ইউনিট")}
                    </p>
                    <p className="text-xs text-fg-muted">
                      {pick(
                        "Minimum 1 unit per visit",
                        "প্রতি ভিজিটে সর্বনিম্ন ১টি ইউনিট",
                      )}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-[10px] border border-border-default bg-canvas p-1">
                    <button
                      type="button"
                      aria-label={pick("Decrease quantity", "সংখ্যা কমান")}
                      disabled={quantity <= 1}
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[7px] text-fg-primary hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-8 text-center font-mono text-sm font-bold text-fg-primary">
                      {formatLocalizedNumber(quantity, locale)}
                    </span>
                    <button
                      type="button"
                      aria-label={pick("Increase quantity", "সংখ্যা বাড়ান")}
                      disabled={quantity >= 10}
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[7px] text-fg-primary hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : null}

              {/* Optional Requirements / Notes */}
              <div className="space-y-2 border-t border-border-subtle pt-4">
                <Textarea
                  label={pick(
                    "Additional requirements or problem notes (optional)",
                    "অতিরিক্ত চাহিদা বা সমস্যার বিবরণ (ঐচ্ছিক)",
                  )}
                  placeholder={pick(
                    "Describe the issue, floor/brand model, or preferred access details...",
                    "সমস্যাটি লিখুন, যন্ত্রের মডেল বা বাসায় প্রবেশের নির্দেশনা...",
                  )}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
                <div className="flex flex-wrap gap-1.5">
                  {(mode === "bn" ? QUICK_NOTES_BN : QUICK_NOTES_EN).map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() =>
                        setNotes((prev) =>
                          prev.includes(chip)
                            ? prev
                            : prev.trim()
                              ? `${prev.trim()}. ${chip}`
                              : chip,
                        )
                      }
                      className="cursor-pointer rounded-full border border-border-subtle bg-canvas px-2.5 py-1 text-[11px] font-medium text-fg-secondary transition-colors hover:border-brand-border hover:text-fg-primary"
                    >
                      + {chip}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end border-t border-border-subtle pt-4">
                <Button
                  size="lg"
                  onClick={handleGoNext}
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  className="min-h-11 w-full sm:w-auto"
                >
                  {pick("Continue to Location & Schedule", "এলাকা ও সময় নির্বাচন করুন")}
                </Button>
              </div>
            </section>
          ) : null}

          {/* STEP 2: Location & Schedule */}
          {step === 2 ? (
            <section className="space-y-6 rounded-[16px] border border-border-subtle bg-surface p-5 sm:p-6">
              <div className="border-b border-border-subtle pb-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-button dark:text-brand-ink">
                  {pick("Step 2 of 3", "ধাপ ২ / ৩")}
                </p>
                <h2
                  lang={mode}
                  className={cn(
                    "mt-0.5 text-xl font-semibold text-fg-primary",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  {pick(
                    "Sylhet Location & Preferred Time",
                    "সিলেটের ঠিকানা ও পছন্দের সময়",
                  )}
                </h2>
              </div>

              {/* Area Selector */}
              <div className="space-y-3">
                <Select
                  label={pick(
                    "Sylhet City neighborhood",
                    "সিলেট সিটির এলাকা",
                  )}
                  value={areaId}
                  onValueChange={(next) => {
                    setAreaId(next);
                    setErrors((prev) => ({ ...prev, manualArea: "" }));
                  }}
                  options={areaOptions}
                />

                {isManualArea ? (
                  <Input
                    label={pick(
                      "Enter custom Sylhet area name",
                      "সিলেটের এলাকার নাম লিখুন",
                    )}
                    value={manualAreaLabel}
                    onChange={(e) => {
                      setManualAreaLabel(e.target.value);
                      setErrors((prev) => ({ ...prev, manualArea: "" }));
                    }}
                    placeholder={pick(
                      "e.g. Ghashitula, Modina Market Lane",
                      "যেমন: ঘাসিটুলা, মদিনা মার্কেট লেন",
                    )}
                    error={errors.manualArea}
                  />
                ) : null}

                <Input
                  label={pick("Demo street / house / flat address", "ডেমো বাসা / রোড / ফ্ল্যাট ঠিকানা")}
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    setErrors((prev) => ({ ...prev, address: "" }));
                  }}
                  placeholder={pick(
                    "House 12, Road 4, Flat 3B (demo ok)",
                    "বাসা ১২, রোড ৪, ফ্ল্যাট ৩বি (ডেমো চলবে)",
                  )}
                  error={errors.address}
                />

                <Input
                  label={pick("Nearby landmark (optional)", "কাছাকাছি ল্যান্ডমার্ক (ঐচ্ছিক)")}
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  placeholder={pick(
                    "e.g. Opposite mosque or pharmacy",
                    "যেমন: মসজিদ বা ফার্মেসির বিপরীতে",
                  )}
                />
              </div>

              {/* Future Asia/Dhaka Date Picker */}
              <div className="space-y-2.5 border-t border-border-subtle pt-4">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-fg-muted">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  {pick("Choose date (Asia/Dhaka)", "তারিখ নির্বাচন করুন (বাংলাদেশ সময়)")}
                </p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-7">
                  {upcomingDates.map((d) => {
                    const active = d.dateStr === scheduledDate;
                    return (
                      <button
                        key={d.dateStr}
                        type="button"
                        onClick={() => setScheduledDate(d.dateStr)}
                        className={cn(
                          "cursor-pointer rounded-[10px] border px-2 py-2.5 text-center transition-colors",
                          active
                            ? "border-brand bg-brand-button text-on-brand"
                            : "border-border-subtle bg-canvas text-fg-primary hover:border-border-strong",
                        )}
                      >
                        <span className="block text-[11px] font-semibold">
                          {mode === "bn" ? d.labelBn : d.labelEn}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 block text-[11px]",
                            active ? "text-white/85" : "text-fg-muted",
                          )}
                        >
                          {mode === "bn" ? d.subLabelBn : d.subLabelEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Simulated Non-Expired Time Slots */}
              <div className="space-y-2.5">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-fg-muted">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {pick(
                    "Choose time slot (simulated)",
                    "সময় নির্বাচন করুন (নমুনা স্লট)",
                  )}
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {timeSlots.map((slot) => {
                    const active = slot.id === activeSlot?.id && slot.available;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => {
                          setSlotId(slot.id);
                          setErrors((prev) => ({ ...prev, slot: "" }));
                        }}
                        className={cn(
                          "flex min-h-11 items-center justify-between gap-2 rounded-[10px] border px-3.5 py-2 text-left text-xs font-medium transition-colors",
                          !slot.available
                            ? "cursor-not-allowed border-border-subtle bg-subtle/60 text-fg-muted line-through opacity-65"
                            : active
                              ? "cursor-pointer border-brand bg-brand-wash text-brand-ink font-semibold"
                              : "cursor-pointer border-border-subtle bg-canvas text-fg-primary hover:border-border-strong",
                        )}
                      >
                        <span>{mode === "bn" ? slot.labelBn : slot.labelEn}</span>
                        {!slot.available ? (
                          <span className="no-underline text-[10.5px]">
                            {mode === "bn"
                              ? slot.unavailableReasonBn
                              : slot.unavailableReasonEn}
                          </span>
                        ) : active ? (
                          <Check className="h-3.5 w-3.5 shrink-0 text-brand" />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
                {errors.slot ? (
                  <p className="text-xs text-danger-fg">{errors.slot}</p>
                ) : null}
              </div>

              {/* Sample Demo Customer Contact */}
              <div className="space-y-3 border-t border-border-subtle pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-fg-muted">
                    <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
                    {pick(
                      "Demo contact details (no real PII needed)",
                      "ডেমো যোগাযোগের তথ্য (আসল তথ্য আবশ্যক নয়)",
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={fillSampleDemoInfo}
                    className="cursor-pointer text-xs font-semibold text-brand-button hover:underline underline-offset-2 dark:text-brand-ink"
                  >
                    {pick("Fill sample info", "নমুনা তথ্য বসান")}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Input
                    label={pick("Full name", "পূর্ণ নাম")}
                    value={contactName}
                    onChange={(e) => {
                      setContactName(e.target.value);
                      setErrors((prev) => ({ ...prev, contactName: "" }));
                    }}
                    placeholder={pick("Demo Customer", "ডেমো গ্রাহক")}
                    error={errors.contactName}
                  />
                  <Input
                    label={pick("BD mobile number", "বাংলাদেশি মোবাইল নম্বর")}
                    value={contactPhone}
                    onChange={(e) => {
                      setContactPhone(e.target.value);
                      setErrors((prev) => ({ ...prev, contactPhone: "" }));
                    }}
                    placeholder="01700000000"
                    error={errors.contactPhone}
                  />
                </div>
              </div>

              <div className="flex flex-col-reverse justify-between gap-3 border-t border-border-subtle pt-4 sm:flex-row">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setStep(1)}
                  leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
                  className="min-h-11"
                >
                  {pick("Back", "পেছনে")}
                </Button>
                <Button
                  size="lg"
                  onClick={handleGoNext}
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  className="min-h-11"
                >
                  {pick("Review & Confirm", "পর্যালোচনা করুন")}
                </Button>
              </div>
            </section>
          ) : null}

          {/* STEP 3: Review & Confirm */}
          {step === 3 ? (
            <section className="space-y-6 rounded-[16px] border border-border-subtle bg-surface p-5 sm:p-6">
              <div className="border-b border-border-subtle pb-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-button dark:text-brand-ink">
                  {pick("Step 3 of 3", "ধাপ ৩ / ৩")}
                </p>
                <h2
                  lang={mode}
                  className={cn(
                    "mt-0.5 text-xl font-semibold text-fg-primary",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  {breakdown.isQuoteOnly
                    ? pick(
                        "Review & Request Demo Quote",
                        "পর্যালোচনা ও ডেমো কোটেশন অনুরোধ",
                      )
                    : pick(
                        "Review & Confirm Demo Booking",
                        "পর্যালোচনা ও ডেমো বুকিং নিশ্চিত করুন",
                      )}
                </h2>
              </div>

              {/* Service Block with Edit Button */}
              <div className="rounded-[12px] border border-border-subtle bg-canvas p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-fg-muted">
                      {pick("Service", "সেবা")}
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-fg-primary">
                      {mode === "bn" ? service.titleBn : service.title}
                    </p>
                    {selectedVariant ? (
                      <p className="mt-0.5 text-xs text-fg-secondary">
                        {mode === "bn"
                          ? selectedVariant.nameBn
                          : selectedVariant.name}
                      </p>
                    ) : null}
                    <p className="mt-1 text-xs text-fg-muted">
                      {formatQuantityLabel(breakdown.quantity, locale)} ·{" "}
                      {formatDurationMinutes(
                        breakdown.estimatedDurationMinutes,
                        mode,
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="cursor-pointer text-xs font-semibold text-brand-button hover:underline underline-offset-2 dark:text-brand-ink"
                  >
                    {pick("Edit", "পরিবর্তন")}
                  </button>
                </div>
                {notes.trim() ? (
                  <p className="mt-3 border-t border-border-subtle pt-2.5 text-xs text-fg-secondary">
                    <strong className="font-semibold text-fg-primary">
                      {pick("Notes:", "বিবরণ:")}
                    </strong>{" "}
                    {notes.trim()}
                  </p>
                ) : null}
              </div>

              {/* Location & Schedule Block with Edit Button */}
              <div className="rounded-[12px] border border-border-subtle bg-canvas p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2 text-xs text-fg-secondary">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-fg-muted">
                      {pick("Location & Schedule", "এলাকা ও সময়")}
                    </p>
                    <p className="flex items-start gap-1.5 text-sm font-semibold text-fg-primary">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span>
                        {displayAreaName}, Sylhet — {address}
                        {landmark.trim() ? ` (${landmark.trim()})` : ""}
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5 text-fg-muted" />
                      <span>
                        {formatScheduledDateLabel(scheduledDate, locale)} ·{" "}
                        {mode === "bn" ? activeSlot.labelBn : activeSlot.labelEn}
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <UserRound className="h-3.5 w-3.5 text-fg-muted" />
                      <span>
                        {contactName} · {contactPhone}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="cursor-pointer shrink-0 text-xs font-semibold text-brand-button hover:underline underline-offset-2 dark:text-brand-ink"
                  >
                    {pick("Edit", "পরিবর্তন")}
                  </button>
                </div>
              </div>

              {/* Cost & Policy Breakdown */}
              <div className="rounded-[12px] border border-border-subtle bg-canvas p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-fg-muted">
                  {pick("Estimated Breakdown", "আনুমানিক খরচের বিবরণ")}
                </p>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-fg-secondary">
                      {pick("Estimated labor cost", "আনুমানিক সার্ভিস মজুরি")}
                    </dt>
                    <dd className="font-semibold text-fg-primary">
                      {formatPriceBreakdownTotal(breakdown, locale)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-fg-secondary">
                      {pick("Inspection fee", "পরিদর্শন ফি")}
                    </dt>
                    <dd className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {breakdown.isQuoteOnly
                        ? pick("Confirmed with quote", "কোটেশনে জানানো হবে")
                        : pick(
                            "Included — not billed twice",
                            "অন্তর্ভুক্ত — দুইবার ধরা হয় না",
                          )}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-fg-secondary">
                      {pick("Payment method", "পেমেন্ট পদ্ধতি")}
                    </dt>
                    <dd className="text-xs font-semibold text-fg-primary">
                      {pick(
                        "Pay after service — Demo only",
                        "সেবার পর পেমেন্ট — শুধুমাত্র ডেমো",
                      )}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-border-subtle pt-2.5 text-base font-bold text-fg-primary">
                    <dt>{pick("Estimated Total", "মোট আনুমানিক")}</dt>
                    <dd>{formatPriceBreakdownTotal(breakdown, locale)}</dd>
                  </div>
                </dl>

                <p className="mt-3 text-[11.5px] leading-relaxed text-fg-muted">
                  {pick(
                    "Materials, spare parts, or consumables are excluded unless listed in an approved quote. Final cost is always confirmed before work starts.",
                    "প্রয়োজনীয় পার্টস বা উপকরণ আলাদা (অনুমোদিত কোটেশনে উল্লেখ না থাকলে)। কাজ শুরুর আগে চূড়ান্ত খরচ নিশ্চিত করা হয়।",
                  )}
                </p>
              </div>

              <div className="flex flex-col-reverse justify-between gap-3 border-t border-border-subtle pt-4 sm:flex-row">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setStep(2)}
                  leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
                  className="min-h-11"
                >
                  {pick("Back", "পেছনে")}
                </Button>
                <Button
                  size="lg"
                  loading={isSubmitting}
                  disabled={isSubmitting}
                  onClick={handleConfirmBooking}
                  rightIcon={<Check className="h-4 w-4" aria-hidden="true" />}
                  className="min-h-11"
                >
                  {breakdown.isQuoteOnly
                    ? pick("Request Demo Quote", "ডেমো কোটেশন অনুরোধ")
                    : pick("Confirm Demo Booking", "ডেমো বুকিং নিশ্চিত করুন")}
                </Button>
              </div>
            </section>
          ) : null}
        </div>

        {/* Persistent Sticky Summary Panel (Desktop Right Rail) */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-4 rounded-[16px] border border-border-subtle border-t-2 border-t-brand bg-surface p-5 shadow-[var(--shadow-xs)]">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-button dark:text-brand-ink">
              {pick("Booking Summary", "বুকিং সারসংক্ষেপ")}
            </p>
            <div>
              <h3 className="text-base font-semibold text-fg-primary">
                {mode === "bn" ? service.titleBn : service.title}
              </h3>
              <p className="mt-1 text-xs text-fg-muted">
                {formatQuantityLabel(breakdown.quantity, locale)} ·{" "}
                {formatDurationMinutes(breakdown.estimatedDurationMinutes, mode)}
              </p>
            </div>

            <div className="border-t border-border-subtle pt-3">
              <p className="text-xs text-fg-muted">
                {mode === "bn"
                  ? breakdown.confidenceLabelBn
                  : breakdown.confidenceLabelEn}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-fg-primary">
                {formatPriceBreakdownTotal(breakdown, locale)}
              </p>
            </div>

            <dl className="space-y-2 border-t border-border-subtle pt-3 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-fg-muted">{pick("Area", "এলাকা")}</dt>
                <dd className="truncate font-medium text-fg-primary">
                  {displayAreaName}, Sylhet
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-fg-muted">{pick("Date", "তারিখ")}</dt>
                <dd className="font-medium text-fg-primary">
                  {formatScheduledDateLabel(scheduledDate, locale)}
                </dd>
              </div>
              {activeSlot ? (
                <div className="flex justify-between gap-2">
                  <dt className="text-fg-muted">{pick("Slot", "সময়")}</dt>
                  <dd className="font-medium text-fg-primary">
                    {mode === "bn" ? activeSlot.labelBn : activeSlot.labelEn}
                  </dd>
                </div>
              ) : null}
            </dl>

            <p className="flex items-start gap-1.5 border-t border-border-subtle pt-3 text-[11px] leading-relaxed text-fg-muted">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>
                {pick(
                  "Pay after service — Demo only. No card details or advance payment required.",
                  "সেবার পর পেমেন্ট — শুধুমাত্র ডেমো। কোনো কার্ড বা আগাম পেমেন্ট লাগবে না।",
                )}
              </span>
            </p>

            <div className="text-center">
              <Link
                href="/bookings"
                className="text-xs font-medium text-brand-button hover:underline underline-offset-2 dark:text-brand-ink"
              >
                {pick("View My Demo Bookings →", "আমার ডেমো বুকিং দেখুন →")}
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
