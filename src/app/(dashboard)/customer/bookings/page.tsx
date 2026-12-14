"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowCounterClockwise,
  ArrowRight,
  CalendarBlank,
  MapPin,
  Plus,
  UserCircle,
} from "@phosphor-icons/react";
import {
  CancelBookingDialog,
  RescheduleDialog,
} from "@/components/dashboard/booking-action-dialogs";
import { BookingStatusBadge } from "@/components/dashboard/booking-status-badge";
import { useCustomerPortal } from "@/components/dashboard/customer-portal-context";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Button,
  Card,
  EmptyState,
  ErrorState,
  LinkButton,
  SearchField,
  Select,
  SkeletonCard,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui";
import { formatBDT, formatBDTRange } from "@/lib/format";

type BookingTab = "all" | "upcoming" | "completed" | "cancelled";
type ViewMode = "normal" | "loading" | "error";

export default function CustomerBookingsPage() {
  const { locale, pick } = useLanguage();
  const { bookings } = useCustomerPortal();

  const [activeTab, setActiveTab] = React.useState<BookingTab>("all");
  const [search, setSearch] = React.useState("");
  const [viewMode, setViewMode] = React.useState<ViewMode>("normal");
  const [rescheduleRef, setRescheduleRef] = React.useState<string | null>(null);
  const [cancelRef, setCancelRef] = React.useState<string | null>(null);

  const counts = React.useMemo(() => {
    const upcoming = bookings.filter(
      (b) =>
        b.status === "requested" ||
        b.status === "assigned" ||
        b.status === "in-progress",
    ).length;
    const completed = bookings.filter((b) => b.status === "completed").length;
    const cancelled = bookings.filter((b) => b.status === "cancelled").length;
    return { all: bookings.length, upcoming, completed, cancelled };
  }, [bookings]);

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((booking) => {
      if (activeTab === "upcoming") {
        if (
          booking.status !== "requested" &&
          booking.status !== "assigned" &&
          booking.status !== "in-progress"
        ) {
          return false;
        }
      } else if (activeTab === "completed" && booking.status !== "completed") {
        return false;
      } else if (activeTab === "cancelled" && booking.status !== "cancelled") {
        return false;
      }

      if (q) {
        const hay =
          `${booking.reference} ${booking.serviceTitle} ${booking.serviceTitleBn} ${booking.areaName} ${booking.technician?.name ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [bookings, activeTab, search]);

  const rescheduleTarget = bookings.find((b) => b.reference === rescheduleRef);
  const cancelTarget = bookings.find((b) => b.reference === cancelRef);

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            {pick("My bookings", "আমার বুকিংসমূহ")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Track Sylhet visits, reschedule slots, review assigned technicians, or rebook past services.",
              "সিলেটের ভিজিট ট্র্যাক করুন, সময় পরিবর্তন করুন বা আগের সার্ভিস পুনরায় বুক করুন।",
            )}
          </p>
        </div>

        <LinkButton
          href="/book"
          size="md"
          leftIcon={<Plus size={15} aria-hidden={true} />}
        >
          {pick("Book new service", "নতুন সার্ভিস বুক")}
        </LinkButton>
      </header>

      {/* Tabs + Search + State Preview */}
      <div className="space-y-4">
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as BookingTab)}
        >
          <TabsList variant="underline">
            <TabsTrigger value="all" variant="underline">
              {pick(`All (${counts.all})`, `সব (${counts.all})`)}
            </TabsTrigger>
            <TabsTrigger value="upcoming" variant="underline">
              {pick(`Upcoming (${counts.upcoming})`, `আসন্ন (${counts.upcoming})`)}
            </TabsTrigger>
            <TabsTrigger value="completed" variant="underline">
              {pick(`Completed (${counts.completed})`, `সম্পন্ন (${counts.completed})`)}
            </TabsTrigger>
            <TabsTrigger value="cancelled" variant="underline">
              {pick(`Cancelled (${counts.cancelled})`, `বাতিল (${counts.cancelled})`)}
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-md flex-1">
            <SearchField
              aria-label={pick("Search bookings", "বুকিং খুঁজুন")}
              placeholder={pick(
                "Search by reference, service, area, or technician...",
                "রেফারেন্স, সার্ভিস, এলাকা বা টেকনিশিয়ান দিয়ে খুঁজুন...",
              )}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onClear={() => setSearch("")}
            />
          </div>

          <div className="w-full sm:w-48">
            <Select
              aria-label={pick("Preview UI state", "UI অবস্থা প্রিভিউ")}
              value={viewMode}
              onValueChange={(v) => setViewMode(v as ViewMode)}
              options={[
                { value: "normal", label: pick("State: Mock data", "অবস্থা: ডেমো তথ্য") },
                { value: "loading", label: pick("State: Loading", "অবস্থা: লোডিং") },
                { value: "error", label: pick("State: Error", "অবস্থা: ত্রুটি") },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Results Area */}
      {viewMode === "loading" ? (
        <div
          aria-busy="true"
          aria-label="Loading bookings"
          className="space-y-4"
        >
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : viewMode === "error" ? (
        <ErrorState
          title={pick("Could not refresh your bookings", "বুকিং তালিকা লোড করা যায়নি")}
          description={pick(
            "Simulated connection error preview. Retry to restore local mock records.",
            "সিমুলেটেড ত্রুটি প্রিভিউ। ডেমো তথ্য ফিরিয়ে আনতে আবার চেষ্টা করুন।",
          )}
          code="ERR-DEMO-BOOKINGS-503"
          action={
            <Button
              size="sm"
              variant="outline"
              onClick={() => setViewMode("normal")}
            >
              {pick("Retry", "পুনরায় চেষ্টা")}
            </Button>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={pick("No bookings match this view", "এই ফিল্টারে কোনো বুকিং নেই")}
          description={pick(
            "Clear your search filter or schedule a new Sylhet home service visit.",
            "সার্চ ফিল্টার মুছুন অথবা সিলেটের জন্য নতুন একটি সার্ভিস বুক করুন।",
          )}
          action={
            <div className="flex flex-wrap gap-2">
              {search || activeTab !== "all" ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearch("");
                    setActiveTab("all");
                  }}
                >
                  {pick("Reset filters", "ফিল্টার মুছুন")}
                </Button>
              ) : null}
              <LinkButton href="/book" size="sm">
                {pick("Book a service", "সার্ভিস বুক করুন")}
              </LinkButton>
            </div>
          }
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((booking) => (
            <Card key={booking.reference} variant="interactive" className="p-5">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs text-fg-muted">
                      {booking.reference}
                    </span>
                    <BookingStatusBadge status={booking.status} />
                    <span className="text-xs text-fg-muted">
                      · {booking.packageName}
                      {booking.quantity > 1 ? ` (×${booking.quantity})` : ""}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold text-fg-primary">
                      <Link
                        href={`/customer/bookings/${booking.reference}`}
                        className="hover:text-brand-ink"
                      >
                        {locale === "bn"
                          ? booking.serviceTitleBn
                          : booking.serviceTitle}
                      </Link>
                    </h2>
                    <p
                      lang={locale === "bn" ? "en" : "bn"}
                      className="text-xs text-fg-muted"
                    >
                      {locale === "bn"
                        ? booking.serviceTitle
                        : booking.serviceTitleBn}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs text-fg-secondary">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarBlank
                        size={14}
                        className="text-fg-muted"
                        aria-hidden={true}
                      />
                      {booking.scheduledDateLabel} · {booking.scheduledSlot}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin
                        size={14}
                        className="text-fg-muted"
                        aria-hidden={true}
                      />
                      {booking.areaName}, Sylhet
                    </span>
                    {booking.technician ? (
                      <span className="inline-flex items-center gap-1.5">
                        <UserCircle
                          size={14}
                          className="text-brand"
                          aria-hidden={true}
                        />
                        {booking.technician.name} ({booking.technician.badgeCode})
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-col items-start justify-between gap-3 border-t border-border-subtle pt-4 lg:items-end lg:border-t-0 lg:pt-0">
                  <div className="lg:text-right">
                    <span className="block text-[11px] text-fg-muted">
                      {booking.finalAmountBDT !== undefined
                        ? pick("Settled total (demo)", "চূড়ান্ত বিল (ডেমো)")
                        : pick("Sample estimate (BDT)", "নমুনা খরচ (BDT)")}
                    </span>
                    <span className="font-mono text-base font-semibold tabular-nums text-fg-primary">
                      {booking.finalAmountBDT !== undefined
                        ? formatBDT(booking.finalAmountBDT)
                        : formatBDTRange(
                            booking.estimatedMinBDT,
                            booking.estimatedMaxBDT,
                          )}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <LinkButton
                      href={`/customer/bookings/${booking.reference}`}
                      size="sm"
                      variant="outline"
                      rightIcon={<ArrowRight size={14} aria-hidden={true} />}
                    >
                      {pick("Details", "বিস্তারিত")}
                    </LinkButton>

                    {booking.canReschedule ? (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setRescheduleRef(booking.reference)}
                      >
                        {pick("Reschedule", "সময় পরিবর্তন")}
                      </Button>
                    ) : null}

                    {booking.canCancel ? (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setCancelRef(booking.reference)}
                      >
                        {pick("Cancel", "বাতিল")}
                      </Button>
                    ) : null}

                    {booking.status === "completed" ||
                    booking.status === "cancelled" ? (
                      <LinkButton
                        href={`/book?service=${booking.serviceSlug}&area=${booking.areaId}`}
                        size="sm"
                        variant="primary"
                        leftIcon={
                          <ArrowCounterClockwise size={14} aria-hidden={true} />
                        }
                      >
                        {pick("Rebook", "পুনরায় বুক")}
                      </LinkButton>
                    ) : null}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {rescheduleTarget ? (
        <RescheduleDialog
          open={true}
          onOpenChange={(open) => {
            if (!open) setRescheduleRef(null);
          }}
          bookingRef={rescheduleTarget.reference}
          serviceTitle={rescheduleTarget.serviceTitle}
        />
      ) : null}

      {cancelTarget ? (
        <CancelBookingDialog
          open={true}
          onOpenChange={(open) => {
            if (!open) setCancelRef(null);
          }}
          bookingRef={cancelTarget.reference}
          serviceTitle={cancelTarget.serviceTitle}
        />
      ) : null}
    </div>
  );
}
