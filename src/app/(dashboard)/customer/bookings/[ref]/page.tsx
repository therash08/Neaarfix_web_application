"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowCounterClockwise,
  ArrowLeft,
  CalendarBlank,
  CreditCard,
  Info,
  MapPin,
  Path,
  Star,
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
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  LinkButton,
} from "@/components/ui";
import { CANCELLATION_POLICY_POINTS } from "@/data/mock-booking";
import { formatBDT, formatBDTRange } from "@/lib/format";

export default function CustomerBookingDetailsPage() {
  const params = useParams<{ ref: string }>();
  const refParam = decodeURIComponent(params.ref ?? "");
  const { locale, pick } = useLanguage();
  const { bookings } = useCustomerPortal();

  const [rescheduleOpen, setRescheduleOpen] = React.useState(false);
  const [cancelOpen, setCancelOpen] = React.useState(false);

  const booking = bookings.find((b) => b.reference === refParam);

  if (!booking) {
    return (
      <EmptyState
        title={pick(`Booking ${refParam} not found`, `${refParam} বুকিং পাওয়া যায়নি`)}
        description={pick(
          "This demo booking reference does not exist in your local customer portal list.",
          "এই ডেমো বুকিং রেফারেন্সটি আপনার লোকাল তালিকায় নেই।",
        )}
        action={
          <LinkButton href="/customer/bookings" size="sm">
            {pick("Return to My Bookings", "আমার বুকিংয়ে ফিরুন")}
          </LinkButton>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/customer/bookings"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-secondary hover:text-fg-primary"
        >
          <ArrowLeft size={14} aria-hidden={true} />
          <span>{pick("Back to My Bookings", "আমার বুকিংয়ে ফিরুন")}</span>
        </Link>
        <span className="font-mono text-xs text-fg-muted">
          {pick("Reference ·", "রেফারেন্স ·")} {booking.reference}
        </span>
      </div>

      {/* Booking Header */}
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
        <div>
          <BookingStatusBadge status={booking.status} />
          <h1 className="mt-2.5 font-display text-3xl font-medium leading-tight text-fg-primary">
            {locale === "bn" ? booking.serviceTitleBn : booking.serviceTitle}
          </h1>
          <p
            lang={locale === "bn" ? "en" : "bn"}
            className="mt-0.5 text-sm text-fg-muted"
          >
            {locale === "bn" ? booking.serviceTitle : booking.serviceTitleBn}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <LinkButton
            href={`/customer/tracking?ref=${encodeURIComponent(booking.reference)}`}
            variant="outline"
            size="sm"
            leftIcon={<Path size={14} aria-hidden={true} />}
          >
            {pick("Tracking view", "ট্র্যাকিং দেখুন")}
          </LinkButton>
          {booking.canReschedule ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setRescheduleOpen(true)}
            >
              {pick("Reschedule", "সময় পরিবর্তন")}
            </Button>
          ) : null}
          {booking.canCancel ? (
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setCancelOpen(true)}
            >
              {pick("Cancel booking", "বাতিল করুন")}
            </Button>
          ) : null}
          <LinkButton
            href={`/book?service=${booking.serviceSlug}&area=${booking.areaId}`}
            variant={booking.canReschedule ? "secondary" : "primary"}
            size="sm"
            leftIcon={<ArrowCounterClockwise size={14} aria-hidden={true} />}
          >
            {pick("Rebook", "পুনরায় বুক")}
          </LinkButton>
        </div>
      </header>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: Timeline + Technician + Service Summary (7 cols) */}
        <div className="space-y-6 lg:col-span-7">
          <Card>
            <CardHeader className="border-b border-border-subtle pb-3.5">
              <CardTitle>
                {pick("Booking status timeline", "বুকিং স্ট্যাটাস টাইমলাইন")}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-5">
              <BookingTimeline events={booking.timeline} />
            </CardContent>
          </Card>

          <section aria-labelledby="assigned-tech-heading" className="space-y-2.5">
            <h2
              id="assigned-tech-heading"
              className="text-sm font-semibold text-fg-primary"
            >
              {pick("Assigned technician details", "নির্ধারিত টেকনিশিয়ানের তথ্য")}
            </h2>
            <AssignedTechnicianCard
              technician={booking.technician}
              bookingRef={booking.reference}
              status={booking.status}
            />
          </section>

          <Card>
            <CardHeader className="border-b border-border-subtle pb-3.5">
              <CardTitle>
                {pick("Service scope & notes", "কাজের বিবরণ ও নোট")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4 text-sm">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-fg-muted">
                    {pick("Package & quantity", "প্যাকেজ ও পরিমাণ")}
                  </p>
                  <p className="mt-0.5 font-medium text-fg-primary">
                    {booking.packageName}
                    {booking.quantity > 1 ? ` · Qty ${booking.quantity}` : ""}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-fg-muted">
                    {pick("Service details page", "সার্ভিসের বিস্তারিত")}
                  </p>
                  <Link
                    href={`/services/${booking.serviceSlug}`}
                    className="mt-0.5 inline-block text-xs font-medium text-brand-ink hover:underline"
                  >
                    {pick(
                      "View full inclusions & prep checklist",
                      "অন্তর্ভুক্ত কাজ ও প্রস্তুতি দেখুন",
                    )}
                  </Link>
                </div>
              </div>

              <div className="border-t border-border-subtle pt-4">
                <p className="text-xs text-fg-muted">
                  {pick("Issue description", "সমস্যার বিবরণ")}
                </p>
                <p className="mt-1 leading-relaxed text-fg-secondary">
                  {booking.issueNotes}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Schedule, Address, Estimate & Policy (5 cols) */}
        <div className="space-y-6 lg:col-span-5">
          <Card>
            <CardHeader className="border-b border-border-subtle pb-3.5">
              <CardTitle>{pick("Visit summary", "ভিজিট সারসংক্ষেপ")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4 text-sm">
              <div className="flex items-start gap-3">
                <CalendarBlank
                  size={17}
                  className="mt-0.5 shrink-0 text-brand"
                  aria-hidden={true}
                />
                <div>
                  <p className="text-xs text-fg-muted">
                    {pick("Scheduled arrival", "নির্ধারিত সময়")}
                  </p>
                  <p className="font-medium text-fg-primary">
                    {booking.scheduledDateLabel}
                  </p>
                  <p className="font-mono text-xs text-fg-secondary">
                    {booking.scheduledSlot}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-border-subtle pt-4">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-fg-muted"
                  aria-hidden={true}
                />
                <div>
                  <p className="text-xs text-fg-muted">
                    {pick("Sylhet service address", "সিলেটের ঠিকানা")}
                  </p>
                  <p className="leading-relaxed text-fg-primary">
                    {booking.fullAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-border-subtle pt-4">
                <CreditCard
                  size={17}
                  className="mt-0.5 shrink-0 text-fg-muted"
                  aria-hidden={true}
                />
                <div className="flex-1">
                  <p className="text-xs text-fg-muted">
                    {booking.finalAmountBDT !== undefined
                      ? pick("Settled amount (demo)", "চূড়ান্ত বিল (ডেমো)")
                      : pick("Sample BDT estimate", "নমুনা আনুমানিক খরচ")}
                  </p>
                  <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-fg-primary">
                    {booking.finalAmountBDT !== undefined
                      ? formatBDT(booking.finalAmountBDT)
                      : formatBDTRange(
                          booking.estimatedMinBDT,
                          booking.estimatedMaxBDT,
                        )}
                  </p>
                  <p className="mt-0.5 text-xs text-fg-secondary">
                    {booking.paymentMethod}
                  </p>
                </div>
              </div>

              {booking.status === "completed" && !booking.hasReview ? (
                <div className="border-t border-border-subtle pt-4">
                  <LinkButton
                    href="/customer/reviews"
                    size="md"
                    className="w-full"
                    leftIcon={<Star size={15} aria-hidden={true} />}
                  >
                    {pick("Rate & review this visit", "এই ভিজিটটি রিভিউ করুন")}
                  </LinkButton>
                </div>
              ) : null}
            </CardContent>
          </Card>

          <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-subtle/60 p-4 text-xs leading-relaxed text-fg-secondary">
            <div className="flex items-center gap-2 font-semibold text-fg-primary">
              <Info size={15} className="text-brand" aria-hidden={true} />
              <span>
                {pick("Rescheduling & cancellation", "সময় পরিবর্তন ও বাতিল নীতি")}
              </span>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              {CANCELLATION_POLICY_POINTS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <RescheduleDialog
        open={rescheduleOpen}
        onOpenChange={setRescheduleOpen}
        bookingRef={booking.reference}
        serviceTitle={booking.serviceTitle}
      />

      <CancelBookingDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        bookingRef={booking.reference}
        serviceTitle={booking.serviceTitle}
      />
    </div>
  );
}
