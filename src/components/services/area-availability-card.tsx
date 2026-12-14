"use client";

import * as React from "react";
import {
  ArrowRight,
  CalendarBlank,
  Clock,
  Info,
  ShieldCheck,
} from "@phosphor-icons/react";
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
  formatServiceItemPrice,
  PRICING_MODEL_LABELS,
  STANDARD_INSPECTION_FEE_BDT,
} from "@/data/service-pricing";
import { formatBDT, formatDurationMinutes } from "@/lib/format";
import type { ServiceItem } from "@/types/domain";

export interface AreaAvailabilityCardProps {
  service: ServiceItem;
}

/**
 * Reusable Sylhet sample location selector, transparent pricing summary, and booking CTA panel.
 * Explicitly avoids fabricating live technician availability or hidden charges.
 */
export function AreaAvailabilityCard({ service }: AreaAvailabilityCardProps) {
  const { locale, pick } = useLanguage();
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
  const areaLabel =
    locale === "bn" ? selectedArea.nameBn : selectedArea.name;

  const isInSampleAreaList = service.availableAreaIds.includes(selectedArea.id);
  const tierLabel =
    locale === "bn"
      ? AVAILABILITY_LABELS_BN[service.availabilityTier]
      : AVAILABILITY_LABELS[service.availabilityTier];

  const pricingTypeLabel = PRICING_MODEL_LABELS[service.pricingModel][locale];
  const priceDisplay = formatServiceItemPrice(service, locale);
  const isQuote = service.pricingModel === "quote";

  return (
    <div className="rounded-[var(--radius-lg)] border-t-2 border-brand bg-surface p-6">
      {/* Scannable Pricing Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-ink">
          {pricingTypeLabel}
        </p>
        <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-fg-primary">
          {priceDisplay}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-fg-secondary">
          {service.pricingNote}
        </p>
      </div>

      {/* Pricing Clarity Highlights */}
      <dl className="mt-5 space-y-2.5 border-t border-border-subtle pt-4 text-xs">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-fg-muted">
            {pick("Materials & spare parts", "যন্ত্রাংশ ও উপকরণ")}
          </dt>
          <dd className="font-medium text-fg-primary">
            {service.materialsExcluded
              ? pick("Excluded (approved on site)", "আলাদা (সম্মতি সাপেক্ষে)")
              : pick("Basic supplies included", "মৌলিক উপকরণ অন্তর্ভুক্ত")}
          </dd>
        </div>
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
        <div className="flex items-center justify-between gap-3">
          <dt className="inline-flex items-center gap-1.5 text-fg-muted">
            <Clock size={13} aria-hidden={true} />
            {pick("Estimated visit", "আনুমানিক সময়")}
          </dt>
          <dd className="font-medium text-fg-primary">
            {formatDurationMinutes(service.durationMinutes)}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="inline-flex items-center gap-1.5 text-fg-muted">
            <CalendarBlank size={13} aria-hidden={true} />
            {pick("Scheduling tier", "সময়সূচি")}
          </dt>
          <dd className="font-medium text-fg-primary">{tierLabel}</dd>
        </div>
      </dl>

      {/* Sylhet Sample Area Selector */}
      <div className="mt-5 space-y-3 border-t border-border-subtle pt-5">
        <Select
          label={pick(
            "Sylhet neighborhood (sample)",
            "সিলেটের এলাকা (নমুনা)",
          )}
          value={selectedAreaId}
          onValueChange={setSelectedAreaId}
          options={areaOptions}
        />

        <div
          role="status"
          className="flex items-start gap-2.5 bg-subtle/75 p-3 text-xs leading-relaxed text-fg-secondary"
        >
          <Info
            size={15}
            className="mt-0.5 shrink-0 text-accent-secondary"
            aria-hidden={true}
          />
          <p>
            <strong className="font-medium text-fg-primary">
              {areaLabel}, Sylhet ({selectedArea.postalRange}):
            </strong>{" "}
            {isInSampleAreaList
              ? pick(
                  "Sample location choice — exact arrival timing is confirmed during booking coordination.",
                  "নমুনা এলাকা — সঠিক সময় বুকিং সমন্বয়ের সময় নিশ্চিত করা হয়।",
                )
              : pick(
                  "Tagged for central Sylhet sample areas, but you can still preview a booking request here.",
                  "কেন্দ্রীয় সিলেটের নমুনা এলাকার জন্য চিহ্নিত, তবে আপনি এখনো বুকিং প্রিভিউ দেখতে পারেন।",
                )}
          </p>
        </div>
      </div>

      {/* Primary Booking Action */}
      <div className="mt-6">
        <Button
          size="lg"
          className="w-full"
          rightIcon={<ArrowRight size={16} aria-hidden={true} />}
          onClick={() => openBooking({ serviceId: service.id })}
        >
          {isQuote
            ? pick("Request a custom quote", "কোটেশন অনুরোধ করুন")
            : pick("Request this service", "এই সার্ভিস বুক করুন")}
        </Button>

        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-fg-muted">
          <ShieldCheck size={13} className="shrink-0 text-brand-ink" aria-hidden={true} />
          <span>
            {pick(
              "No upfront payment · Extra work requires your approval.",
              "আগাম পেমেন্ট নয় · অতিরিক্ত কাজে আপনার সম্মতি প্রয়োজন।",
            )}
          </span>
        </p>
      </div>
    </div>
  );
}
