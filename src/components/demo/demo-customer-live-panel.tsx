"use client";

import * as React from "react";
import Link from "next/link";
import {
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Star,
  Wrench,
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
  LinkButton,
  Textarea,
  useToast,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  formatScheduledDateLabel,
  getStatusLabel,
} from "@/lib/demo-bookings";
import {
  DEMO_CUSTOMER_PRIMARY_ID,
  type DemoMarketplaceBooking,
} from "@/lib/demo-marketplace";
import { formatBDT, formatLocalizedNumber } from "@/lib/format";

function statusClass(status: DemoMarketplaceBooking["status"]): string {
  switch (status) {
    case "Completed":
    case "Confirmed":
      return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/45 dark:text-emerald-300";
    case "Cancelled":
      return "border-red-200 bg-red-50 text-red-700 dark:border-red-800/60 dark:bg-red-950/45 dark:text-red-300";
    case "Quote Requested":
      return "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/45 dark:text-amber-300";
    default:
      return "border-brand-border bg-pastel-blue/60 text-brand-button dark:bg-brand-wash/40 dark:text-brand-ink";
  }
}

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

export function DemoCustomerLivePanel() {
  const { user } = useAuth();
  const { mode, locale, pick } = useLanguage();
  const { toast } = useToast();
  const {
    state,
    hydrated,
    customerRespondQuote,
    cancelBooking,
    upsertReview,
  } = useDemoMarketplace();

  const activeCustomerId = user?.id ?? DEMO_CUSTOMER_PRIMARY_ID;
  const activeCustomerName = user?.fullName ?? "Rahim Ahmed";

  const [reviewTarget, setReviewTarget] =
    React.useState<DemoMarketplaceBooking | null>(null);
  const [rating, setRating] = React.useState<1 | 2 | 3 | 4 | 5>(5);
  const [comment, setComment] = React.useState("");

  const myBookings = React.useMemo(
    () =>
      state.bookings.filter(
        (b) =>
          b.customerId === activeCustomerId ||
          (activeCustomerId === DEMO_CUSTOMER_PRIMARY_ID && !b.customerId),
      ),
    [state.bookings, activeCustomerId],
  );

  const stats = React.useMemo(() => {
    const active = myBookings.filter(
      (b) =>
        b.status === "Requested" ||
        b.status === "Quote Requested" ||
        b.status === "Confirmed" ||
        b.status === "In Progress",
    ).length;
    const completed = myBookings.filter((b) => b.status === "Completed").length;
    return {
      total: myBookings.length,
      active,
      completed,
      favorites: state.favoriteServiceIds.length,
    };
  }, [myBookings, state.favoriteServiceIds.length]);

  const quoteOffers = myBookings.filter(
    (b) => b.status === "Quote Requested" && b.quoteOffer?.status === "submitted",
  );
  const spotlight = myBookings.find(
    (b) =>
      b.status === "In Progress" ||
      b.status === "Confirmed" ||
      b.status === "Requested",
  );

  const openReviewModal = (booking: DemoMarketplaceBooking) => {
    const existing = state.reviews.find((r) => r.bookingId === booking.id);
    setRating(existing?.rating ?? 5);
    setComment(existing?.comment ?? "");
    setReviewTarget(booking);
  };

  const handleSaveReview = () => {
    if (!reviewTarget) return;
    const res = upsertReview({
      bookingId: reviewTarget.id,
      customerId: activeCustomerId,
      customerName: activeCustomerName,
      rating,
      comment: comment.trim() || "Great service!",
    });
    if (res.ok) {
      toast({
        title: pick("Demo review saved", "ডেমো রিভিউ সংরক্ষিত"),
        variant: "success",
      });
      setReviewTarget(null);
    } else {
      toast({ title: res.error ?? "Could not save review", variant: "error" });
    }
  };

  const handleQuoteDecision = (booking: DemoMarketplaceBooking, accept: boolean) => {
    const res = customerRespondQuote(booking.id, accept, activeCustomerName);
    if (res.ok) {
      toast({
        title: accept
          ? pick("Quote accepted — booking confirmed!", "কোটেশন গৃহীত — বুকিং নিশ্চিত!")
          : pick("Quote declined", "কোটেশন প্রত্যাখ্যাত"),
        variant: accept ? "success" : "info",
      });
    } else {
      toast({ title: res.error ?? "Action failed", variant: "error" });
    }
  };

  const handleCancel = (booking: DemoMarketplaceBooking) => {
    const res = cancelBooking(booking.id, "customer", activeCustomerName);
    if (res.ok) {
      toast({
        title: pick("Booking cancelled", "বুকিং বাতিল হয়েছে"),
        variant: "info",
      });
    } else {
      toast({ title: res.error ?? "Cannot cancel", variant: "error" });
    }
  };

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

  if (!hydrated) return null;

  const progressIdx = spotlight
    ? PROGRESS_STEPS.findIndex((s) => s.key === spotlight.status)
    : -1;

  return (
    <section
      aria-label={pick("Live shared marketplace bookings", "লাইভ শেয়ার্ড বুকিং")}
      className="space-y-5 rounded-[16px] border border-brand-border bg-surface p-5 shadow-[var(--shadow-xs)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-button dark:text-brand-ink">
            {pick("Live Shared Demo Sync", "লাইভ ডেমো সিঙ্ক")}
          </p>
          <h2 className="mt-0.5 text-lg font-semibold text-fg-primary">
            {pick("Your Active & Recent Bookings", "আপনার চলমান ও সাম্প্রতিক বুকিং")}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <LinkButton href="/book" size="sm">
            {pick("+ New Booking", "+ নতুন বুকিং")}
          </LinkButton>
          <LinkButton href="/bookings" variant="outline" size="sm">
            {pick("Manage All", "সব দেখুন")}
          </LinkButton>
        </div>
      </div>

      {/* Live Metric Row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: pick("Total Bookings", "মোট বুকিং"), value: stats.total, icon: CalendarDays, cls: "bg-pastel-blue text-brand-button" },
          { label: pick("Active Bookings", "চলমান বুকিং"), value: stats.active, icon: Clock, cls: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300" },
          { label: pick("Completed", "সম্পন্ন"), value: stats.completed, icon: CheckCircle2, cls: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300" },
          { label: pick("Saved Services", "সংরক্ষিত সেবা"), value: stats.favorites, icon: Heart, cls: "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-[12px] border border-border-subtle bg-canvas p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-fg-muted">{item.label}</span>
                <span className={cn("inline-flex h-7 w-7 items-center justify-center rounded-[8px]", item.cls)}>
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-1 font-mono text-2xl font-bold text-fg-primary">
                {formatLocalizedNumber(item.value, locale)}
              </p>
            </div>
          );
        })}
      </div>

      {/* Actionable Pending Quote Offers */}
      {quoteOffers.length > 0 ? (
        <div className="space-y-2 rounded-[12px] border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-800/50 dark:bg-amber-950/25">
          <p className="text-xs font-semibold text-amber-900 dark:text-amber-200">
            {pick("Demo Quote Waiting for Your Decision", "আপনার সিদ্ধান্তের অপেক্ষায় ডেমো কোটেশন")}
          </p>
          {quoteOffers.map((b) => (
            <div key={b.id} className="flex flex-wrap items-center justify-between gap-3 rounded-[9px] bg-surface p-3 text-xs">
              <div>
                <p className="font-semibold text-fg-primary">
                  {mode === "bn" ? b.serviceTitleBn : b.serviceTitleEn} ({b.id})
                </p>
                <p className="text-fg-secondary">
                  {b.quoteOffer?.submittedByProviderName} ·{" "}
                  <strong>{formatBDT(b.quoteOffer!.amountBDT, locale)}</strong>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" onClick={() => handleQuoteDecision(b, true)}>
                  {pick("Accept Quote", "গ্রহণ করুন")}
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleQuoteDecision(b, false)}>
                  {pick("Decline", "প্রত্যাখ্যান")}
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {/* Spotlight Progress Timeline */}
      {spotlight ? (
        <div className="rounded-[12px] border border-border-subtle bg-canvas p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-xs font-bold text-brand-button dark:text-brand-ink">
                {spotlight.id}
              </span>
              <h3 className="text-sm font-semibold text-fg-primary">
                {mode === "bn" ? spotlight.serviceTitleBn : spotlight.serviceTitleEn}
              </h3>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-fg-secondary">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> {mode === "bn" ? spotlight.areaNameBn : spotlight.areaNameEn}
                </span>
                <span>·</span>
                <span>{formatScheduledDateLabel(spotlight.scheduledDate, locale)}</span>
                {spotlight.providerName ? (
                  <>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                      <Wrench className="h-3 w-3" /> {spotlight.providerName}
                    </span>
                  </>
                ) : null}
              </p>
            </div>
            <span className={cn("inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold", statusClass(spotlight.status))}>
              {getStatusLabel(spotlight.status, locale)}
            </span>
          </div>

          <ol className="mt-4 grid grid-cols-4 gap-2">
            {PROGRESS_STEPS.map((st, idx) => {
              const reached = progressIdx >= idx;
              return (
                <li key={st.key} className="text-center">
                  <div
                    className={cn(
                      "mx-auto flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold transition-colors",
                      reached
                        ? "bg-brand-button text-on-brand"
                        : "bg-subtle text-fg-muted border border-border-subtle",
                    )}
                  >
                    {reached ? <Check className="h-3 w-3" /> : idx + 1}
                  </div>
                  <span className={cn("mt-1 block text-[10.5px]", reached ? "font-semibold text-fg-primary" : "text-fg-muted")}>
                    {mode === "bn" ? st.bn : st.en}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      ) : null}

      {/* Compact Recent List */}
      <div className="divide-y divide-border-subtle rounded-[12px] border border-border-subtle bg-canvas">
        {myBookings.slice(0, 6).map((b) => {
          const existingReview = state.reviews.find((r) => r.bookingId === b.id);
          const canCancel = b.status !== "Completed" && b.status !== "Cancelled";
          return (
            <div key={b.id} className="flex flex-wrap items-center justify-between gap-3 p-3.5 text-xs">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono font-bold text-brand-button dark:text-brand-ink">{b.id}</span>
                  <span className={cn("rounded-full border px-2 py-0.5 text-[10.5px] font-semibold", statusClass(b.status))}>
                    {getStatusLabel(b.status, locale)}
                  </span>
                </div>
                <p className="mt-1 truncate text-sm font-semibold text-fg-primary">
                  {mode === "bn" ? b.serviceTitleBn : b.serviceTitleEn}
                </p>
                <p className="text-fg-muted">
                  {formatScheduledDateLabel(b.scheduledDate, locale)} · {formatPrice(b)}
                  {b.providerName ? ` · ${b.providerName}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {b.status === "Completed" ? (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openReviewModal(b)}
                    leftIcon={<Star className="h-3.5 w-3.5 text-amber-500" />}
                  >
                    {existingReview
                      ? pick(`Rated ${existingReview.rating}/5`, `রেটিং ${formatLocalizedNumber(existingReview.rating, "bn")}/৫`)
                      : pick("Leave Review", "রিভিউ দিন")}
                  </Button>
                ) : null}
                {canCancel ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-danger-fg"
                    onClick={() => handleCancel(b)}
                    leftIcon={<XCircle className="h-3.5 w-3.5" />}
                  >
                    {pick("Cancel", "বাতিল")}
                  </Button>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      {/* Review Modal */}
      <Dialog open={reviewTarget !== null} onOpenChange={(o) => !o && setReviewTarget(null)}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{pick("Rate Your Demo Service", "ডেমো সেবার রেটিং দিন")}</DialogTitle>
            <DialogDescription>
              {reviewTarget ? `${reviewTarget.id} · ${reviewTarget.providerName ?? ""}` : ""}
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
                      n <= rating ? "fill-amber-400 text-amber-400" : "text-fg-muted",
                    )}
                  />
                </button>
              ))}
            </div>
            <Textarea
              label={pick("Short review (demo only)", "সংক্ষিপ্ত মতামত (ডেমো)")}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              placeholder={pick("Share your experience...", "আপনার অভিজ্ঞতা লিখুন...")}
            />
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">{pick("Close", "বন্ধ")}</Button>
            </DialogClose>
            <Button onClick={handleSaveReview}>{pick("Submit Review", "রিভিউ জমা দিন")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <p className="text-[11px] text-fg-muted">
        {pick(
          "Sample ratings & bookings are synchronized strictly inside this browser while using Demo Mode. ",
          "নমুনা রেটিং ও বুকিং শুধুমাত্র এই ব্রাউজারে সিঙ্ক হয়। ",
        )}
        <Link href="/services" className="text-brand-button underline dark:text-brand-ink">
          {pick("Browse 120 services", "১২০টি সেবা দেখুন")}
        </Link>
      </p>
    </section>
  );
}
