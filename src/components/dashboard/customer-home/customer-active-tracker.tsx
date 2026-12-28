"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Navigation,
  RefreshCw,
  Star,
  UserCheck,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useDemoMarketplace } from "@/components/demo/demo-marketplace-provider";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmptyState,
  LinkButton,
  Textarea,
  useToast,
} from "@/components/ui";
import { MOCK_SAMPLE_SERVICES } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import {
  formatScheduledDateLabel,
  generateUpcomingDhakaDates,
  getAvailableDhakaTimeSlots,
  getStatusLabel,
} from "@/lib/demo-bookings";
import {
  DEMO_CUSTOMER_PRIMARY_ID,
  type DemoMarketplaceBooking,
} from "@/lib/demo-marketplace";
import { formatBDT, formatLocalizedNumber } from "@/lib/format";

const PROGRESS_STEPS: Array<{
  key: DemoMarketplaceBooking["status"];
  en: string;
  bn: string;
}> = [
  { key: "Requested", en: "Requested", bn: "অনুরোধ" },
  { key: "Confirmed", en: "Confirmed", bn: "নিশ্চিত" },
  { key: "In Progress", en: "In Progress", bn: "চলমান" },
  { key: "Completed", en: "Completed", bn: "সম্পন্ন" },
];

function statusBadgeClass(status: DemoMarketplaceBooking["status"]): string {
  switch (status) {
    case "Completed":
      return "border-emerald-200 bg-[#ECFDF5] text-[#047857] dark:border-emerald-800/60 dark:bg-emerald-950/45 dark:text-emerald-300";
    case "Confirmed":
      return "border-blue-200 bg-[#EFF6FF] text-[#1D4ED8] dark:border-blue-800/60 dark:bg-blue-950/45 dark:text-blue-300";
    case "In Progress":
      return "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800/60 dark:bg-indigo-950/45 dark:text-indigo-300";
    case "Quote Requested":
      return "border-amber-200 bg-[#FFFBEB] text-[#B45309] dark:border-amber-800/60 dark:bg-amber-950/45 dark:text-amber-300";
    case "Cancelled":
      return "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800/60 dark:bg-rose-950/45 dark:text-rose-300";
    default:
      return "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200";
  }
}

export function CustomerActiveTracker() {
  const { user } = useAuth();
  const { mode, locale, pick } = useLanguage();
  const { toast } = useToast();
  const {
    state,
    customerRespondQuote,
    cancelBooking,
    rescheduleBooking,
    upsertReview,
  } = useDemoMarketplace();

  const activeCustomerId = user?.id ?? DEMO_CUSTOMER_PRIMARY_ID;
  const activeCustomerName = user?.fullName ?? "Rahim Ahmed";

  const [reviewTarget, setReviewTarget] =
    React.useState<DemoMarketplaceBooking | null>(null);
  const [rating, setRating] = React.useState<1 | 2 | 3 | 4 | 5>(5);
  const [comment, setComment] = React.useState("");

  const [rescheduleTarget, setRescheduleTarget] =
    React.useState<DemoMarketplaceBooking | null>(null);
  const upcomingDates = React.useMemo(() => generateUpcomingDhakaDates(7), []);
  const [newDate, setNewDate] = React.useState(
    upcomingDates[0]?.dateStr ?? "",
  );
  const availableSlots = React.useMemo(
    () => getAvailableDhakaTimeSlots(newDate),
    [newDate],
  );
  const [newSlotId, setNewSlotId] = React.useState("");

  const [cancelTarget, setCancelTarget] =
    React.useState<DemoMarketplaceBooking | null>(null);

  React.useEffect(() => {
    if (!availableSlots.some((s) => s.id === newSlotId && s.available)) {
      const firstOpen = availableSlots.find((s) => s.available);
      if (firstOpen) setNewSlotId(firstOpen.id);
    }
  }, [availableSlots, newSlotId]);

  const myBookings = React.useMemo(
    () =>
      state.bookings.filter(
        (b) =>
          b.customerId === activeCustomerId ||
          (activeCustomerId === DEMO_CUSTOMER_PRIMARY_ID && !b.customerId),
      ),
    [state.bookings, activeCustomerId],
  );

  const activeBookings = React.useMemo(
    () =>
      myBookings.filter(
        (b) =>
          b.status === "In Progress" ||
          b.status === "Confirmed" ||
          b.status === "Quote Requested" ||
          b.status === "Requested",
      ),
    [myBookings],
  );

  const completedCount = myBookings.filter(
    (b) => b.status === "Completed",
  ).length;
  const quoteOffers = myBookings.filter(
    (b) => b.status === "Quote Requested" && b.quoteOffer?.status === "submitted",
  );

  const spotlight =
    myBookings.find((b) => b.status === "In Progress") ??
    myBookings.find((b) => b.status === "Confirmed") ??
    myBookings.find((b) => b.status === "Quote Requested") ??
    myBookings.find((b) => b.status === "Requested") ??
    null;

  const spotlightService = spotlight
    ? MOCK_SAMPLE_SERVICES.find((s) => s.id === spotlight.serviceId)
    : undefined;

  const pendingReviewBooking = myBookings.find(
    (b) =>
      b.status === "Completed" &&
      !state.reviews.some((r) => r.bookingId === b.id),
  );

  const progressIdx = spotlight
    ? spotlight.status === "Quote Requested"
      ? 0
      : PROGRESS_STEPS.findIndex((s) => s.key === spotlight.status)
    : -1;

  const formatPrice = (b: DemoMarketplaceBooking) => {
    if (b.agreedPriceBDT !== null) return formatBDT(b.agreedPriceBDT, locale);
    if (b.isQuoteOnly || b.estimatedMinBDT === null) {
      return pick("Quote pending", "কোটেশন অপেক্ষায়");
    }
    if (b.estimatedMaxBDT === null || b.estimatedMinBDT === b.estimatedMaxBDT) {
      return formatBDT(b.estimatedMinBDT, locale);
    }
    return `${formatBDT(b.estimatedMinBDT, locale)}–${formatBDT(b.estimatedMaxBDT, locale)}`;
  };

  const handleQuoteDecision = (
    booking: DemoMarketplaceBooking,
    accept: boolean,
  ) => {
    const res = customerRespondQuote(booking.id, accept, activeCustomerName);
    if (res.ok) {
      toast({
        title: accept
          ? pick(
              "Quote accepted — booking confirmed",
              "কোটেশন গৃহীত — বুকিং নিশ্চিত হয়েছে",
            )
          : pick("Quote declined", "কোটেশন প্রত্যাখ্যাত হয়েছে"),
        variant: accept ? "success" : "info",
      });
    } else {
      toast({ title: res.error ?? "Action failed", variant: "error" });
    }
  };

  const handleConfirmReschedule = () => {
    if (!rescheduleTarget) return;
    const slot = availableSlots.find((s) => s.id === newSlotId && s.available);
    if (!slot) return;
    const res = rescheduleBooking(
      rescheduleTarget.id,
      newDate,
      slot,
      activeCustomerName,
    );
    if (res.ok) {
      toast({
        title: pick("Booking rescheduled", "বুকিংয়ের সময় পরিবর্তিত হয়েছে"),
        description: `${formatScheduledDateLabel(newDate, locale)} · ${mode === "bn" ? slot.labelBn : slot.labelEn}`,
        variant: "success",
      });
      setRescheduleTarget(null);
    } else {
      toast({ title: res.error ?? "Could not reschedule", variant: "error" });
    }
  };

  const handleConfirmCancel = () => {
    if (!cancelTarget) return;
    const res = cancelBooking(cancelTarget.id, "customer", activeCustomerName);
    if (res.ok) {
      toast({
        title: pick("Booking cancelled", "বুকিং বাতিল হয়েছে"),
        variant: "info",
      });
      setCancelTarget(null);
    } else {
      toast({ title: res.error ?? "Cannot cancel booking", variant: "error" });
    }
  };

  const handleSaveReview = () => {
    if (!reviewTarget) return;
    const res = upsertReview({
      bookingId: reviewTarget.id,
      customerId: activeCustomerId,
      customerName: activeCustomerName,
      rating,
      comment: comment.trim() || "Great service experience!",
    });
    if (res.ok) {
      toast({
        title: pick("Review submitted", "রিভিউ জমা হয়েছে"),
        variant: "success",
      });
      setReviewTarget(null);
    } else {
      toast({ title: res.error ?? "Could not save review", variant: "error" });
    }
  };

  return (
    <section
      aria-labelledby="active-booking-tracker-heading"
      className="space-y-5"
    >
      {/* Clean 4-Card Summary Strip */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          {
            label: pick("Active Bookings", "চলমান বুকিং"),
            value: activeBookings.length,
            href: "/customer/bookings",
            Icon: Clock,
            iconBg: "bg-[#EFF6FF] text-[#2563EB] dark:bg-blue-950/55 dark:text-blue-300",
          },
          {
            label: pick("Completed", "সম্পন্ন"),
            value: completedCount,
            href: "/customer/bookings",
            Icon: CheckCircle2,
            iconBg: "bg-[#ECFDF5] text-[#10B981] dark:bg-emerald-950/55 dark:text-emerald-300",
          },
          {
            label: pick("Saved Services", "সংরক্ষিত সেবা"),
            value: state.favoriteServiceIds.length,
            href: "/customer/favorites",
            Icon: Heart,
            iconBg: "bg-rose-50 text-rose-500 dark:bg-rose-950/55 dark:text-rose-300",
          },
          {
            label: pick("Pending Quotes", "অপেক্ষমাণ কোটেশন"),
            value: quoteOffers.length,
            href: "/customer/bookings",
            Icon: CalendarDays,
            iconBg: "bg-[#FFFBEB] text-[#F59E0B] dark:bg-amber-950/55 dark:text-amber-300",
          },
        ].map(({ label, value, href, Icon, iconBg }) => (
          <Link
            key={label}
            href={href}
            className="group flex items-center justify-between gap-3 rounded-[18px] border border-slate-200/80 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_8px_20px_rgba(37,99,235,0.08)] motion-reduce:transform-none dark:border-border-subtle dark:bg-surface sm:p-5"
          >
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-[#64748B] dark:text-fg-muted">
                {label}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0F172A] dark:text-fg-primary sm:text-[1.75rem]">
                {formatLocalizedNumber(value, locale)}
              </p>
            </div>
            <span
              className={cn(
                "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none",
                iconBg,
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>

      {/* Actionable Quote Offers */}
      {quoteOffers.length > 0 ? (
        <div className="space-y-3 rounded-[18px] border border-amber-200 bg-[#FFFBEB] p-4 dark:border-amber-800/60 dark:bg-amber-950/25 sm:p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#B45309] dark:text-amber-300">
            {pick(
              "Quotes Waiting for Your Approval",
              "আপনার অনুমোদনের অপেক্ষায় কোটেশন",
            )}
          </p>
          <div className="space-y-2.5">
            {quoteOffers.map((b) => (
              <div
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-amber-200/70 bg-white p-3.5 dark:border-border-subtle dark:bg-surface"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-fg-primary">
                    {mode === "bn" ? b.serviceTitleBn : b.serviceTitleEn}{" "}
                    <span className="font-mono text-xs text-[#64748B] dark:text-fg-muted">
                      ({b.id})
                    </span>
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-fg-secondary">
                    {b.quoteOffer?.submittedByProviderName} ·{" "}
                    <strong className="font-mono text-[#0F172A] dark:text-fg-primary">
                      {formatBDT(b.quoteOffer!.amountBDT, locale)}
                    </strong>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="success"
                    onClick={() => handleQuoteDecision(b, true)}
                  >
                    {pick("Accept Quote", "গ্রহণ করুন")}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleQuoteDecision(b, false)}
                  >
                    {pick("Decline", "প্রত্যাখ্যান")}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2
            id="active-booking-tracker-heading"
            lang={mode}
            className={cn(
              "text-xl font-bold tracking-[-0.015em] text-[#0F172A] dark:text-fg-primary sm:text-2xl",
              mode === "bn" && "font-bangla",
            )}
          >
            {pick("Active Booking Tracker", "চলমান বুকিং ট্র্যাকার")}
          </h2>
          <p className="mt-0.5 text-xs text-[#64748B] dark:text-fg-muted sm:text-sm">
            {pick(
              "Track visit progress, assigned technician, and manage your schedule from one place.",
              "এক জায়গা থেকেই ভিজিটের অগ্রগতি, টেকনিশিয়ান এবং সময়সূচি পরিচালনা করুন।",
            )}
          </p>
        </div>
        <Link
          href="/customer/bookings"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline dark:text-brand-ink sm:text-sm"
        >
          <span>
            {pick(
              `All bookings (${myBookings.length})`,
              `সব বুকিং (${formatLocalizedNumber(myBookings.length, "bn")})`,
            )}
          </span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Main Active Booking Spotlight */}
      {spotlight ? (
        <div className="overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.05)] dark:border-border-subtle dark:bg-surface">
          <div className="p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-[14px] bg-slate-100 dark:bg-subtle sm:h-20 sm:w-24">
                  {spotlightService?.imageSrc ? (
                    <Image
                      src={spotlightService.imageSrc}
                      alt={
                        mode === "bn"
                          ? spotlight.serviceTitleBn
                          : spotlight.serviceTitleEn
                      }
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#2563EB] dark:text-brand-ink">
                      {spotlight.id}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                        statusBadgeClass(spotlight.status),
                      )}
                    >
                      {getStatusLabel(spotlight.status, locale)}
                    </span>
                  </div>
                  <h3
                    lang={mode}
                    className={cn(
                      "mt-1 text-lg font-bold text-[#0F172A] dark:text-fg-primary sm:text-xl",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    {mode === "bn"
                      ? spotlight.serviceTitleBn
                      : spotlight.serviceTitleEn}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64748B] dark:text-fg-secondary">
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5 text-[#2563EB] dark:text-brand-ink" aria-hidden="true" />
                      {formatScheduledDateLabel(spotlight.scheduledDate, locale)} ·{" "}
                      {mode === "bn"
                        ? spotlight.slotLabelBn
                        : spotlight.slotLabelEn}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {mode === "bn"
                        ? `${spotlight.areaNameBn}, সিলেট`
                        : `${spotlight.areaNameEn}, Sylhet`}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 flex-row items-baseline justify-between gap-2 border-t border-slate-100 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0 dark:border-border-subtle">
                <span className="text-[11px] font-medium text-[#64748B] dark:text-fg-muted">
                  {pick("Estimated total", "আনুমানিক মূল্য")}
                </span>
                <span className="font-mono text-xl font-bold tabular-nums text-[#0F172A] dark:text-fg-primary">
                  {formatPrice(spotlight)}
                </span>
              </div>
            </div>

            {/* Visual 4-Step Progress Tracker */}
            <div className="mt-6 rounded-[16px] bg-[#F8FAFC] p-4 dark:bg-canvas/75 sm:p-5">
              <div className="relative">
                {/* Connecting Bar */}
                <div
                  aria-hidden="true"
                  className="absolute left-6 right-6 top-3.5 h-1 rounded-full bg-slate-200 dark:bg-border-subtle"
                />
                <div
                  aria-hidden="true"
                  className="absolute left-6 top-3.5 h-1 rounded-full bg-[#2563EB] transition-all duration-300"
                  style={{
                    width:
                      progressIdx <= 0
                        ? "0%"
                        : `calc(${(progressIdx / (PROGRESS_STEPS.length - 1)) * 100}% - ${progressIdx === PROGRESS_STEPS.length - 1 ? "48px" : "24px"})`,
                  }}
                />
                <ol
                  aria-label={pick("Booking progress", "বুকিংয়ের অগ্রগতি")}
                  className="relative grid grid-cols-4 gap-2"
                >
                  {PROGRESS_STEPS.map((st, idx) => {
                    const reached = progressIdx >= idx;
                    const current = progressIdx === idx;
                    return (
                      <li key={st.key} className="flex flex-col items-center text-center">
                        <span
                          className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ring-4 ring-[#F8FAFC] transition-colors dark:ring-canvas/75",
                            reached
                              ? "bg-[#2563EB] text-white"
                              : "border border-slate-300 bg-white text-[#64748B] dark:border-border-default dark:bg-surface dark:text-fg-muted",
                            current && "ring-blue-100 dark:ring-blue-950/70",
                          )}
                        >
                          {reached && !current ? (
                            <Check className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            formatLocalizedNumber(idx + 1, locale)
                          )}
                        </span>
                        <span
                          className={cn(
                            "mt-2 text-[11px] leading-tight sm:text-xs",
                            reached
                              ? "font-semibold text-[#0F172A] dark:text-fg-primary"
                              : "text-[#64748B] dark:text-fg-muted",
                          )}
                        >
                          {mode === "bn" ? st.bn : st.en}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            {/* Assigned Provider & Action Controls */}
            <div className="mt-5 flex flex-col justify-between gap-4 border-t border-slate-100 pt-4 dark:border-border-subtle md:flex-row md:items-center">
              <div className="flex items-center gap-2.5 text-xs">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#10B981] dark:bg-emerald-950/45 dark:text-emerald-300">
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-[#0F172A] dark:text-fg-primary">
                    {spotlight.providerName
                      ? spotlight.providerName
                      : pick(
                          "Matching a Sylhet provider",
                          "সিলেটের সেবাদাতা নির্ধারণ চলছে",
                        )}
                  </p>
                  <p className="text-[#64748B] dark:text-fg-muted">
                    {spotlight.address}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <LinkButton
                  href={`/customer/tracking?ref=${encodeURIComponent(spotlight.id)}`}
                  size="sm"
                  className="rounded-[10px] bg-[#2563EB] hover:bg-[#1E40AF]"
                  leftIcon={<Navigation className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  {pick("Track Booking", "ট্র্যাক করুন")}
                </LinkButton>
                {spotlight.status !== "Completed" &&
                spotlight.status !== "Cancelled" ? (
                  <>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setNewDate(spotlight.scheduledDate);
                        setNewSlotId(spotlight.slotId);
                        setRescheduleTarget(spotlight);
                      }}
                      leftIcon={<RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />}
                    >
                      {pick("Reschedule", "সময় পরিবর্তন")}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:text-rose-400 dark:hover:bg-rose-950/40"
                      onClick={() => setCancelTarget(spotlight)}
                      leftIcon={<XCircle className="h-3.5 w-3.5" aria-hidden="true" />}
                    >
                      {pick("Cancel", "বাতিল")}
                    </Button>
                  </>
                ) : null}
              </div>
            </div>
          </div>

          {/* Secondary Active Bookings Compact Rows */}
          {activeBookings.length > 1 ? (
            <div className="divide-y divide-slate-100 border-t border-slate-100 bg-[#F8FAFC]/70 dark:divide-border-subtle dark:border-border-subtle dark:bg-canvas/45">
              {activeBookings
                .filter((b) => b.id !== spotlight.id)
                .slice(0, 3)
                .map((b) => (
                  <div
                    key={b.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-xs sm:px-6"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-bold text-[#2563EB] dark:text-brand-ink">
                          {b.id}
                        </span>
                        <span className="font-semibold text-[#0F172A] dark:text-fg-primary">
                          {mode === "bn" ? b.serviceTitleBn : b.serviceTitleEn}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[#64748B] dark:text-fg-muted">
                        {formatScheduledDateLabel(b.scheduledDate, locale)} ·{" "}
                        {formatPrice(b)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "inline-flex rounded-full border px-2 py-0.5 text-[10.5px] font-semibold",
                          statusBadgeClass(b.status),
                        )}
                      >
                        {getStatusLabel(b.status, locale)}
                      </span>
                      <Link
                        href={`/customer/tracking?ref=${encodeURIComponent(b.id)}`}
                        className="font-semibold text-[#2563EB] hover:underline dark:text-brand-ink"
                      >
                        {pick("Track", "ট্র্যাক")}
                      </Link>
                    </div>
                  </div>
                ))}
            </div>
          ) : null}
        </div>
      ) : (
        <EmptyState
          title={pick(
            "No active bookings right now",
            "এই মুহূর্তে কোনো চলমান বুকিং নেই",
          )}
          description={pick(
            "Book an AC service, electrician, plumber, or cleaning visit in Sylhet to track progress live here.",
            "সিলেটে এসি, ইলেকট্রিশিয়ান, প্লাম্বার বা ক্লিনিং সেবা বুক করলে এখানে অগ্রগতি দেখতে পারবেন।",
          )}
          action={
            <LinkButton
              href="/book"
              className="rounded-[12px] bg-[#2563EB] hover:bg-[#1E40AF]"
            >
              {pick("Book a Service", "সেবা বুক করুন")}
            </LinkButton>
          }
        />
      )}

      {/* Pending Review Prompt */}
      {pendingReviewBooking ? (
        <div className="flex flex-col items-start justify-between gap-3 rounded-[18px] border border-emerald-200/80 bg-[#ECFDF5] px-5 py-4 dark:border-emerald-800/50 dark:bg-emerald-950/25 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Star className="mt-0.5 h-5 w-5 shrink-0 fill-amber-400 text-amber-400" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#0F172A] dark:text-fg-primary">
                {pick(
                  `Rate your ${pendingReviewBooking.serviceTitleEn}`,
                  `${pendingReviewBooking.serviceTitleBn} সেবাটি কেমন ছিল?`,
                )}
              </p>
              <p className="text-xs text-[#475569] dark:text-fg-secondary">
                {pendingReviewBooking.id} ·{" "}
                {pendingReviewBooking.providerName ?? pick("NearFix Provider", "NearFix সেবাদাতা")}
              </p>
            </div>
          </div>
          <Button
            size="sm"
            variant="success"
            onClick={() => {
              setRating(5);
              setComment("");
              setReviewTarget(pendingReviewBooking);
            }}
          >
            {pick("Leave Review", "রিভিউ দিন")}
          </Button>
        </div>
      ) : null}

      {/* Reschedule Dialog */}
      <Dialog
        open={rescheduleTarget !== null}
        onOpenChange={(o) => !o && setRescheduleTarget(null)}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{pick("Reschedule Visit", "ভিজিটের সময় পরিবর্তন")}</DialogTitle>
            <DialogDescription>
              {rescheduleTarget
                ? `${rescheduleTarget.id} · ${mode === "bn" ? rescheduleTarget.serviceTitleBn : rescheduleTarget.serviceTitleEn}`
                : ""}
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="space-y-4">
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {upcomingDates.slice(0, 4).map((d) => (
                <button
                  key={d.dateStr}
                  type="button"
                  onClick={() => setNewDate(d.dateStr)}
                  className={cn(
                    "cursor-pointer rounded-[10px] border px-2 py-2 text-center text-xs transition-colors",
                    newDate === d.dateStr
                      ? "border-[#2563EB] bg-[#2563EB] font-semibold text-white"
                      : "border-border-subtle bg-canvas text-fg-primary hover:border-brand",
                  )}
                >
                  <span className="block">{mode === "bn" ? d.labelBn : d.labelEn}</span>
                  <span className="block text-[10.5px] opacity-80">
                    {mode === "bn" ? d.subLabelBn : d.subLabelEn}
                  </span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {availableSlots.map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  disabled={!slot.available}
                  onClick={() => setNewSlotId(slot.id)}
                  className={cn(
                    "rounded-[10px] border px-3 py-2 text-xs font-medium transition-colors",
                    !slot.available
                      ? "cursor-not-allowed border-border-subtle bg-subtle/50 text-fg-muted line-through opacity-60"
                      : newSlotId === slot.id
                        ? "cursor-pointer border-[#2563EB] bg-[#EFF6FF] font-semibold text-[#2563EB] dark:bg-brand-wash dark:text-brand-ink"
                        : "cursor-pointer border-border-subtle bg-canvas text-fg-primary hover:border-brand",
                  )}
                >
                  {mode === "bn" ? slot.labelBn : slot.labelEn}
                </button>
              ))}
            </div>
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">{pick("Close", "বন্ধ")}</Button>
            </DialogClose>
            <Button onClick={handleConfirmReschedule}>
              {pick("Save New Time", "সময় সংরক্ষণ করুন")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cancel Dialog */}
      <Dialog
        open={cancelTarget !== null}
        onOpenChange={(o) => !o && setCancelTarget(null)}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{pick("Cancel Booking?", "বুকিং বাতিল করবেন?")}</DialogTitle>
            <DialogDescription>
              {cancelTarget
                ? pick(
                    `Cancel demo booking ${cancelTarget.id}? No fee applies in Demo Mode.`,
                    `ডেমো বুকিং ${cancelTarget.id} বাতিল করবেন? কোনো চার্জ প্রযোজ্য নয়।`,
                  )
                : ""}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">{pick("Keep Booking", "রেখে দিন")}</Button>
            </DialogClose>
            <Button variant="destructive" onClick={handleConfirmCancel}>
              {pick("Confirm Cancel", "বাতিল নিশ্চিত করুন")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Review Dialog */}
      <Dialog
        open={reviewTarget !== null}
        onOpenChange={(o) => !o && setReviewTarget(null)}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{pick("Leave a Review", "রিভিউ দিন")}</DialogTitle>
            <DialogDescription>
              {reviewTarget
                ? `${reviewTarget.id} · ${reviewTarget.providerName ?? ""}`
                : ""}
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="space-y-4">
            <div className="flex items-center justify-center gap-2">
              {([1, 2, 3, 4, 5] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  aria-label={`${n} stars`}
                  className="cursor-pointer rounded-full p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={cn(
                      "h-7 w-7",
                      n <= rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-fg-muted",
                    )}
                  />
                </button>
              ))}
            </div>
            <Textarea
              label={pick("Share your feedback (demo)", "আপনার মতামত লিখুন (ডেমো)")}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              placeholder={pick("Tell us how the service went...", "সেবাটি কেমন ছিল লিখুন...")}
            />
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">{pick("Close", "বন্ধ")}</Button>
            </DialogClose>
            <Button onClick={handleSaveReview}>
              {pick("Submit Review", "রিভিউ জমা দিন")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
