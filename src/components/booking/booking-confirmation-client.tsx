"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CalendarBlank,
  CheckCircle,
  CreditCard,
  EnvelopeSimple,
  Info,
  MapPin,
  Phone,
  Printer,
  Wrench,
} from "@phosphor-icons/react";
import { Badge, Button, LinkButton } from "@/components/ui";
import { CANCELLATION_POLICY_POINTS } from "@/data/mock-booking";
import { NEARFIX_SUPPORT_CONTACT } from "@/data/support-contact";
import { formatBDTRange } from "@/lib/format";
import type { ConfirmedDemoBooking } from "@/types/booking";
import { CONFIRMED_BOOKING_STORAGE_KEY } from "./booking-flow-client";
import { BookingProgress } from "./booking-progress";

const DISPATCH_TIMELINE = [
  {
    title: "Booking request recorded",
    detail: "Your service details and Sylhet arrival window have been logged.",
    done: true,
  },
  {
    title: "Nearfix dispatch review",
    detail:
      "Coordination team verifies your neighborhood slot and assigns a suitable technician.",
    done: false,
  },
  {
    title: "Technician arrival & on-site scope",
    detail:
      "Technician inspects the issue and confirms exact labor and any spare parts before work starts.",
    done: false,
  },
];

export function BookingConfirmationClient() {
  const searchParams = useSearchParams();
  const refFromUrl = searchParams.get("ref");
  const [booking, setBooking] = React.useState<ConfirmedDemoBooking | null>(
    null,
  );
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(CONFIRMED_BOOKING_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ConfirmedDemoBooking;
        setBooking(parsed);
      }
    } catch {
      // Ignore parse failures
    } finally {
      setLoaded(true);
    }
  }, []);

  if (!loaded) {
    return (
      <div className="space-y-6">
        <BookingProgress currentStep={7} maxReachedStep={7} />
        <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-8 text-sm text-fg-muted">
          Loading demo confirmation summary...
        </div>
      </div>
    );
  }

  const demoRef = booking?.reference ?? refFromUrl ?? "NF-DEMO-PREVIEW";

  return (
    <div className="space-y-8">
      <BookingProgress currentStep={7} maxReachedStep={7} />

      {/* Confirmation Hero Panel */}
      <section className="rounded-[var(--radius-xl)] border border-border-default bg-surface p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-start">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-success-border bg-success-bg text-success-fg">
              <CheckCircle size={26} weight="fill" aria-hidden={true} />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="success" dot>
                  Request received (Demo)
                </Badge>
                <Badge variant="neutral">Frontend Prototype</Badge>
              </div>
              <h1 className="mt-2.5 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl">
                Your service request is confirmed
              </h1>
              <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-fg-secondary">
                Nearfix coordinates a technician assignment for your trade and
                shares arrival updates ahead of your chosen Sylhet window.
              </p>
            </div>
          </div>

          <div className="rounded-[var(--radius-md)] border border-border-default bg-subtle px-4 py-3 sm:text-right">
            <span className="block text-[11px] font-medium text-fg-muted">
              Demo Booking Reference
            </span>
            <span className="mt-0.5 block font-mono text-lg font-semibold text-fg-primary">
              {demoRef}
            </span>
          </div>
        </div>

        {/* Prototype Transparency Notice */}
        <div className="mt-6 flex items-start gap-2.5 rounded-[var(--radius-md)] border border-info-border bg-info-bg p-3.5 text-xs leading-relaxed text-info-fg">
          <Info size={16} className="mt-0.5 shrink-0" aria-hidden={true} />
          <span>
            This reference is generated locally in your browser for interactive
            prototype testing. No live dispatch, SMS, or payment charge was
            created.
          </span>
        </div>

        {/* Summary Grid */}
        {booking ? (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-canvas/50 p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-fg-muted">
                  <Wrench size={14} aria-hidden={true} />
                  <span>Booked service &amp; scope</span>
                </div>
                <p className="mt-1.5 text-base font-semibold text-fg-primary">
                  {booking.serviceTitle}
                </p>
                <p lang="bn" className="text-xs text-fg-muted">
                  {booking.serviceTitleBn}
                </p>
                <p className="mt-2 text-sm text-fg-secondary">
                  {booking.packageName}
                  {booking.quantity > 1 ? ` · Qty ${booking.quantity}` : ""}
                </p>
                <p className="mt-2 border-t border-border-subtle pt-2.5 text-xs leading-relaxed text-fg-secondary">
                  <strong className="font-medium text-fg-primary">
                    Issue notes:
                  </strong>{" "}
                  {booking.problemDescription}
                  {booking.photoCount > 0
                    ? ` (${booking.photoCount} local preview ${booking.photoCount === 1 ? "photo" : "photos"} selected)`
                    : ""}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-canvas/50 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-fg-muted">
                    <CalendarBlank size={14} aria-hidden={true} />
                    <span>Arrival window</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-fg-primary">
                    {booking.dateLabel}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-fg-secondary">
                    {booking.timeWindowLabel}
                  </p>
                </div>

                <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-canvas/50 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-fg-muted">
                    <MapPin size={14} aria-hidden={true} />
                    <span>Service location</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-fg-primary">
                    {booking.customerName}
                  </p>
                  <p className="mt-0.5 text-xs text-fg-secondary">
                    {booking.fullAddress}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-fg-muted">
                    {booking.customerPhone}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-border-subtle bg-canvas/50 p-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-fg-muted">
                    <CreditCard size={14} aria-hidden={true} />
                    <span>Payment preference</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-fg-primary">
                    {booking.paymentPreferenceLabel}
                  </p>
                </div>

                <div className="sm:text-right">
                  <span className="block text-xs text-fg-muted">
                    {booking.estimatedMinBDT <= 0 &&
                    booking.estimatedMaxBDT <= 0
                      ? "Pricing mode"
                      : "Demo estimate (BDT)"}
                  </span>
                  <span className="font-mono text-lg font-semibold tabular-nums text-fg-primary">
                    {formatBDTRange(
                      booking.estimatedMinBDT,
                      booking.estimatedMaxBDT,
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Managed Dispatch Timeline & Cancellation */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-subtle/50 p-5">
                <h2 className="text-sm font-semibold text-fg-primary">
                  What happens next
                </h2>
                <ol className="mt-4 space-y-4">
                  {DISPATCH_TIMELINE.map((step, idx) => (
                    <li key={step.title} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-medium ${
                          step.done
                            ? "bg-brand text-on-brand"
                            : "border border-border-default bg-surface text-fg-muted"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-fg-primary">
                          {step.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-fg-secondary">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-5">
                <h2 className="text-sm font-semibold text-fg-primary">
                  Need to reschedule or cancel?
                </h2>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-fg-secondary">
                  {CANCELLATION_POLICY_POINTS.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="mt-4 border-t border-border-subtle pt-3.5 text-xs text-fg-secondary">
                  <p className="font-medium text-fg-primary">
                    Booking assistance ({NEARFIX_SUPPORT_CONTACT.contactPerson})
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={NEARFIX_SUPPORT_CONTACT.phoneHref}
                      className="inline-flex items-center gap-1 font-mono font-medium text-fg-primary hover:text-brand-ink hover:underline"
                    >
                      <Phone size={12} aria-hidden={true} />
                      {NEARFIX_SUPPORT_CONTACT.phone}
                    </a>
                    <a
                      href={NEARFIX_SUPPORT_CONTACT.emailHref}
                      className="inline-flex items-center gap-1 font-medium text-fg-primary hover:text-brand-ink hover:underline"
                    >
                      <EnvelopeSimple size={12} aria-hidden={true} />
                      {NEARFIX_SUPPORT_CONTACT.email}
                    </a>
                    <Link
                      href="/support#booking-assistance"
                      className="font-medium text-brand-ink hover:underline"
                    >
                      Help Center
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 rounded-[var(--radius-lg)] border border-dashed border-border-default bg-subtle/40 p-6 text-center">
            <p className="text-sm font-medium text-fg-primary">
              No active demo booking found in this browser session.
            </p>
            <p className="mt-1 text-xs text-fg-secondary">
              Complete the 6-step booking flow to generate a full confirmation
              summary with your chosen Sylhet service and slot.
            </p>
            <div className="mt-4">
              <LinkButton href="/book" size="sm">Start a demo booking</LinkButton>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-6">
          <div className="flex flex-wrap items-center gap-2.5">
            {booking ? (
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Printer size={15} aria-hidden={true} />}
                onClick={() => window.print()}
              >
                Print summary
              </Button>
            ) : null}
            <LinkButton href="/book" variant="ghost" size="sm">
                Book another service
              </LinkButton>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <LinkButton href="/services" variant="outline" size="sm">
                Browse services
              </LinkButton>
            <LinkButton href="/customer/tracking" variant="outline" size="sm">
                Track booking
              </LinkButton>
            <LinkButton href="/customer/dashboard"
                size="sm"
                rightIcon={<ArrowRight size={14} aria-hidden={true} />}
              >
                Customer dashboard
              </LinkButton>
          </div>
        </div>
      </section>
    </div>
  );
}
