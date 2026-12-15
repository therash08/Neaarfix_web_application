"use client";

import * as React from "react";
import {
  ArrowRight,
  CalendarBlank,
  Clock,
  Info,
  Minus,
  Plus,
  ShieldCheck,
} from "@phosphor-icons/react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { Button, Select } from "@/components/ui";
import {
  DEFAULT_CITY_ID,
  getAreaById,
  getAreasByCity,
  getCityById,
} from "@/data/mock-areas";
import {
  AVAILABILITY_LABELS,
  AVAILABILITY_LABELS_BN,
} from "@/data/mock-services";
import {
  formatServicePrice,
  PRICING_MODEL_LABELS,
  STANDARD_INSPECTION_FEE_BDT,
} from "@/data/service-pricing";
import { formatBDT, formatDurationMinutes } from "@/lib/format";
import type { ServiceItem, ServiceVariant } from "@/types/domain";

export interface AreaAvailabilityCardProps {
  service: ServiceItem;
  selectedVariant?: ServiceVariant | null;
  quantity?: number;
  onQuantityChange?: (next: number) => void;
}

/**
 * Sticky Booking / Quote Summary panel (Right ~35% on desktop, inline on mobile).
 * Displays selected variant, quantity controls, transparent price or Request Quote state,
 * Sylhet neighborhood selector, duration, and truthful action button.
 */
export function AreaAvailabilityCard({
  service,
  selectedVariant,
  quantity = 1,
  onQuantityChange,
}: AreaAvailabilityCardProps) {
  const { mode, locale, pick } = useLanguage();
  const { selectedAreaId, setSelectedAreaId, openBooking } = usePublicShell();

  const city = getCityById(DEFAULT_CITY_ID);
  const cityAreas = React.useMemo(() => getAreasByCity(city.id), [city.id]);

  const areaOptions = React.useMemo(
    () =>
      cityAreas.map((area) => ({
        value: area.id,
        label:
          locale === "bn"
            ? `${area.nameBn}, সিলেট`
            : `${area.name}, Sylhet`,
      })),
    [cityAreas, locale],
  );

  const selectedArea = getAreaById(selectedAreaId);
  const areaLabel = locale === "bn" ? selectedArea.nameBn : selectedArea.name;

  const isQuote =
    selectedVariant?.pricingMode === "QUOTE_ONLY" ||
    service.pricingModel === "quote" ||
    service.pricingMode === "QUOTE_ONLY";

  const fulfillment =
    service.fulfillmentState ?? (isQuote ? "REQUEST_ONLY" : "AVAILABLE");
  const isUnavailable =
    fulfillment === "UNAVAILABLE" || fulfillment === "COMING_SOON";

  const effectiveMin =
    selectedVariant && selectedVariant.priceBDT !== null
      ? selectedVariant.priceBDT * quantity
      : service.estimatedMinBDT * quantity;
  const effectiveMax =
    selectedVariant && selectedVariant.priceBDT !== null
      ? (selectedVariant.maxPriceBDT ?? selectedVariant.priceBDT) * quantity
      : service.estimatedMaxBDT * quantity;

  const effectiveDuration =
    selectedVariant?.durationMinutes ?? service.durationMinutes;

  const tierLabel =
    locale === "bn"
      ? AVAILABILITY_LABELS_BN[service.availabilityTier]
      : AVAILABILITY_LABELS[service.availabilityTier];

  const pricingTypeLabel = PRICING_MODEL_LABELS[service.pricingModel][locale];
  const priceDisplay = isQuote
    ? pick("Request Quote", "মূল্য জানতে অনুরোধ করুন")
    : formatServicePrice(effectiveMin, effectiveMax, service.pricingModel, locale);

  return (
    <div className="rounded-[var(--radius-xl)] border border-border-subtle border-t-2 border-t-brand bg-surface p-6 shadow-[var(--shadow-sm)]">
      {/* Selected Variant & Pricing Header */}
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand-ink">
          {isQuote
            ? pick("Quote-based service", "কোটেশন ভিত্তিক সেবা")
            : pricingTypeLabel}
        </p>
        <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-fg-primary">
          {priceDisplay}
        </p>

        {selectedVariant ? (
          <div className="mt-2 rounded-[var(--radius-md)] bg-brand-wash/60 px-3 py-2 text-xs">
            <span className="font-semibold text-fg-muted">
              {pick("Selected option:", "নির্বাচিত ধরন:")}{" "}
            </span>
            <span className="font-bold text-brand-ink">
              {mode === "bn" ? selectedVariant.nameBn : selectedVariant.name}
            </span>
          </div>
        ) : null}

        <p className="mt-2 text-xs leading-relaxed text-fg-secondary">
          {mode === "bn"
            ? (service.pricingNoteBn ?? service.pricingNote)
            : service.pricingNote}
        </p>
      </div>

      {/* Quantity Control (when supported) */}
      {onQuantityChange ? (
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border-subtle pt-4">
          <span className="text-xs font-semibold text-fg-primary">
            <BilingualText en="Quantity / Units" bn="সংখ্যা / ইউনিট" bothLayout="inline" />
          </span>
          <div className="inline-flex items-center gap-1 rounded-[var(--radius-md)] border border-border-default bg-canvas p-0.5">
            <button
              type="button"
              aria-label={pick("Decrease quantity", "সংখ্যা কমান")}
              disabled={quantity <= 1}
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-fg-primary hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus size={14} aria-hidden={true} />
            </button>
            <span className="min-w-7 text-center font-mono text-sm font-bold text-fg-primary">
              {quantity}
            </span>
            <button
              type="button"
              aria-label={pick("Increase quantity", "সংখ্যা বাড়ান")}
              disabled={quantity >= 10}
              onClick={() => onQuantityChange(Math.min(10, quantity + 1))}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-fg-primary hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={14} aria-hidden={true} />
            </button>
          </div>
        </div>
      ) : null}

      {/* Pricing & Visit Highlights */}
      <dl className="mt-4 space-y-2.5 border-t border-border-subtle pt-4 text-xs">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-fg-muted">
            {pick("Materials & spare parts", "যন্ত্রাংশ ও উপকরণ")}
          </dt>
          <dd className="font-semibold text-fg-primary">
            {service.materialsExcluded
              ? pick("Parts Not Included", "যন্ত্রাংশের মূল্য অন্তর্ভুক্ত নয়")
              : pick("Basic supplies clarified", "প্রাথমিক উপকরণ উল্লেখিত")}
          </dd>
        </div>

        {!isQuote ? (
          <div className="flex items-center justify-between gap-3">
            <dt className="text-fg-muted">
              {pick("Inspection fee", "পরিদর্শন ফি")}
            </dt>
            <dd className="font-medium text-fg-primary">
              {service.pricingModel === "inspection"
                ? pick("Included in diagnosis", "ডায়াগনসিসে অন্তর্ভুক্ত")
                : pick(
                    `Not charged twice (std ${formatBDT(STANDARD_INSPECTION_FEE_BDT)})`,
                    `দুইবার নয় (স্ট্যান্ডার্ড ${formatBDT(STANDARD_INSPECTION_FEE_BDT)})`,
                  )}
            </dd>
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-3">
          <dt className="inline-flex items-center gap-1.5 text-fg-muted">
            <Clock size={13} aria-hidden={true} />
            {pick("Estimated duration", "আনুমানিক সময়")}
          </dt>
          <dd className="font-medium text-fg-primary">
            {formatDurationMinutes(effectiveDuration, mode)}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="inline-flex items-center gap-1.5 text-fg-muted">
            <CalendarBlank size={13} aria-hidden={true} />
            {pick("Fulfillment status", "সেবার অবস্থা")}
          </dt>
          <dd className="font-semibold text-fg-primary">
            {isUnavailable
              ? pick("Currently Unavailable", "বর্তমানে উপলব্ধ নয়")
              : fulfillment === "REQUEST_ONLY" || isQuote
                ? pick("Quote / Request Only", "কোটেশন ও অনুরোধ ভিত্তিক")
                : tierLabel}
          </dd>
        </div>
      </dl>

      {/* Sylhet Sample Area Selector */}
      <div className="mt-5 space-y-3 border-t border-border-subtle pt-5">
        <Select
          label={pick("Service Area (Sylhet)", "সেবার এলাকা (সিলেট)")}
          value={selectedAreaId}
          onValueChange={setSelectedAreaId}
          options={areaOptions}
        />

        <div
          role="status"
          className="flex items-start gap-2.5 rounded-[var(--radius-md)] bg-subtle/75 p-3 text-xs leading-relaxed text-fg-secondary"
        >
          <Info
            size={15}
            className="mt-0.5 shrink-0 text-brand"
            aria-hidden={true}
          />
          <p>
            <strong className="font-semibold text-fg-primary">
              {areaLabel}, Sylhet:
            </strong>{" "}
            {pick(
              "Final scheduling and technician assignment are confirmed during booking coordination.",
              "চূড়ান্ত সময়সূচি ও টেকনিশিয়ান নির্ধারণ বুকিং সমন্বয়ের সময় নিশ্চিত করা হয়।",
            )}
          </p>
        </div>
      </div>

      {/* Truthful Action Button */}
      <div className="mt-6">
        {isUnavailable ? (
          <Button size="lg" variant="outline" disabled className="w-full">
            {pick("Currently Unavailable", "বর্তমানে উপলব্ধ নয়")}
          </Button>
        ) : isQuote || fulfillment === "REQUEST_ONLY" ? (
          <a
            href="#request-quote"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-brand px-5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-brand-hover"
          >
            <span>{pick("Request Quote", "মূল্য জানতে অনুরোধ করুন")}</span>
            <ArrowRight size={16} aria-hidden={true} />
          </a>
        ) : (
          <Button
            size="lg"
            className="w-full"
            rightIcon={<ArrowRight size={16} aria-hidden={true} />}
            onClick={() => openBooking({ serviceId: service.id })}
          >
            {pick("Book Now", "এখনই বুক করুন")}
          </Button>
        )}

        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-fg-muted">
          <ShieldCheck
            size={13}
            className="shrink-0 text-brand-ink"
            aria-hidden={true}
          />
          <span>
            {pick(
              "No upfront payment · Additional work requires your approval.",
              "আগাম পেমেন্ট নয় · অতিরিক্ত কাজে আপনার সম্মতি প্রয়োজন।",
            )}
          </span>
        </p>
      </div>
    </div>
  );
}
