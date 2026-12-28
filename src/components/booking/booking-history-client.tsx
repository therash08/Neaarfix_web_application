"use client";

import * as React from "react";
import {
  CalendarDays,
  Clock,
  Info,
  MapPin,
  RotateCcw,
  Trash2,
  XCircle,
} from "lucide-react";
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
} from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  cancelDemoBooking,
  clearDemoBookings,
  formatScheduledDateLabel,
  generateUpcomingDhakaDates,
  getAvailableDhakaTimeSlots,
  getStatusLabel,
  rescheduleDemoBooking,
  type DemoBookingRecord,
  type DemoBookingStatus,
} from "@/lib/demo-bookings";
import {
  formatBDT,
  formatDurationMinutes,
  formatLocalizedNumber,
} from "@/lib/format";
import { formatQuantityLabel } from "@/lib/pricing";

type HistoryFilter = "all" | "active" | "completed" | "cancelled";

function statusTone(status: DemoBookingStatus): string {
  switch (status) {
    case "Confirmed":
    case "Completed":
      return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/45 dark:text-emerald-300 dark:border-emerald-800/60";
    case "Cancelled":
      return "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/45 dark:text-red-300 dark:border-red-800/60";
    case "Quote Requested":
      return "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/45 dark:text-amber-300 dark:border-amber-800/60";
    case "In Progress":
    case "Requested":
    default:
      return "bg-pastel-blue text-brand-button border-brand-border dark:bg-brand-wash/40 dark:text-brand-ink";
  }
}

export function BookingHistoryClient() {
  const { mode, locale, pick } = useLanguage();
  const {
    state: marketplace,
    hydrated,
    rescheduleBooking: rescheduleShared,
    cancelBooking: cancelShared,
    resetDemoData,
  } = useDemoMarketplace();
  const bookings = React.useMemo<DemoBookingRecord[]>(
    () =>
      marketplace.bookings.map((b) => ({
        id: b.id,
        status: b.status,
        serviceId: b.serviceId,
        serviceSlug: b.serviceSlug,
        serviceTitleEn: b.serviceTitleEn,
        serviceTitleBn: b.serviceTitleBn,
        categorySlug: b.categorySlug,
        variantSlug: b.variantSlug,
        variantNameEn: b.variantNameEn,
        variantNameBn: b.variantNameBn,
        visitMode: b.visitMode,
        quantity: b.quantity,
        isQuoteOnly: b.isQuoteOnly,
        estimatedMinBDT: b.agreedPriceBDT ?? b.estimatedMinBDT,
        estimatedMaxBDT: b.agreedPriceBDT ?? b.estimatedMaxBDT,
        inspectionFeeIncluded: !b.isQuoteOnly,
        estimatedDurationMinutes: b.estimatedDurationMinutes,
        areaId: b.areaId,
        areaNameEn: b.areaNameEn,
        areaNameBn: b.areaNameBn,
        customAreaLabel: b.customAreaLabel,
        address: b.address,
        landmark: b.landmark,
        notes: b.notes,
        scheduledDate: b.scheduledDate,
        slotId: b.slotId,
        slotLabelEn: b.slotLabelEn,
        slotLabelBn: b.slotLabelBn,
        contactName: b.customerName,
        contactPhone: b.customerPhone,
        paymentLabelEn: b.paymentLabelEn,
        paymentLabelBn: b.paymentLabelBn,
        createdAt: b.createdAt,
        updatedAt: b.updatedAt,
        cancelReason: b.cancelReason,
      })),
    [marketplace.bookings],
  );
  const loaded = hydrated;
  const [filter, setFilter] = React.useState<HistoryFilter>("all");

  // Dialog states
  const [detailBooking, setDetailBooking] =
    React.useState<DemoBookingRecord | null>(null);
  const [rescheduleTarget, setRescheduleTarget] =
    React.useState<DemoBookingRecord | null>(null);
  const [newDate, setNewDate] = React.useState("");
  const [newSlotId, setNewSlotId] = React.useState("");
  const [cancelTarget, setCancelTarget] =
    React.useState<DemoBookingRecord | null>(null);
  const [showClearConfirm, setShowClearConfirm] = React.useState(false);

  const upcomingDates = React.useMemo(() => generateUpcomingDhakaDates(7), []);
  const rescheduleSlots = React.useMemo(
    () => (newDate ? getAvailableDhakaTimeSlots(newDate) : []),
    [newDate],
  );

  React.useEffect(() => {
    if (!rescheduleTarget) return;
    const valid = rescheduleSlots.find((s) => s.id === newSlotId && s.available);
    if (!valid) {
      const firstOpen = rescheduleSlots.find((s) => s.available);
      if (firstOpen) setNewSlotId(firstOpen.id);
    }
  }, [rescheduleSlots, newSlotId, rescheduleTarget]);

  const openReschedule = (record: DemoBookingRecord) => {
    setRescheduleTarget(record);
    const defaultDate =
      upcomingDates.find((d) => d.dateStr === record.scheduledDate)?.dateStr ??
      upcomingDates[1]?.dateStr ??
      upcomingDates[0]?.dateStr;
    setNewDate(defaultDate);
    setNewSlotId(record.slotId);
  };

  const handleConfirmReschedule = () => {
    if (!rescheduleTarget) return;
    const chosenSlot = rescheduleSlots.find(
      (s) => s.id === newSlotId && s.available,
    );
    if (!chosenSlot) return;
    rescheduleDemoBooking(rescheduleTarget.id, newDate, chosenSlot);
    rescheduleShared(
      rescheduleTarget.id,
      newDate,
      chosenSlot,
      rescheduleTarget.contactName || "Customer",
    );
    setRescheduleTarget(null);
  };

  const handleConfirmCancel = () => {
    if (!cancelTarget) return;
    cancelDemoBooking(cancelTarget.id);
    cancelShared(cancelTarget.id, "customer", cancelTarget.contactName || "Customer");
    setCancelTarget(null);
  };

  const handleClearAll = () => {
    clearDemoBookings();
    resetDemoData();
    setShowClearConfirm(false);
  };

  const filteredBookings = React.useMemo(() => {
    return bookings.filter((b) => {
      if (filter === "all") return true;
      if (filter === "active") {
        return (
          b.status === "Requested" ||
          b.status === "Quote Requested" ||
          b.status === "Confirmed" ||
          b.status === "In Progress"
        );
      }
      if (filter === "completed") return b.status === "Completed";
      if (filter === "cancelled") return b.status === "Cancelled";
      return true;
    });
  }, [bookings, filter]);

  const formatBookingPrice = (b: DemoBookingRecord) => {
    if (b.isQuoteOnly || b.estimatedMinBDT === null) {
      return pick("Confirmed after review", "পর্যালোচনার পর নির্ধারিত");
    }
    if (b.estimatedMaxBDT === null || b.estimatedMinBDT === b.estimatedMaxBDT) {
      return formatBDT(b.estimatedMinBDT, locale);
    }
    return `${formatBDT(b.estimatedMinBDT, locale)}–${formatBDT(b.estimatedMaxBDT, locale)}`;
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Demo Mode Notice */}
      <div
        role="note"
        className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-brand-border bg-pastel-blue/45 px-4 py-3 text-xs text-fg-primary dark:bg-brand-wash/30"
      >
        <div className="flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-button dark:text-brand-ink" />
          <p className={cn("leading-relaxed", mode === "bn" && "font-bangla")}>
            <strong className="font-semibold">
              {pick("Local Demo History:", "লোকাল ডেমো ইতিহাস:")}
            </strong>{" "}
            {pick(
              "These bookings are stored strictly in this browser for testing. No real dispatch or payment occurs.",
              "এই বুকিংগুলো পরীক্ষার জন্য শুধুমাত্র আপনার ব্রাউজারে সংরক্ষিত আছে। কোনো বাস্তব সেবা বা পেমেন্ট নয়।",
            )}
          </p>
        </div>

        {bookings.length > 0 ? (
          <button
            type="button"
            onClick={() => setShowClearConfirm(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[7px] border border-border-default bg-surface px-2.5 py-1.5 text-xs font-semibold text-danger-fg transition-colors hover:bg-red-50 dark:hover:bg-red-950/30"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{pick("Clear demo history", "ডেমো ইতিহাস মুছুন")}</span>
          </button>
        ) : null}
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-3">
        {(
          [
            { id: "all", en: "All", bn: "সকল" },
            { id: "active", en: "Active", bn: "চলমান" },
            { id: "completed", en: "Completed", bn: "সম্পন্ন" },
            { id: "cancelled", en: "Cancelled", bn: "বাতিল" },
          ] as const
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                active
                  ? "bg-brand-button text-on-brand"
                  : "bg-surface text-fg-secondary border border-border-subtle hover:border-border-strong hover:text-fg-primary",
              )}
            >
              {mode === "bn" ? tab.bn : tab.en}
            </button>
          );
        })}

        <span className="ml-auto text-xs text-fg-muted">
          {pick(
            `${filteredBookings.length} booking${filteredBookings.length === 1 ? "" : "s"}`,
            `${formatLocalizedNumber(filteredBookings.length, "bn")}টি বুকিং`,
          )}
        </span>
      </div>

      {/* Content */}
      {!loaded ? (
        <div className="rounded-[14px] border border-border-subtle bg-surface p-8 text-center text-sm text-fg-muted">
          {pick("Loading demo bookings...", "ডেমো বুকিং লোড হচ্ছে...")}
        </div>
      ) : filteredBookings.length === 0 ? (
        <EmptyState
          icon={<CalendarDays className="h-5 w-5" aria-hidden="true" />}
          title={pick("No demo bookings yet", "এখনো কোনো ডেমো বুকিং নেই")}
          description={pick(
            "Book any home service in Sylhet using the 3-step guest demo flow and it will appear right here.",
            "সিলেটের যেকোনো হোম সার্ভিস ৩-ধাপের ডেমো বুকিংয়ে সম্পন্ন করলে সেটি এখানে দেখা যাবে।",
          )}
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <LinkButton href="/services" size="sm">
                {pick("Explore Services", "সেবা দেখুন")}
              </LinkButton>
              <LinkButton href="/book" variant="outline" size="sm">
                {pick("Start Demo Booking", "নতুন ডেমো বুকিং")}
              </LinkButton>
            </div>
          }
        />
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((record) => {
            const canModify =
              record.status !== "Cancelled" && record.status !== "Completed";
            return (
              <article
                key={record.id}
                className="rounded-[14px] border border-border-subtle bg-surface p-4 shadow-[var(--shadow-xs)] transition-shadow hover:shadow-[var(--shadow-sm)] sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle pb-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-brand-button dark:text-brand-ink">
                        {record.id}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                          statusTone(record.status),
                        )}
                      >
                        {getStatusLabel(record.status, locale)}
                      </span>
                    </div>
                    <h2
                      lang={mode}
                      className={cn(
                        "mt-1.5 text-base font-semibold text-fg-primary sm:text-lg",
                        mode === "bn" && "font-bangla",
                      )}
                    >
                      {mode === "bn"
                        ? record.serviceTitleBn
                        : record.serviceTitleEn}
                    </h2>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="block text-[11px] text-fg-muted">
                      {record.isQuoteOnly
                        ? pick("Quote estimate", "কোটেশন")
                        : pick("Estimated total", "আনুমানিক মূল্য")}
                    </span>
                    <span className="font-mono text-base font-bold text-fg-primary">
                      {formatBookingPrice(record)}
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2 text-xs text-fg-secondary sm:grid-cols-3">
                  <p className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 shrink-0 text-fg-muted" />
                    <span>
                      {formatScheduledDateLabel(record.scheduledDate, locale)}
                    </span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-fg-muted" />
                    <span>
                      {mode === "bn" ? record.slotLabelBn : record.slotLabelEn}
                    </span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-fg-muted" />
                    <span className="truncate">
                      {mode === "bn" ? record.areaNameBn : record.areaNameEn},
                      Sylhet
                    </span>
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDetailBooking(record)}
                  >
                    {pick("View details", "বিস্তারিত")}
                  </Button>

                  {canModify ? (
                    <>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openReschedule(record)}
                      >
                        {pick("Reschedule", "সময় পরিবর্তন")}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setCancelTarget(record)}
                        className="text-danger-fg hover:bg-red-50 dark:hover:bg-red-950/30"
                        leftIcon={<XCircle className="h-3.5 w-3.5" />}
                      >
                        {pick("Cancel", "বাতিল")}
                      </Button>
                    </>
                  ) : null}

                  <LinkButton
                    href={`/book?service=${encodeURIComponent(record.serviceSlug)}`}
                    variant="ghost"
                    size="sm"
                    className="ml-auto text-brand-button dark:text-brand-ink"
                    leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                  >
                    {pick("Book again", "আবার বুক করুন")}
                  </LinkButton>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Details Dialog */}
      <Dialog
        open={detailBooking !== null}
        onOpenChange={(open) => {
          if (!open) setDetailBooking(null);
        }}
      >
        <DialogContent size="md">
          {detailBooking ? (
            <>
              <DialogHeader>
                <DialogTitle>
                  {mode === "bn"
                    ? detailBooking.serviceTitleBn
                    : detailBooking.serviceTitleEn}
                </DialogTitle>
                <DialogDescription>
                  {detailBooking.id} ·{" "}
                  {getStatusLabel(detailBooking.status, locale)}
                </DialogDescription>
              </DialogHeader>
              <DialogBody className="space-y-3 text-sm">
                <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-fg-muted">{pick("Quantity", "সংখ্যা")}</dt>
                    <dd className="font-medium text-fg-primary">
                      {formatQuantityLabel(detailBooking.quantity, locale)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-fg-muted">{pick("Duration", "আনুমানিক সময়")}</dt>
                    <dd className="font-medium text-fg-primary">
                      {formatDurationMinutes(
                        detailBooking.estimatedDurationMinutes,
                        mode,
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-fg-muted">{pick("Schedule", "সময়সূচি")}</dt>
                    <dd className="font-medium text-fg-primary">
                      {formatScheduledDateLabel(
                        detailBooking.scheduledDate,
                        locale,
                      )}
                      <br />
                      <span className="text-xs text-fg-secondary">
                        {mode === "bn"
                          ? detailBooking.slotLabelBn
                          : detailBooking.slotLabelEn}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-fg-muted">{pick("Estimate", "আনুমানিক মূল্য")}</dt>
                    <dd className="font-semibold text-fg-primary">
                      {formatBookingPrice(detailBooking)}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-fg-muted">{pick("Demo Address", "ডেমো ঠিকানা")}</dt>
                    <dd className="font-medium text-fg-primary">
                      {mode === "bn"
                        ? detailBooking.areaNameBn
                        : detailBooking.areaNameEn}
                      , Sylhet — {detailBooking.address}
                      {detailBooking.landmark
                        ? ` (${detailBooking.landmark})`
                        : ""}
                    </dd>
                  </div>
                  {detailBooking.notes ? (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-fg-muted">{pick("Notes", "বিবরণ")}</dt>
                      <dd className="text-fg-secondary">{detailBooking.notes}</dd>
                    </div>
                  ) : null}
                  <div className="sm:col-span-2 border-t border-border-subtle pt-2">
                    <dt className="text-xs text-fg-muted">{pick("Payment", "পেমেন্ট")}</dt>
                    <dd className="text-xs font-medium text-fg-primary">
                      {mode === "bn"
                        ? detailBooking.paymentLabelBn
                        : detailBooking.paymentLabelEn}
                    </dd>
                  </div>
                </dl>
              </DialogBody>
              <DialogFooter>
                <DialogClose asChild>
                  <Button>{pick("Close", "বন্ধ করুন")}</Button>
                </DialogClose>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      {/* Reschedule Dialog */}
      <Dialog
        open={rescheduleTarget !== null}
        onOpenChange={(open) => {
          if (!open) setRescheduleTarget(null);
        }}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              {pick("Reschedule Demo Booking", "ডেমো বুকিংয়ের সময় পরিবর্তন")}
            </DialogTitle>
            <DialogDescription>
              {rescheduleTarget?.id} —{" "}
              {pick(
                "Pick a future date and available slot (Asia/Dhaka).",
                "একটি ভবিষ্যৎ তারিখ ও উপলব্ধ সময় নির্বাচন করুন।",
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="space-y-4">
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {upcomingDates.map((d) => (
                <button
                  key={d.dateStr}
                  type="button"
                  onClick={() => setNewDate(d.dateStr)}
                  className={cn(
                    "cursor-pointer rounded-[8px] border px-2 py-2 text-center text-xs transition-colors",
                    newDate === d.dateStr
                      ? "border-brand bg-brand-button text-on-brand font-semibold"
                      : "border-border-subtle bg-canvas text-fg-primary hover:border-border-strong",
                  )}
                >
                  <span className="block">
                    {mode === "bn" ? d.labelBn : d.labelEn}
                  </span>
                  <span
                    className={cn(
                      "block text-[10.5px]",
                      newDate === d.dateStr ? "text-white/85" : "text-fg-muted",
                    )}
                  >
                    {mode === "bn" ? d.subLabelBn : d.subLabelEn}
                  </span>
                </button>
              ))}
            </div>

            <div className="space-y-2">
              {rescheduleSlots.map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  disabled={!slot.available}
                  onClick={() => setNewSlotId(slot.id)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-[9px] border px-3 py-2 text-xs transition-colors",
                    !slot.available
                      ? "cursor-not-allowed border-border-subtle bg-subtle/60 text-fg-muted line-through opacity-60"
                      : newSlotId === slot.id
                        ? "cursor-pointer border-brand bg-brand-wash font-semibold text-brand-ink"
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
                  ) : null}
                </button>
              ))}
            </div>
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">{pick("Keep current", "বাতিল")}</Button>
            </DialogClose>
            <Button onClick={handleConfirmReschedule}>
              {pick("Save new time", "নতুন সময় সংরক্ষণ")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cancel Confirmation Dialog */}
      <Dialog
        open={cancelTarget !== null}
        onOpenChange={(open) => {
          if (!open) setCancelTarget(null);
        }}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {pick("Cancel this demo booking?", "ডেমো বুকিং বাতিল করবেন?")}
            </DialogTitle>
            <DialogDescription>
              {cancelTarget?.id} —{" "}
              {pick(
                "Its status will be updated to Cancelled in your local demo history.",
                "আপনার লোকাল ডেমো ইতিহাসে এটি 'বাতিল' হিসেবে সংরক্ষিত হবে।",
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">{pick("Go back", "ফিরে যান")}</Button>
            </DialogClose>
            <Button variant="destructive" onClick={handleConfirmCancel}>
              {pick("Yes, cancel booking", "হ্যাঁ, বাতিল করুন")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Clear All Demo History Confirmation */}
      <Dialog open={showClearConfirm} onOpenChange={setShowClearConfirm}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {pick("Clear all demo bookings?", "সব ডেমো বুকিং মুছে ফেলবেন?")}
            </DialogTitle>
            <DialogDescription>
              {pick(
                "This removes all saved demo bookings from this browser's local storage.",
                "এটি আপনার ব্রাউজারের লোকাল স্টোরেজ থেকে সকল ডেমো বুকিং মুছে ফেলবে।",
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">{pick("Keep history", "রাখুন")}</Button>
            </DialogClose>
            <Button variant="destructive" onClick={handleClearAll}>
              {pick("Clear all", "সব মুছুন")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
