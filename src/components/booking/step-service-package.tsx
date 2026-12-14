"use client";

import * as React from "react";
import { CheckCircle, Minus, Plus, ShieldCheck } from "@phosphor-icons/react";
import { IconButton } from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  calculateEstimatedRange,
  SERVICE_PACKAGES,
} from "@/data/mock-booking";
import {
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";
import {
  formatServiceItemPrice,
  PRICING_MODEL_LABELS,
} from "@/data/service-pricing";
import { formatDurationMinutes } from "@/lib/format";
import type { BookingDraft, ServicePackageId } from "@/types/booking";
import type { ServiceCategorySlug, ServiceItem } from "@/types/domain";

export interface StepServicePackageProps {
  draft: BookingDraft;
  selectedService: ServiceItem;
  onChange: (patch: Partial<BookingDraft>) => void;
}

export function StepServicePackage({
  draft,
  selectedService,
  onChange,
}: StepServicePackageProps) {
  const visibleServices = React.useMemo(() => {
    if (draft.categoryFilter === "all") return MOCK_SAMPLE_SERVICES;
    return MOCK_SAMPLE_SERVICES.filter(
      (svc) => svc.category === draft.categoryFilter,
    );
  }, [draft.categoryFilter]);

  const handleCategoryPick = (category: ServiceCategorySlug | "all") => {
    const nextPatch: Partial<BookingDraft> = { categoryFilter: category };
    if (category !== "all" && selectedService.category !== category) {
      const firstInCategory = MOCK_SAMPLE_SERVICES.find(
        (s) => s.category === category,
      );
      if (firstInCategory) nextPatch.serviceId = firstInCategory.id;
    }
    onChange(nextPatch);
  };

  const isQuoteService = selectedService.pricingModel === "quote";

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-medium text-fg-primary sm:text-3xl">
          Choose your service and scope
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
          Select the household service you need and review its starter BDT
          demonstration estimate before scheduling.
        </p>
      </div>

      {/* Category Filter Strip */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.07em] text-fg-muted">
          Filter by trade
        </p>
        <div
          role="group"
          aria-label="Filter services by category"
          className="mt-2.5 flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={draft.categoryFilter === "all"}
            onClick={() => handleCategoryPick("all")}
            className={cn(
              "cursor-pointer rounded-[var(--radius-md)] px-3 py-1.5 text-xs font-medium transition-colors duration-150",
              draft.categoryFilter === "all"
                ? "bg-brand text-on-brand"
                : "bg-subtle text-fg-secondary hover:bg-muted hover:text-fg-primary",
            )}
          >
            All ({MOCK_SAMPLE_SERVICES.length})
          </button>
          {MOCK_SERVICE_CATEGORIES.map((category) => {
            const active = draft.categoryFilter === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                aria-pressed={active}
                onClick={() => handleCategoryPick(category.slug)}
                className={cn(
                  "cursor-pointer rounded-[var(--radius-md)] px-3 py-1.5 text-xs font-medium transition-colors duration-150",
                  active
                    ? "bg-brand text-on-brand"
                    : "bg-subtle text-fg-secondary hover:bg-muted hover:text-fg-primary",
                )}
              >
                {category.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Service Selection Radio List */}
      <fieldset>
        <legend className="text-sm font-semibold text-fg-primary">
          1. Select service
        </legend>
        <div
          role="radiogroup"
          aria-label="Select home service"
          className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {visibleServices.map((service) => {
            const isSelected = service.id === draft.serviceId;
            return (
              <button
                key={service.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onChange({ serviceId: service.id })}
                className={cn(
                  "flex cursor-pointer flex-col justify-between rounded-[var(--radius-lg)] border p-4 text-left transition-colors duration-150",
                  isSelected
                    ? "border-brand bg-brand-subtle/40"
                    : "border-border-subtle bg-canvas/50 hover:border-border-strong hover:bg-canvas",
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-fg-primary">
                      {service.title}
                    </span>
                    {isSelected ? (
                      <CheckCircle
                        size={18}
                        weight="fill"
                        className="shrink-0 text-brand"
                        aria-hidden={true}
                      />
                    ) : null}
                  </div>
                  <p lang="bn" className="mt-0.5 text-xs text-fg-muted">
                    {service.titleBn}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-fg-secondary">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-border-subtle pt-2.5 text-xs">
                  <span className="text-fg-muted">
                    {PRICING_MODEL_LABELS[service.pricingModel].shortEn} ·{" "}
                    {formatDurationMinutes(service.durationMinutes)}
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-fg-primary">
                    {formatServiceItemPrice(service, "en")}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Service Package Selection */}
      <fieldset className="border-t border-border-subtle pt-6">
        <legend className="text-sm font-semibold text-fg-primary">
          2. Choose visit scope
        </legend>
        <div
          role="radiogroup"
          aria-label="Choose service package"
          className="mt-3 space-y-3"
        >
          {SERVICE_PACKAGES.map((pkg) => {
            const isSelected = draft.packageId === pkg.id;
            const previewEstimate = calculateEstimatedRange(
              selectedService,
              pkg,
              draft.quantity,
            );

            return (
              <button
                key={pkg.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() =>
                  onChange({
                    packageId: pkg.id as ServicePackageId,
                    quantity: pkg.id === "inspection" ? 1 : draft.quantity,
                  })
                }
                className={cn(
                  "flex w-full cursor-pointer flex-col justify-between gap-3 rounded-[var(--radius-lg)] border p-4 text-left transition-colors duration-150 sm:flex-row sm:items-center",
                  isSelected
                    ? "border-brand bg-brand-subtle/40"
                    : "border-border-subtle bg-canvas/50 hover:border-border-strong hover:bg-canvas",
                )}
              >
                <div className="max-w-lg">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-fg-primary">
                      {pkg.name}
                    </span>
                    <span className="text-[11px] font-medium text-brand-ink">
                      · {pkg.tagline}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                    {pkg.description}
                  </p>
                </div>

                <div className="shrink-0 sm:text-right">
                  <span className="block font-mono text-sm font-semibold tabular-nums text-fg-primary">
                    {previewEstimate.displayPrice}
                  </span>
                  <span className="text-[11px] text-fg-muted">
                    ~{formatDurationMinutes(previewEstimate.durationMinutes)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Quantity Selector (for multi-unit non-inspection, non-quote visits) */}
      {draft.packageId !== "inspection" && !isQuoteService ? (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-lg)] bg-subtle/70 p-4">
          <div>
            <p className="text-sm font-medium text-fg-primary">
              Number of units / points / rooms
            </p>
            <p className="text-xs text-fg-muted">
              Adjust if servicing multiple ACs, taps, fans, or bathrooms in one
              visit.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <IconButton
              aria-label="Decrease quantity"
              variant="outline"
              size="sm"
              disabled={draft.quantity <= 1}
              onClick={() =>
                onChange({ quantity: Math.max(1, draft.quantity - 1) })
              }
            >
              <Minus size={14} aria-hidden={true} />
            </IconButton>
            <span
              aria-live="polite"
              className="w-6 text-center font-mono text-sm font-semibold text-fg-primary"
            >
              {draft.quantity}
            </span>
            <IconButton
              aria-label="Increase quantity"
              variant="outline"
              size="sm"
              disabled={draft.quantity >= 4}
              onClick={() =>
                onChange({ quantity: Math.min(4, draft.quantity + 1) })
              }
            >
              <Plus size={14} aria-hidden={true} />
            </IconButton>
          </div>
        </div>
      ) : null}

      {/* Managed Assignment Reassurance */}
      <div className="flex items-start gap-3 border-l-2 border-brand bg-subtle/70 py-3.5 pr-4 pl-4 text-xs leading-relaxed text-fg-secondary">
        <ShieldCheck
          size={18}
          className="mt-0.5 shrink-0 text-brand-ink"
          aria-hidden={true}
        />
        <p>
          <strong className="font-semibold text-fg-primary">
            Managed dispatch:
          </strong>{" "}
          You do not need to pick an individual technician. Nearfix assigns a
          suitable specialist for your trade and Sylhet area, and any extra
          parts or work require your approval on site.
        </p>
      </div>
    </div>
  );
}
