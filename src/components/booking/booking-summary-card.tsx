"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarBlank,
  CaretDown,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
} from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { MOCK_SERVICE_AREAS } from "@/data/mock-areas";
import {
  calculateEstimatedRange,
  SERVICE_PACKAGES,
} from "@/data/mock-booking";
import { PRICING_MODEL_LABELS } from "@/data/service-pricing";
import { NEARFIX_SUPPORT_CONTACT } from "@/data/support-contact";
import { formatDurationMinutes } from "@/lib/format";
import type {
  BookingDateOption,
  BookingDraft,
  SimulatedTimeSlot,
} from "@/types/booking";
import type { ServiceItem } from "@/types/domain";

export interface BookingSummaryCardProps {
  draft: BookingDraft;
  service: ServiceItem;
  selectedDate?: BookingDateOption;
  selectedSlot?: SimulatedTimeSlot;
  compactMobile?: boolean;
}

export function BookingSummaryCard({
  draft,
  service,
  selectedDate,
  selectedSlot,
  compactMobile = false,
}: BookingSummaryCardProps) {
  const [mobileExpanded, setMobileExpanded] = React.useState(false);

  const selectedPackage =
    SERVICE_PACKAGES.find((p) => p.id === draft.packageId) ??
    SERVICE_PACKAGES[0];
  const selectedArea =
    MOCK_SERVICE_AREAS.find((a) => a.id === draft.areaId) ??
    MOCK_SERVICE_AREAS[0];

  const estimate = calculateEstimatedRange(
    service,
    selectedPackage,
    draft.quantity,
  );

  const pricingTypeLabel = PRICING_MODEL_LABELS[estimate.pricingModel].en;

  const summaryBody = (
    <div className="space-y-4">
      {/* Service Header */}
      <div className="flex items-start gap-3">
        <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-subtle">
          <Image
            src={service.imageSrc}
            alt={service.imageAlt}
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-snug text-fg-primary">
            {service.title}
          </p>
          <p className="mt-0.5 text-xs text-fg-secondary">
            {selectedPackage.name}
            {draft.packageId !== "inspection" &&
            !estimate.isQuoteBased &&
            draft.quantity > 1
              ? ` · Qty ${draft.quantity}`
              : ""}
          </p>
        </div>
      </div>

      {/* Selected Logistics */}
      <dl className="space-y-2 border-t border-border-subtle pt-3.5 text-xs">
        <div className="flex items-start justify-between gap-3">
          <dt className="inline-flex items-center gap-1.5 text-fg-muted">
            <MapPin size={14} aria-hidden={true} />
            Area
          </dt>
          <dd className="text-right font-medium text-fg-primary">
            {selectedArea.name}, Sylhet
          </dd>
        </div>

        <div className="flex items-start justify-between gap-3">
          <dt className="inline-flex items-center gap-1.5 text-fg-muted">
            <CalendarBlank size={14} aria-hidden={true} />
            Schedule
          </dt>
          <dd className="text-right font-medium text-fg-primary">
            {selectedDate
              ? `${selectedDate.weekdayShort}, ${selectedDate.dayNumber} ${selectedDate.monthShort}`
              : "Not selected yet"}
            {selectedSlot ? (
              <span className="block font-normal text-fg-secondary">
                {selectedSlot.windowRange}
              </span>
            ) : null}
          </dd>
        </div>

        <div className="flex items-start justify-between gap-3">
          <dt className="inline-flex items-center gap-1.5 text-fg-muted">
            <Clock size={14} aria-hidden={true} />
            Est. duration
          </dt>
          <dd className="font-medium text-fg-primary">
            {formatDurationMinutes(estimate.durationMinutes)}
          </dd>
        </div>
      </dl>

      {/* Transparent Cost Breakdown */}
      <div className="space-y-2 border-t border-border-subtle pt-3.5 text-xs">
        <div className="flex items-center justify-between gap-3">
          <span className="text-fg-muted">{pricingTypeLabel}</span>
          <span className="font-mono font-medium tabular-nums text-fg-primary">
            {estimate.displayPrice}
          </span>
        </div>
        <div className="flex items-start justify-between gap-3">
          <span className="text-fg-muted">Inspection fee</span>
          <span className="text-right font-medium text-fg-secondary">
            {estimate.inspectionFeeStatus}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-fg-muted">Materials &amp; parts</span>
          <span className="font-medium text-fg-secondary">
            {service.materialsExcluded ? "Excluded (on-site approval)" : "Basic supplies incl."}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-fg-muted">Dispatch coordination</span>
          <span className="font-mono font-medium tabular-nums text-success-fg">
            ৳0
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-3 border-t border-border-subtle pt-3">
          <div>
            <span className="text-sm font-semibold text-fg-primary">
              {estimate.isQuoteBased ? "Pricing mode" : "Estimated total"}
            </span>
            <span className="block text-[11px] text-fg-muted">
              Demo BDT estimate
            </span>
          </div>
          <span className="font-mono text-lg font-semibold tabular-nums text-fg-primary">
            {estimate.displayPrice}
          </span>
        </div>
        <p className="text-[11px] leading-relaxed text-fg-muted">
          No hidden fees. Any additional work or replacement parts require your
          explicit approval before work starts.
        </p>
      </div>

      {/* Managed Assignment Note */}
      <div className="flex items-start gap-2 bg-subtle/75 p-3 text-xs text-fg-secondary">
        <ShieldCheck
          size={16}
          className="mt-0.5 shrink-0 text-brand-ink"
          aria-hidden={true}
        />
        <span>
          Nearfix coordinates a suitable technician for your trade and Sylhet
          neighborhood.
        </span>
      </div>

      {/* Booking Assistance (Centralized Contact) */}
      <div className="border-t border-border-subtle pt-3.5 text-xs text-fg-secondary">
        <p className="font-medium text-fg-primary">Need booking assistance?</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-fg-muted">
          <a
            href={NEARFIX_SUPPORT_CONTACT.phoneHref}
            className="inline-flex items-center gap-1 font-mono font-medium text-fg-primary hover:text-brand-ink hover:underline"
          >
            <Phone size={12} aria-hidden={true} />
            {NEARFIX_SUPPORT_CONTACT.phone}
          </a>
          <span>·</span>
          <a
            href={NEARFIX_SUPPORT_CONTACT.emailHref}
            className="break-all font-medium text-fg-primary hover:text-brand-ink hover:underline"
          >
            {NEARFIX_SUPPORT_CONTACT.email}
          </a>
          <span>·</span>
          <Link
            href="/support#booking-assistance"
            className="font-medium text-brand-ink hover:underline"
          >
            Help Center
          </Link>
        </p>
      </div>
    </div>
  );

  if (compactMobile) {
    return (
      <div className="rounded-[var(--radius-lg)] bg-surface lg:hidden">
        <button
          type="button"
          aria-expanded={mobileExpanded}
          onClick={() => setMobileExpanded((prev) => !prev)}
          className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left"
        >
          <div className="min-w-0">
            <span className="block text-[11px] font-medium text-fg-muted">
              Booking summary · {pricingTypeLabel}
            </span>
            <span className="block truncate text-sm font-semibold text-fg-primary">
              {service.title}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="font-mono text-sm font-semibold tabular-nums text-fg-primary">
              {estimate.displayPrice}
            </span>
            <CaretDown
              size={16}
              aria-hidden={true}
              className={cn(
                "text-fg-muted transition-transform duration-150",
                mobileExpanded && "rotate-180",
              )}
            />
          </div>
        </button>

        {mobileExpanded ? (
          <div className="border-t border-border-subtle px-4 py-4">
            {summaryBody}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <aside
      aria-label="Booking summary"
      className="rounded-[var(--radius-lg)] border-t-2 border-brand bg-surface p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between border-b border-border-subtle pb-3">
        <h2 className="text-sm font-semibold text-fg-primary">
          Booking summary
        </h2>
        <span className="text-[11px] font-medium text-fg-muted">
          Demo Estimate
        </span>
      </div>
      {summaryBody}
    </aside>
  );
}
