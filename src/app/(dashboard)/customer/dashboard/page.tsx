"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowCounterClockwise,
  ArrowRight,
  Bell,
  CalendarBlank,
  CheckCircle,
  Clock,
  Heart,
  Lifebuoy,
  MapPin,
  Path,
  Plus,
  Receipt,
  Star,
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
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  LinkButton,
} from "@/components/ui";
import { MOCK_SAMPLE_SERVICES } from "@/data/mock-services";
import { formatBDT, formatBDTRange } from "@/lib/format";

export default function CustomerDashboardOverviewPage() {
  const { locale, pick } = useLanguage();
  const {
    profile,
    bookings,
    addresses,
    notifications,
    favoriteServiceIds,
    unreadCount,
  } = useCustomerPortal();

  const [rescheduleRef, setRescheduleRef] = React.useState<string | null>(null);
  const [cancelRef, setCancelRef] = React.useState<string | null>(null);

  const defaultAddress =
    addresses.find((a) => a.isDefault) ?? addresses[0] ?? null;

  const upcomingBookings = React.useMemo(
    () =>
      bookings.filter(
        (b) =>
          b.status === "requested" ||
          b.status === "assigned" ||
          b.status === "in-progress",
      ),
    [bookings],
  );

  const previousBookings = React.useMemo(
    () =>
      bookings
        .filter((b) => b.status === "completed" || b.status === "cancelled")
        .slice(0, 3),
    [bookings],
  );

  const completedCount = React.useMemo(
    () => bookings.filter((b) => b.status === "completed").length,
    [bookings],
  );

  const activeInProgressCount = React.useMemo(
    () =>
      bookings.filter(
        (b) => b.status === "assigned" || b.status === "in-progress",
      ).length,
    [bookings],
  );

  // Synthesize recent activity from latest timeline events across bookings
  const recentActivities = React.useMemo(() => {
    return bookings
      .flatMap((b) =>
        b.timeline
          .filter((ev) => ev.state === "completed" || ev.state === "current")
          .slice(-1)
          .map((ev) => ({
            id: `${b.reference}-${ev.id}`,
            reference: b.reference,
            serviceTitle:
              locale === "bn" ? b.serviceTitleBn : b.serviceTitle,
            label: ev.label,
            detail: ev.description,
            timestamp: ev.timestamp,
          })),
      )
      .slice(0, 4);
  }, [bookings, locale]);

  const nextVisit = upcomingBookings[0] ?? null;
  const nextVisitService = nextVisit
    ? MOCK_SAMPLE_SERVICES.find((s) => s.id === nextVisit.serviceId)
    : undefined;

  const pendingReviewBooking = bookings.find(
    (b) => b.status === "completed" && !b.hasReview,
  );

  const rescheduleTarget = bookings.find((b) => b.reference === rescheduleRef);
  const cancelTarget = bookings.find((b) => b.reference === cancelRef);

  return (
    <div className="space-y-8">
      {/* Welcome Header & Quick Booking Action */}
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-brand-ink">
            {pick("Sylhet Customer Portal · Demo", "সিলেট কাস্টমার পোর্টাল · ডেমো")}
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl">
            {pick(
              `Welcome back, ${profile.name.split(" ")[0]}`,
              `স্বাগতম, ${profile.name.split(" ")[0]}`,
            )}
          </h1>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-fg-secondary">
            {defaultAddress ? (
              <>
                <span className="inline-flex items-center gap-1">
                  <MapPin size={15} className="text-brand" aria-hidden={true} />
                  {defaultAddress.label}: {defaultAddress.flatFloor},{" "}
                  {defaultAddress.areaName}, Sylhet
                </span>
                <span aria-hidden="true">·</span>
              </>
            ) : null}
            <span>
              {pick(
                `${upcomingBookings.length} upcoming ${upcomingBookings.length === 1 ? "visit" : "visits"}`,
                `${upcomingBookings.length}টি আসন্ন ভিজিট`,
              )}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <LinkButton
            href="/customer/tracking"
            variant="outline"
            size="md"
            leftIcon={<Path size={15} aria-hidden={true} />}
          >
            {pick("Track bookings", "বুকিং ট্র্যাক করুন")}
          </LinkButton>
          <LinkButton
            href="/book"
            size="md"
            leftIcon={<Plus size={15} aria-hidden={true} />}
          >
            {pick("Book a new service", "নতুন সার্ভিস বুক করুন")}
          </LinkButton>
        </div>
      </header>

      {/* Booking Status Overview */}
      <section
        aria-label={pick("Booking status overview", "বুকিং অবস্থার সারসংক্ষেপ")}
        className="grid grid-cols-2 gap-3.5 lg:grid-cols-4"
      >
        {[
          {
            label: pick("Upcoming visits", "আসন্ন ভিজিট"),
            value: upcomingBookings.length,
            note: pick("Scheduled & requested", "নির্ধারিত ও অনুরোধকৃত"),
            href: "/customer/bookings",
            Icon: CalendarBlank,
          },
          {
            label: pick("Assigned / active", "নির্ধারিত / চলমান"),
            value: activeInProgressCount,
            note: pick("With technician details", "টেকনিশিয়ান তথ্যসহ"),
            href: "/customer/tracking",
            Icon: Clock,
          },
          {
            label: pick("Completed visits", "সম্পন্ন ভিজিট"),
            value: completedCount,
            note: pick("Ready to rebook or review", "পুনরায় বুক বা রিভিউ করুন"),
            href: "/customer/bookings",
            Icon: CheckCircle,
          },
          {
            label: pick("Saved favorites", "পছন্দের সার্ভিস"),
            value: favoriteServiceIds.length,
            note: pick("Quick 1-click booking", "দ্রুত বুকিংয়ের জন্য"),
            href: "/customer/favorites",
            Icon: Heart,
          },
        ].map(({ label, value, note, href, Icon }) => (
          <Link
            key={label}
            href={href}
            className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-4 transition-colors duration-150 hover:border-border-strong"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-fg-secondary">
                {label}
              </span>
              <Icon size={16} className="text-brand" aria-hidden={true} />
            </div>
            <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-fg-primary">
              {value}
            </p>
            <p className="mt-0.5 truncate text-[11px] text-fg-muted">{note}</p>
          </Link>
        ))}
      </section>

      {/* Upcoming Bookings Spotlight */}
      <section aria-labelledby="next-visit-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="next-visit-heading"
            className="text-sm font-semibold text-fg-primary"
          >
            {pick("Upcoming bookings", "আসন্ন বুকিংসমূহ")}
          </h2>
          <Link
            href="/customer/bookings"
            className="text-xs font-medium text-brand-ink hover:underline"
          >
            {pick(
              `View all (${upcomingBookings.length} upcoming)`,
              `সব দেখুন (${upcomingBookings.length}টি আসন্ন)`,
            )}
          </Link>
        </div>

        {nextVisit ? (
          <Card className="overflow-hidden">
            <div className="grid grid-cols-1 divide-y divide-border-subtle lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Visit Core Details */}
              <div className="p-5 sm:p-6 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-fg-muted">
                    {nextVisit.reference}
                  </span>
                  <BookingStatusBadge status={nextVisit.status} />
                </div>

                <div className="mt-3 flex items-start gap-4">
                  {nextVisitService ? (
                    <div className="relative hidden h-16 w-20 shrink-0 overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-subtle sm:block">
                      <Image
                        src={nextVisitService.imageSrc}
                        alt={nextVisitService.imageAlt}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                  <div>
                    <h3 className="font-display text-2xl font-medium text-fg-primary">
                      <Link
                        href={`/customer/bookings/${nextVisit.reference}`}
                        className="hover:text-brand-ink"
                      >
                        {locale === "bn"
                          ? nextVisit.serviceTitleBn
                          : nextVisit.serviceTitle}
                      </Link>
                    </h3>
                    <p
                      lang={locale === "bn" ? "en" : "bn"}
                      className="text-xs text-fg-muted"
                    >
                      {locale === "bn"
                        ? nextVisit.serviceTitle
                        : nextVisit.serviceTitleBn}
                    </p>
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                  <div className="flex items-start gap-2">
                    <CalendarBlank
                      size={16}
                      className="mt-0.5 shrink-0 text-brand"
                      aria-hidden={true}
                    />
                    <div>
                      <dt className="text-xs text-fg-muted">
                        {pick("Arrival window", "আগমনের সময়")}
                      </dt>
                      <dd className="font-medium text-fg-primary">
                        {nextVisit.scheduledDateLabel}
                      </dd>
                      <dd className="font-mono text-xs text-fg-secondary">
                        {nextVisit.scheduledSlot}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-fg-muted"
                      aria-hidden={true}
                    />
                    <div>
                      <dt className="text-xs text-fg-muted">
                        {pick("Sylhet address", "সিলেটের ঠিকানা")}
                      </dt>
                      <dd className="text-xs leading-relaxed text-fg-primary">
                        {nextVisit.fullAddress}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-border-subtle pt-4">
                  <LinkButton
                    href={`/customer/bookings/${nextVisit.reference}`}
                    size="sm"
                    rightIcon={<ArrowRight size={14} aria-hidden={true} />}
                  >
                    {pick("Details & timeline", "বিস্তারিত ও টাইমলাইন")}
                  </LinkButton>
                  <LinkButton
                    href={`/customer/tracking?ref=${encodeURIComponent(nextVisit.reference)}`}
                    variant="outline"
                    size="sm"
                  >
                    {pick("Track status", "স্ট্যাটাস দেখুন")}
                  </LinkButton>
                  {nextVisit.canReschedule ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setRescheduleRef(nextVisit.reference)}
                    >
                      {pick("Reschedule", "সময় পরিবর্তন")}
                    </Button>
                  ) : null}
                  {nextVisit.canCancel ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCancelRef(nextVisit.reference)}
                    >
                      {pick("Cancel", "বাতিল")}
                    </Button>
                  ) : null}
                </div>
              </div>

              {/* Assigned Technician & Estimate Column */}
              <div className="flex flex-col justify-between bg-subtle/40 p-5 sm:p-6 lg:col-span-5">
                <div>
                  <p className="text-xs font-medium text-fg-muted">
                    {pick("Assigned technician", "নির্ধারিত টেকনিশিয়ান")}
                  </p>
                  {nextVisit.technician ? (
                    <div className="mt-2.5 flex items-start gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-default bg-surface text-brand-ink">
                        <UserCircle size={22} aria-hidden={true} />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-fg-primary">
                          {nextVisit.technician.name}
                        </p>
                        <p className="text-xs text-fg-secondary">
                          {nextVisit.technician.tradeTitle} ·{" "}
                          <span className="font-mono">
                            {nextVisit.technician.badgeCode}
                          </span>
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
                          {nextVisit.technician.arrivalNote}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-2 text-xs leading-relaxed text-fg-secondary">
                      {pick(
                        "Nearfix Sylhet coordination is matching a specialist for this visit.",
                        "Nearfix সিলেট ডেস্ক এই ভিজিটের জন্য উপযুক্ত টেকনিশিয়ান নির্ধারণ করছে।",
                      )}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex items-baseline justify-between border-t border-border-subtle pt-4">
                  <span className="text-xs text-fg-muted">
                    {pick("Sample estimate", "আনুমানিক খরচ")} ({nextVisit.paymentMethod})
                  </span>
                  <span className="font-mono text-base font-semibold tabular-nums text-fg-primary">
                    {formatBDTRange(
                      nextVisit.estimatedMinBDT,
                      nextVisit.estimatedMaxBDT,
                    )}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ) : (
          <EmptyState
            title={pick("No upcoming visits scheduled", "কোনো আসন্ন ভিজিট নেই")}
            description={pick(
              "When you book a home repair, cleaning, or AC service in Sylhet, your visit details appear here.",
              "সিলেটে কোনো হোম সার্ভিস বুক করলে আপনার ভিজিটের তথ্য এখানে দেখা যাবে।",
            )}
            action={
              <LinkButton href="/book" size="sm">
                {pick("Book a home service", "হোম সার্ভিস বুক করুন")}
              </LinkButton>
            }
          />
        )}

        {/* Secondary Upcoming Visits Compact List */}
        {upcomingBookings.length > 1 ? (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {upcomingBookings.slice(1, 3).map((item) => (
              <Card key={item.reference} variant="interactive" className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] text-fg-muted">
                      {item.reference}
                    </span>
                    <h3 className="mt-0.5 text-sm font-semibold text-fg-primary">
                      <Link
                        href={`/customer/bookings/${item.reference}`}
                        className="hover:text-brand-ink"
                      >
                        {locale === "bn"
                          ? item.serviceTitleBn
                          : item.serviceTitle}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs text-fg-secondary">
                      {item.scheduledDateLabel} · {item.areaName}, Sylhet
                    </p>
                  </div>
                  <BookingStatusBadge status={item.status} />
                </div>
              </Card>
            ))}
          </div>
        ) : null}
      </section>

      {/* Pending Review Prompt */}
      {pendingReviewBooking ? (
        <div className="flex flex-col items-start justify-between gap-4 rounded-[var(--radius-lg)] border border-brand-border bg-brand-subtle/50 p-4 sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-brand-border bg-surface text-brand-ink">
              <Star size={18} aria-hidden={true} />
            </span>
            <div>
              <p className="text-sm font-semibold text-fg-primary">
                {pick(
                  `How was your ${pendingReviewBooking.serviceTitle}?`,
                  `আপনার ${pendingReviewBooking.serviceTitleBn} অভিজ্ঞতা কেমন ছিল?`,
                )}
              </p>
              <p className="text-xs text-fg-secondary">
                {pick(
                  `Completed on ${pendingReviewBooking.scheduledDateLabel} · Share quick feedback on punctuality and workmanship.`,
                  `সম্পন্ন হয়েছে ${pendingReviewBooking.scheduledDateLabel} · সময়ানুবর্তিতা ও কাজের মান নিয়ে মতামত দিন।`,
                )}
              </p>
            </div>
          </div>
          <LinkButton
            href="/customer/reviews"
            className="shrink-0"
            size="sm"
            variant="primary"
          >
            {pick("Leave review", "রিভিউ দিন")}
          </LinkButton>
        </div>
      ) : null}

      {/* Account Quick Shortcuts */}
      <section
        aria-label={pick("Account quick links", "অ্যাকাউন্ট শর্টকাট")}
        className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {[
          {
            title: pick("Saved addresses", "সংরক্ষিত ঠিকানা"),
            meta: pick(
              `${addresses.length} Sylhet locations`,
              `${addresses.length}টি সিলেটের ঠিকানা`,
            ),
            href: "/customer/addresses",
            Icon: MapPin,
          },
          {
            title: pick("Payment history", "পেমেন্ট ইতিহাস"),
            meta: pick("Itemized demo receipts", "বিস্তারিত ডেমো রসিদ"),
            href: "/customer/payments",
            Icon: Receipt,
          },
          {
            title: pick("Notifications", "বিজ্ঞপ্তি"),
            meta:
              unreadCount > 0
                ? pick(
                    `${unreadCount} unread updates`,
                    `${unreadCount}টি অপঠিত আপডেট`,
                  )
                : pick("All caught up", "সব আপডেট দেখা হয়েছে"),
            href: "/customer/notifications",
            Icon: Bell,
          },
          {
            title: pick("Customer support", "কাস্টমার সাপোর্ট"),
            meta: pick(
              "Reschedule or report issue",
              "সময় পরিবর্তন বা সহায়তা",
            ),
            href: "/customer/support",
            Icon: Lifebuoy,
          },
        ].map(({ title, meta, href, Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3.5 rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-4 transition-colors duration-150 hover:border-border-strong"
          >
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-border-subtle bg-subtle text-brand-ink">
              <Icon size={18} aria-hidden={true} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-fg-primary">{title}</p>
              <p className="truncate text-xs text-fg-muted">{meta}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* Previous Bookings + Recent Activity + Notifications */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-6">
          <CardHeader className="flex-row items-center justify-between border-b border-border-subtle pb-4">
            <CardTitle>{pick("Previous bookings", "পূর্ববর্তী বুকিং")}</CardTitle>
            <Link
              href="/customer/bookings"
              className="text-xs font-medium text-brand-ink hover:underline"
            >
              {pick("See all", "সব দেখুন")}
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-border-subtle p-0">
            {previousBookings.map((booking) => (
              <div
                key={booking.reference}
                className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/customer/bookings/${booking.reference}`}
                      className="text-sm font-semibold text-fg-primary hover:text-brand-ink"
                    >
                      {locale === "bn"
                        ? booking.serviceTitleBn
                        : booking.serviceTitle}
                    </Link>
                    <BookingStatusBadge status={booking.status} />
                  </div>
                  <p className="mt-1 text-xs text-fg-muted">
                    <span className="font-mono">{booking.reference}</span> ·{" "}
                    {booking.scheduledDateLabel} · {booking.areaName}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  {booking.finalAmountBDT !== undefined ? (
                    <span className="font-mono text-sm font-medium tabular-nums text-fg-primary">
                      {formatBDT(booking.finalAmountBDT)}
                    </span>
                  ) : null}
                  <LinkButton
                    href={`/book?service=${booking.serviceSlug}&area=${booking.areaId}`}
                    variant="outline"
                    size="sm"
                    leftIcon={
                      <ArrowCounterClockwise size={14} aria-hidden={true} />
                    }
                  >
                    {pick("Rebook", "পুনরায় বুক")}
                  </LinkButton>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-3">
          <CardHeader className="border-b border-border-subtle pb-4">
            <CardTitle>{pick("Recent activity", "সাম্প্রতিক কার্যক্রম")}</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border-subtle p-0">
            {recentActivities.map((act) => (
              <div key={act.id} className="px-5 py-3.5">
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={`/customer/tracking?ref=${encodeURIComponent(act.reference)}`}
                    className="font-mono text-[11px] font-medium text-brand-ink hover:underline"
                  >
                    {act.reference}
                  </Link>
                  <span className="text-[11px] text-fg-muted">
                    {act.timestamp}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold text-fg-primary">
                  {act.label}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-fg-secondary">
                  {act.detail}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Notifications Preview */}
        <Card className="lg:col-span-3">
          <CardHeader className="flex-row items-center justify-between border-b border-border-subtle pb-4">
            <div className="flex items-center gap-2">
              <CardTitle>{pick("Notifications", "বিজ্ঞপ্তি")}</CardTitle>
              {unreadCount > 0 ? (
                <Badge variant="brand">{unreadCount}</Badge>
              ) : null}
            </div>
            <Link
              href="/customer/notifications"
              className="text-xs font-medium text-brand-ink hover:underline"
            >
              {pick("View all", "সব")}
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-border-subtle p-0">
            {notifications.slice(0, 3).map((item) => (
              <div key={item.id} className="px-5 py-3.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold text-fg-primary">
                    {item.title}
                  </p>
                  {item.unread ? (
                    <span
                      className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand"
                      aria-label="Unread notification"
                    />
                  ) : null}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                  {item.message}
                </p>
                <p className="mt-1 text-[11px] text-fg-muted">{item.timeAgo}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Shared Action Dialogs */}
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
