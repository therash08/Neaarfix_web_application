"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowCounterClockwise,
  ArrowRight,
  Bell,
  CalendarBlank,
  MapPin,
  Path,
  PencilSimple,
  Plus,
  Star,
  UserCircle,
} from "@phosphor-icons/react";
import {
  CancelBookingDialog,
  RescheduleDialog,
} from "@/components/dashboard/booking-action-dialogs";
import { BookingStatusBadge } from "@/components/dashboard/booking-status-badge";
import { useCustomerPortal } from "@/components/dashboard/customer-portal-context";
import { DemoCustomerLivePanel } from "@/components/demo/demo-customer-live-panel";
import { useLanguage } from "@/components/i18n/language-provider";
import { Button, EmptyState, LinkButton } from "@/components/ui";
import { getAreaById } from "@/data/mock-areas";
import { MOCK_SAMPLE_SERVICES } from "@/data/mock-services";
import { formatServiceItemPrice } from "@/data/service-pricing";
import { formatBDT, formatBDTRange } from "@/lib/format";
import { formatBDPhoneDisplay } from "@/lib/phone";

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "NF";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const QUICK_BOOK_IDS = [
  "svc-ac-basic-wash",
  "svc-elec-switch-socket",
  "svc-plumb-leak",
  "svc-tech-inspection",
];

const RECOMMENDED_IDS = [
  "svc-clean-bathroom",
  "svc-appliance-fridge",
  "svc-paint-touchup",
];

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
  const defaultArea = getAreaById(profile.defaultAreaId);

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

  const quickBookServices = React.useMemo(
    () =>
      QUICK_BOOK_IDS.map((id) =>
        MOCK_SAMPLE_SERVICES.find((s) => s.id === id),
      ).filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [],
  );

  const recommendedServices = React.useMemo(
    () =>
      RECOMMENDED_IDS.map((id) =>
        MOCK_SAMPLE_SERVICES.find((s) => s.id === id),
      ).filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [],
  );

  const nextVisit = upcomingBookings[0] ?? null;
  const nextVisitService = nextVisit
    ? MOCK_SAMPLE_SERVICES.find((s) => s.id === nextVisit.serviceId)
    : undefined;

  const pendingReviewBooking = bookings.find(
    (b) => b.status === "completed" && !b.hasReview,
  );

  const rescheduleTarget = bookings.find((b) => b.reference === rescheduleRef);
  const cancelTarget = bookings.find((b) => b.reference === cancelRef);
  const firstName = profile.name.trim().split(/\s+/)[0] || profile.name;

  return (
    <div className="space-y-10">
      <DemoCustomerLivePanel />
      {/* Personalized Welcome + Profile Summary Band */}
      <header className="flex flex-col justify-between gap-6 border-b border-border-subtle pb-7 lg:flex-row lg:items-end">
        <div className="flex items-start gap-4">
          <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-subtle font-display text-lg font-semibold text-brand-ink">
            {profile.avatarPreviewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.avatarPreviewUrl}
                alt={profile.name}
                className="h-full w-full object-cover"
              />
            ) : (
              getInitials(profile.name)
            )}
          </div>

          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.09em] text-brand-ink">
              {pick("Customer Home · Sylhet", "কাস্টমার হোম · সিলেট")}
            </p>
            <h1 className="mt-1 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-[2.25rem]">
              {pick(`Welcome back, ${firstName}`, `স্বাগতম, ${firstName}`)}
            </h1>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-fg-secondary sm:text-sm">
              <span className="font-medium text-fg-primary">{profile.name}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-xs">
                {formatBDPhoneDisplay(profile.phone)}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {defaultAddress
                  ? `${defaultAddress.areaName}, Sylhet`
                  : `${locale === "bn" ? defaultArea.nameBn : defaultArea.name}, Sylhet`}
              </span>
              <Link
                href="/customer/profile"
                className="inline-flex items-center gap-1 text-xs font-medium text-brand-ink hover:underline"
              >
                <PencilSimple size={12} aria-hidden={true} />
                {pick("Edit profile", "প্রোফাইল সম্পাদনা")}
              </Link>
            </p>
          </div>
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

      {/* Colourful 4-Column Status Summary Strip */}
      <section
        aria-label={pick("Booking status overview", "বুকিং অবস্থার সারসংক্ষেপ")}
        className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
      >
        {[
          {
            label: pick("Upcoming visits", "আসন্ন ভিজিট"),
            value: upcomingBookings.length,
            note: pick("Scheduled & requested", "নির্ধারিত ও অনুরোধকৃত"),
            href: "/customer/bookings",
            barClass: "bg-accent-sky",
            bgClass: "border-accent-sky-border/80 bg-accent-sky-bg/50",
            valueClass: "text-accent-sky-fg",
          },
          {
            label: pick("Active / assigned", "চলমান / নির্ধারিত"),
            value: activeInProgressCount,
            note: pick("With technician details", "টেকনিশিয়ান তথ্যসহ"),
            href: "/customer/tracking",
            barClass: "bg-brand",
            bgClass: "border-brand-border/80 bg-brand-wash/65",
            valueClass: "text-brand",
          },
          {
            label: pick("Completed visits", "সম্পন্ন ভিজিট"),
            value: completedCount,
            note: pick("Ready to rebook or review", "পুনরায় বুক বা রিভিউ"),
            href: "/customer/bookings",
            barClass: "bg-accent-emerald",
            bgClass: "border-accent-emerald-border/80 bg-accent-emerald-bg/55",
            valueClass: "text-accent-emerald-fg",
          },
          {
            label: pick("Saved favorites", "পছন্দের সার্ভিস"),
            value: favoriteServiceIds.length,
            note: pick("Quick booking list", "দ্রুত বুকিং তালিকা"),
            href: "/customer/favorites",
            barClass: "bg-accent-amber",
            bgClass: "border-accent-amber-border/80 bg-accent-amber-bg/55",
            valueClass: "text-accent-amber-fg",
          },
        ].map(({ label, value, note, href, barClass, bgClass, valueClass }) => (
          <Link
            key={label}
            href={href}
            className={`group overflow-hidden rounded-[14px] border shadow-[var(--shadow-xs)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-sm)] ${bgClass}`}
          >
            <div className={`h-1 w-full ${barClass}`} aria-hidden="true" />
            <div className="p-4 sm:p-5">
              <span className="text-xs font-semibold text-fg-secondary">
                {label}
              </span>
              <p className={`mt-1.5 font-mono text-2xl font-bold tabular-nums ${valueClass}`}>
                {value}
              </p>
              <p className="mt-0.5 text-[11px] text-fg-muted">{note}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* Upcoming Bookings Spotlight + Booking Progress */}
      <section aria-labelledby="next-visit-heading" className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <h2
              id="next-visit-heading"
              className="font-display text-2xl font-medium text-fg-primary"
            >
              {pick("Upcoming bookings", "আসন্ন বুকিংসমূহ")}
            </h2>
            <p className="text-xs text-fg-secondary">
              {pick(
                "Track visit progress, assigned specialist details, or adjust your arrival window.",
                "ভিজিটের অগ্রগতি, নির্ধারিত টেকনিশিয়ান এবং সময়সূচি এখান থেকে পরিচালনা করুন।",
              )}
            </p>
          </div>
          <Link
            href="/customer/bookings"
            className="shrink-0 text-xs font-semibold text-brand-ink hover:underline"
          >
            {pick(
              `View all (${upcomingBookings.length})`,
              `সব দেখুন (${upcomingBookings.length})`,
            )}
          </Link>
        </div>

        {nextVisit ? (
          <div className="overflow-hidden rounded-[var(--radius-lg)] border-l-2 border-brand bg-surface">
            <div className="grid grid-cols-1 divide-y divide-border-subtle lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Visit Details & Progress Timeline */}
              <div className="p-6 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-fg-muted">
                    {nextVisit.reference}
                  </span>
                  <BookingStatusBadge status={nextVisit.status} />
                </div>

                <div className="mt-3.5 flex items-start gap-4">
                  {nextVisitService ? (
                    <div className="relative hidden h-16 w-22 shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-subtle sm:block">
                      <Image
                        src={nextVisitService.imageSrc}
                        alt={nextVisitService.imageAlt}
                        fill
                        sizes="88px"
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

                {/* Inline Booking Progress Track */}
                <ol
                  aria-label={pick("Booking progress", "বুকিংয়ের অগ্রগতি")}
                  className="mt-5 grid grid-cols-2 gap-3 border-y border-border-subtle py-4 sm:grid-cols-4"
                >
                  {nextVisit.timeline.map((step, idx) => (
                    <li key={step.id} className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`inline-block h-2 w-2 rounded-full ${
                            step.state === "completed"
                              ? "bg-success-solid"
                              : step.state === "current"
                                ? "bg-brand"
                                : "bg-border-strong"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[10px] text-fg-muted">
                          0{idx + 1}
                        </span>
                      </div>
                      <p
                        className={`text-xs leading-snug ${
                          step.state === "current"
                            ? "font-semibold text-fg-primary"
                            : step.state === "completed"
                              ? "font-medium text-fg-secondary"
                              : "text-fg-muted"
                        }`}
                      >
                        {step.label}
                      </p>
                    </li>
                  ))}
                </ol>

                <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                  <div className="flex items-start gap-2">
                    <CalendarBlank
                      size={16}
                      className="mt-0.5 shrink-0 text-brand-ink"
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

                <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-2">
                  <LinkButton
                    href={`/customer/bookings/${nextVisit.reference}`}
                    size="sm"
                    rightIcon={<ArrowRight size={14} aria-hidden={true} />}
                  >
                    {pick("Details & timeline", "বিস্তারিত ও টাইমলাইন")}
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

              {/* Assigned Technician & Estimate */}
              <div className="flex flex-col justify-between bg-subtle/60 p-6 lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.07em] text-fg-muted">
                    {pick("Assigned technician", "নির্ধারিত টেকনিশিয়ান")}
                  </p>
                  {nextVisit.technician ? (
                    <div className="mt-3 flex items-start gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface text-brand-ink">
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
                    <p className="mt-2.5 text-xs leading-relaxed text-fg-secondary">
                      {pick(
                        "Nearfix Sylhet coordination is matching a specialist for this visit.",
                        "Nearfix সিলেট ডেস্ক এই ভিজিটের জন্য উপযুক্ত টেকনিশিয়ান নির্ধারণ করছে।",
                      )}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-baseline justify-between border-t border-border-subtle pt-4">
                  <span className="text-xs text-fg-muted">
                    {pick("Demo estimate", "আনুমানিক খরচ")} ({nextVisit.paymentMethod})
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
          </div>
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

        {/* Secondary Upcoming Visits (Clean Hairline Rows) */}
        {upcomingBookings.length > 1 ? (
          <div className="divide-y divide-border-subtle border-y border-border-subtle">
            {upcomingBookings.slice(1, 3).map((item) => (
              <div
                key={item.reference}
                className="flex flex-wrap items-center justify-between gap-3 py-3.5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/customer/bookings/${item.reference}`}
                      className="text-sm font-semibold text-fg-primary hover:text-brand-ink"
                    >
                      {locale === "bn" ? item.serviceTitleBn : item.serviceTitle}
                    </Link>
                    <span className="font-mono text-[11px] text-fg-muted">
                      {item.reference}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-fg-secondary">
                    {item.scheduledDateLabel} · {item.scheduledSlot} ·{" "}
                    {item.areaName}, Sylhet
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <BookingStatusBadge status={item.status} />
                  <Link
                    href={`/customer/bookings/${item.reference}`}
                    className="text-xs font-medium text-brand-ink hover:underline"
                  >
                    {pick("Details", "বিস্তারিত")}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </section>

      {/* Pending Review Prompt (Quiet Left Accent Strip) */}
      {pendingReviewBooking ? (
        <div className="flex flex-col items-start justify-between gap-4 border-l-2 border-brand bg-surface px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Star
              size={18}
              className="mt-0.5 shrink-0 text-brand-ink"
              aria-hidden={true}
            />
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
          <LinkButton href="/customer/reviews" className="shrink-0" size="sm">
            {pick("Leave review", "রিভিউ দিন")}
          </LinkButton>
        </div>
      ) : null}

      {/* Quick Service Booking Actions (Centralized Affordable Prices) */}
      <section aria-labelledby="quick-book-heading" className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="quick-book-heading"
            className="font-display text-2xl font-medium text-fg-primary"
          >
            {pick("Quick service booking", "দ্রুত সার্ভিস বুকিং")}
          </h2>
          <Link
            href="/services"
            className="text-xs font-semibold text-brand-ink hover:underline"
          >
            {pick("Browse all 25 services", "সকল সার্ভিস দেখুন")}
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {quickBookServices.map((svc) => (
            <Link
              key={svc.id}
              href={`/book?service=${svc.slug}&area=${profile.defaultAreaId}`}
              className="group flex flex-col justify-between rounded-[var(--radius-lg)] bg-surface p-4 transition-shadow duration-150 hover:shadow-[var(--shadow-sm)]"
            >
              <div>
                <p className="text-sm font-semibold text-fg-primary group-hover:text-brand-ink">
                  {locale === "bn" ? svc.titleBn : svc.title}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-fg-secondary">
                  {svc.summary}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-3">
                <span className="font-mono text-xs font-semibold text-fg-primary">
                  {formatServiceItemPrice(svc, locale)}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink">
                  {pick("Book", "বুক করুন")}
                  <ArrowRight size={12} aria-hidden={true} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Relevant Service Recommendations (Image-Led Editorial Strip) */}
      <section aria-labelledby="recommended-heading" className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <h2
              id="recommended-heading"
              className="font-display text-2xl font-medium text-fg-primary"
            >
              {pick("Recommended for Sylhet homes", "সিলেটের বাসার জন্য প্রস্তাবিত")}
            </h2>
            <p className="text-xs text-fg-secondary">
              {pick(
                "Everyday maintenance services with transparent starter BDT estimates.",
                "স্পষ্ট প্রাথমিক নমুনা মূল্যসহ দৈনন্দিন রক্ষণাবেক্ষণ সেবা।",
              )}
            </p>
          </div>
          <Link
            href="/customer/favorites"
            className="text-xs font-semibold text-brand-ink hover:underline"
          >
            {pick("Saved favorites", "পছন্দের তালিকা")}
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {recommendedServices.map((svc) => (
            <article key={svc.id} className="group flex flex-col">
              <Link
                href={`/services/${svc.slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] bg-subtle"
              >
                <Image
                  src={svc.imageSrc}
                  alt={svc.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </Link>
              <h3 className="mt-3 font-display text-lg font-medium text-fg-primary">
                <Link
                  href={`/services/${svc.slug}`}
                  className="hover:text-brand-ink"
                >
                  {locale === "bn" ? svc.titleBn : svc.title}
                </Link>
              </h3>
              <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-fg-secondary">
                {svc.summary}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-border-subtle pt-2.5 text-xs">
                <span className="font-mono font-semibold text-fg-primary">
                  {formatServiceItemPrice(svc, locale)}
                </span>
                <Link
                  href={`/book?service=${svc.slug}&area=${profile.defaultAreaId}`}
                  className="font-semibold text-brand-ink hover:underline"
                >
                  {pick("Request visit →", "বুক করুন →")}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Previous Bookings + Recent Service Activity + Notifications (Open Split Surface) */}
      <div className="grid grid-cols-1 gap-8 border-t border-border-subtle pt-8 lg:grid-cols-12">
        {/* Previous Bookings */}
        <section className="lg:col-span-6">
          <div className="flex items-center justify-between pb-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.07em] text-fg-primary">
              {pick("Previous bookings", "পূর্ববর্তী বুকিং")}
            </h2>
            <Link
              href="/customer/bookings"
              className="text-xs font-medium text-brand-ink hover:underline"
            >
              {pick("See all", "সব দেখুন")}
            </Link>
          </div>
          <div className="divide-y divide-border-subtle rounded-[var(--radius-lg)] bg-surface">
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
          </div>
        </section>

        {/* Recent Service Activity */}
        <section className="lg:col-span-3">
          <div className="flex items-center justify-between pb-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.07em] text-fg-primary">
              {pick("Recent activity", "সাম্প্রতিক কার্যক্রম")}
            </h2>
          </div>
          <div className="divide-y divide-border-subtle rounded-[var(--radius-lg)] bg-surface">
            {recentActivities.map((act) => (
              <div key={act.id} className="px-4 py-3.5">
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
          </div>
        </section>

        {/* Notifications Preview */}
        <section className="lg:col-span-3">
          <div className="flex items-center justify-between pb-3">
            <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.07em] text-fg-primary">
              <Bell size={14} className="text-brand-ink" aria-hidden={true} />
              {pick("Notifications", "বিজ্ঞপ্তি")}
              {unreadCount > 0 ? (
                <span className="font-mono text-xs text-brand-ink">
                  ({unreadCount})
                </span>
              ) : null}
            </h2>
            <Link
              href="/customer/notifications"
              className="text-xs font-medium text-brand-ink hover:underline"
            >
              {pick("View all", "সব")}
            </Link>
          </div>
          <div className="divide-y divide-border-subtle rounded-[var(--radius-lg)] bg-surface">
            {notifications.slice(0, 3).map((item) => (
              <div key={item.id} className="px-4 py-3.5">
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
          </div>
        </section>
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
