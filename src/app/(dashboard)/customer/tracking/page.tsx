"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowClockwise,
  ArrowRight,
  CalendarBlank,
  MapPin,
  Path,
} from "@phosphor-icons/react";
import { AssignedTechnicianCard } from "@/components/dashboard/assigned-technician-card";
import {
  CancelBookingDialog,
  RescheduleDialog,
} from "@/components/dashboard/booking-action-dialogs";
import { BookingStatusBadge } from "@/components/dashboard/booking-status-badge";
import { BookingTimeline } from "@/components/dashboard/booking-timeline";
import { useCustomerPortal } from "@/components/dashboard/customer-portal-context";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  LinkButton,
  Select,
  SkeletonCard,
  useToast,
} from "@/components/ui";
import { cn } from "@/lib/cn";

function BookingTrackingContent() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get("ref") ?? "";
  const { locale, pick } = useLanguage();
  const { bookings } = useCustomerPortal();
  const { toast } = useToast();

  const [selectedRef, setSelectedRef] = React.useState(
    initialRef && bookings.some((b) => b.reference === initialRef)
      ? initialRef
      : bookings[0]?.reference ?? "",
  );
  const [rescheduleOpen, setRescheduleOpen] = React.useState(false);
  const [cancelOpen, setCancelOpen] = React.useState(false);

  React.useEffect(() => {
    if (initialRef && bookings.some((b) => b.reference === initialRef)) {
      setSelectedRef(initialRef);
    }
  }, [initialRef, bookings]);

  const activeBooking =
    bookings.find((b) => b.reference === selectedRef) ?? bookings[0] ?? null;

  if (!activeBooking) {
    return (
      <EmptyState
        icon={<Path size={22} aria-hidden={true} />}
        title={pick("No bookings to track yet", "ট্র্যাক করার মতো কোনো বুকিং নেই")}
        description={pick(
          "Submit a booking request in Sylhet to preview step-by-step tracking here.",
          "ধাপে ধাপে বুকিং ট্র্যাকিং দেখতে একটি সার্ভিস বুকিং প্রিভিউ শুরু করুন।",
        )}
        action={
          <LinkButton href="/book" size="sm">
            {pick("Book a service", "সার্ভিস বুক করুন")}
          </LinkButton>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-3xl font-medium text-fg-primary">
              {pick("Booking tracking", "বুকিং ট্র্যাকিং")}
            </h1>
            <Badge variant="neutral">
              {pick("Simulated Status Feed", "সিমুলেটেড স্ট্যাটাস")}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Follow your Sylhet visit progress from request submission through completion.",
              "রিকোয়েস্ট জমা থেকে কাজ সম্পন্ন হওয়া পর্যন্ত সিলেটের ভিজিটের অগ্রগতি দেখুন।",
            )}
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          leftIcon={<ArrowClockwise size={15} aria-hidden={true} />}
          onClick={() =>
            toast({
              title: pick(
                `Status synced for ${activeBooking.reference}`,
                `${activeBooking.reference}-এর স্ট্যাটাস আপডেট হয়েছে`,
              ),
              description: pick(
                "Simulated frontend status preview — live tracking connects with backend dispatch.",
                "সিমুলেটেড স্ট্যাটাস প্রিভিউ — লাইভ ট্র্যাকিং ব্যাকএন্ডের সাথে যুক্ত হবে।",
              ),
              variant: "info",
            })
          }
        >
          {pick("Refresh status", "স্ট্যাটাস রিফ্রেশ করুন")}
        </Button>
      </header>

      {/* Booking Selector Strip */}
      <div className="grid grid-cols-1 gap-4 rounded-[var(--radius-lg)] border border-border-subtle bg-subtle/50 p-4 sm:grid-cols-12 sm:items-end">
        <div className="sm:col-span-6">
          <Select
            label={pick("Select booking to track", "ট্র্যাক করার বুকিং বেছে নিন")}
            value={activeBooking.reference}
            onValueChange={setSelectedRef}
            options={bookings.map((b) => ({
              value: b.reference,
              label: `${b.reference} — ${locale === "bn" ? b.serviceTitleBn : b.serviceTitle} (${b.areaName})`,
            }))}
          />
        </div>

        <div className="flex flex-wrap gap-2 sm:col-span-6 sm:justify-end">
          {bookings.slice(0, 3).map((b) => {
            const selected = b.reference === activeBooking.reference;
            return (
              <button
                key={b.reference}
                type="button"
                onClick={() => setSelectedRef(b.reference)}
                className={cn(
                  "cursor-pointer rounded-[var(--radius-md)] border px-3 py-1.5 font-mono text-xs transition-colors duration-150",
                  selected
                    ? "border-brand bg-brand-subtle font-medium text-brand-ink"
                    : "border-border-subtle bg-surface text-fg-secondary hover:border-border-strong",
                )}
              >
                {b.reference}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tracking Grid */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Timeline Column */}
        <Card className="lg:col-span-7">
          <CardHeader className="flex-row flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
            <div>
              <span className="font-mono text-xs text-fg-muted">
                {activeBooking.reference}
              </span>
              <CardTitle className="mt-0.5">
                {locale === "bn"
                  ? activeBooking.serviceTitleBn
                  : activeBooking.serviceTitle}
              </CardTitle>
            </div>
            <BookingStatusBadge status={activeBooking.status} />
          </CardHeader>
          <CardContent className="pt-6">
            <BookingTimeline events={activeBooking.timeline} />
          </CardContent>
        </Card>

        {/* Address, Slot & Assigned Technician Column */}
        <div className="space-y-6 lg:col-span-5">
          <Card>
            <CardHeader className="border-b border-border-subtle pb-3.5">
              <CardTitle>{pick("Visit checkpoint", "ভিজিটের তথ্য")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4 text-sm">
              <div className="flex items-start gap-2.5">
                <CalendarBlank
                  size={16}
                  className="mt-0.5 shrink-0 text-brand"
                  aria-hidden={true}
                />
                <div>
                  <p className="text-xs text-fg-muted">
                    {pick("Scheduled window", "নির্ধারিত সময়")}
                  </p>
                  <p className="font-medium text-fg-primary">
                    {activeBooking.scheduledDateLabel}
                  </p>
                  <p className="font-mono text-xs text-fg-secondary">
                    {activeBooking.scheduledSlot}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 border-t border-border-subtle pt-4">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-fg-muted"
                  aria-hidden={true}
                />
                <div>
                  <p className="text-xs text-fg-muted">
                    {pick("Sylhet service address", "সিলেটের ঠিকানা")}
                  </p>
                  <p className="text-xs leading-relaxed text-fg-primary">
                    {activeBooking.fullAddress}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4">
                <LinkButton
                  href={`/customer/bookings/${activeBooking.reference}`}
                  variant="outline"
                  size="sm"
                  rightIcon={<ArrowRight size={14} aria-hidden={true} />}
                >
                  {pick("Full booking details", "সম্পূর্ণ বিবরণ")}
                </LinkButton>
                {activeBooking.canReschedule ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setRescheduleOpen(true)}
                  >
                    {pick("Reschedule", "সময় পরিবর্তন")}
                  </Button>
                ) : null}
                {activeBooking.canCancel ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCancelOpen(true)}
                  >
                    {pick("Cancel", "বাতিল")}
                  </Button>
                ) : null}
              </div>
            </CardContent>
          </Card>

          <AssignedTechnicianCard
            technician={activeBooking.technician}
            bookingRef={activeBooking.reference}
            status={activeBooking.status}
          />

          <p className="text-xs text-fg-muted">
            {pick("Need urgent help?", "জরুরি সহায়তা প্রয়োজন?")}{" "}
            <Link
              href={`/customer/support?booking=${encodeURIComponent(activeBooking.reference)}`}
              className="font-medium text-brand-ink hover:underline"
            >
              {pick("Contact Sylhet Support", "সিলেট সাপোর্টে যোগাযোগ করুন")}
            </Link>
          </p>
        </div>
      </div>

      <RescheduleDialog
        open={rescheduleOpen}
        onOpenChange={setRescheduleOpen}
        bookingRef={activeBooking.reference}
        serviceTitle={activeBooking.serviceTitle}
      />

      <CancelBookingDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        bookingRef={activeBooking.reference}
        serviceTitle={activeBooking.serviceTitle}
      />
    </div>
  );
}

export default function CustomerBookingTrackingPage() {
  return (
    <React.Suspense fallback={<SkeletonCard />}>
      <BookingTrackingContent />
    </React.Suspense>
  );
}
