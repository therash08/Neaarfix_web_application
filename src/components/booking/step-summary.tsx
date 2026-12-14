"use client";

import * as React from "react";
import { Info, PencilSimple } from "@phosphor-icons/react";
import { Button } from "@/components/ui";
import { MOCK_SERVICE_AREAS } from "@/data/mock-areas";
import {
  calculateEstimatedRange,
  CANCELLATION_POLICY_POINTS,
  SERVICE_PACKAGES,
} from "@/data/mock-booking";
import { PRICING_MODEL_LABELS } from "@/data/service-pricing";
import { formatDurationMinutes } from "@/lib/format";
import type {
  BookingDateOption,
  BookingDraft,
  SimulatedTimeSlot,
} from "@/types/booking";
import type { ServiceItem } from "@/types/domain";

export interface StepSummaryProps {
  draft: BookingDraft;
  service: ServiceItem;
  selectedDate?: BookingDateOption;
  selectedSlot?: SimulatedTimeSlot;
  onJumpToStep: (stepNumber: number) => void;
}

export function StepSummary({
  draft,
  service,
  selectedDate,
  selectedSlot,
  onJumpToStep,
}: StepSummaryProps) {
  const pkg =
    SERVICE_PACKAGES.find((p) => p.id === draft.packageId) ??
    SERVICE_PACKAGES[0];
  const area =
    MOCK_SERVICE_AREAS.find((a) => a.id === draft.areaId) ??
    MOCK_SERVICE_AREAS[0];
  const estimate = calculateEstimatedRange(service, pkg, draft.quantity);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-medium text-fg-primary sm:text-3xl">
          Review your booking details
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
          Verify your service scope, Sylhet address, arrival slot, and
          transparent starter cost breakdown before selecting a demo payment
          preference.
        </p>
      </div>

      {/* Review Blocks with Quick Edit */}
      <div className="divide-y divide-border-subtle border-y border-border-subtle">
        {/* Service & Package */}
        <div className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-start">
          <div>
            <p className="text-xs font-medium text-fg-muted">
              Service &amp; scope
            </p>
            <p className="mt-1 text-base font-semibold text-fg-primary">
              {service.title}
            </p>
            <p className="mt-0.5 text-sm text-fg-secondary">
              {pkg.name}
              {draft.packageId !== "inspection" && !estimate.isQuoteBased
                ? ` · Quantity: ${draft.quantity}`
                : ""}{" "}
              · ~{formatDurationMinutes(estimate.durationMinutes)}
            </p>
            <p className="mt-1 text-xs text-fg-muted">
              Technician: Assigned automatically by Nearfix Sylhet coordination
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<PencilSimple size={14} aria-hidden={true} />}
            onClick={() => onJumpToStep(1)}
          >
            Edit
          </Button>
        </div>

        {/* Problem & Photos */}
        <div className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-start">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-fg-muted">
              Problem notes &amp; photos
            </p>
            <p className="mt-1 text-sm leading-relaxed text-fg-primary">
              {draft.problemDescription}
            </p>
            <p className="mt-1.5 text-xs text-fg-muted">
              {draft.photos.length > 0
                ? `${draft.photos.length} local preview ${draft.photos.length === 1 ? "photo" : "photos"} attached`
                : "No optional photos attached"}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<PencilSimple size={14} aria-hidden={true} />}
            onClick={() => onJumpToStep(2)}
          >
            Edit
          </Button>
        </div>

        {/* Contact & Address */}
        <div className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-start">
          <div>
            <p className="text-xs font-medium text-fg-muted">
              Contact &amp; Sylhet address
            </p>
            <p className="mt-1 text-sm font-semibold text-fg-primary">
              {draft.customerName} ·{" "}
              <span className="font-mono font-normal">{draft.customerPhone}</span>
            </p>
            {draft.customerEmail ? (
              <p className="text-xs text-fg-muted">{draft.customerEmail}</p>
            ) : null}
            <p className="mt-1.5 text-sm text-fg-secondary">
              {draft.flatFloor}, {draft.streetAddress}, {area.name}, Sylhet
            </p>
            {draft.landmarkNote ? (
              <p className="mt-0.5 text-xs text-fg-muted">
                Note: {draft.landmarkNote}
              </p>
            ) : null}
          </div>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<PencilSimple size={14} aria-hidden={true} />}
            onClick={() => onJumpToStep(3)}
          >
            Edit
          </Button>
        </div>

        {/* Schedule */}
        <div className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-start">
          <div>
            <p className="text-xs font-medium text-fg-muted">
              Preferred arrival window
            </p>
            <p className="mt-1 text-sm font-semibold text-fg-primary">
              {selectedDate?.fullLabel ?? draft.selectedDateIso}
            </p>
            <p className="mt-0.5 font-mono text-xs text-fg-secondary">
              {selectedSlot?.windowRange ?? "Selected slot"}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<PencilSimple size={14} aria-hidden={true} />}
            onClick={() => onJumpToStep(4)}
          >
            Edit
          </Button>
        </div>
      </div>

      {/* Detailed Transparent Cost Breakdown */}
      <div className="rounded-[var(--radius-lg)] bg-subtle/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-fg-primary">
            Estimated cost breakdown
          </h3>
          <span className="text-xs font-medium text-brand-ink">
            {PRICING_MODEL_LABELS[estimate.pricingModel].en} · Demo BDT
          </span>
        </div>

        <dl className="mt-4 space-y-2.5 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-fg-secondary">
              {service.title} ({pkg.name})
            </dt>
            <dd className="font-mono font-medium tabular-nums text-fg-primary">
              {estimate.displayPrice}
            </dd>
          </div>
          {draft.packageId !== "inspection" &&
          !estimate.isQuoteBased &&
          draft.quantity > 1 ? (
            <div className="flex justify-between gap-4 text-xs text-fg-muted">
              <dt>Quantity adjustment ({draft.quantity} units/rooms)</dt>
              <dd>Included in estimate above</dd>
            </div>
          ) : null}
          <div className="flex justify-between gap-4 text-xs">
            <dt className="text-fg-secondary">Inspection fee policy</dt>
            <dd className="text-right font-medium text-fg-primary">
              {estimate.inspectionFeeStatus}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-fg-secondary">Nearfix dispatch coordination</dt>
            <dd className="font-mono font-medium tabular-nums text-success-fg">
              ৳0
            </dd>
          </div>
          <div className="flex justify-between gap-4 text-xs text-fg-muted">
            <dt>Materials, replacement parts &amp; additional work</dt>
            <dd className="text-right">
              {service.materialsExcluded
                ? "Excluded — requires your approval on site"
                : "Basic supplies included; extras require approval"}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-t border-border-subtle pt-3">
            <dt className="font-semibold text-fg-primary">
              {estimate.isQuoteBased
                ? "Custom quote total"
                : "Estimated total (demo)"}
            </dt>
            <dd className="font-mono text-lg font-semibold tabular-nums text-fg-primary">
              {estimate.displayPrice}
            </dd>
          </div>
        </dl>
      </div>

      {/* Cancellation & Pricing Policy */}
      <div className="border-l-2 border-brand bg-subtle/60 py-4 pr-5 pl-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-fg-primary">
          <Info size={16} className="text-brand-ink" aria-hidden={true} />
          <h3>Cancellation, rescheduling &amp; pricing rules</h3>
        </div>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-fg-secondary">
          {CANCELLATION_POLICY_POINTS.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
