"use client";

import * as React from "react";
import {
  ArrowRight,
  CalendarBlank,
  Clock,
  Info,
  MapPin,
} from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { Badge, Button, Select } from "@/components/ui";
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
import { formatBDTRange, formatDurationMinutes } from "@/lib/format";
import type { ServiceItem } from "@/types/domain";

export interface AreaAvailabilityCardProps {
  service: ServiceItem;
}

/**
 * Reusable Sylhet sample location selector, mock scheduling info, and booking CTA card.
 * Explicitly avoids fabricating live technician availability.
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

  return (
    <div className="rounded-[var(--radius-lg)] border border-border-default bg-surface p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-xs font-medium text-fg-muted">
            {pick("Sample labor estimate (BDT)", "আনুমানিক শ্রমমূল্য (নমুনা)")}
          </span>
          <p className="mt-0.5 font-mono text-2xl font-medium tabular-nums text-fg-primary">
            {formatBDTRange(service.estimatedMinBDT, service.estimatedMaxBDT)}
          </p>
        </div>
        {service.availabilityTier ? (
          <Badge
            variant={
              service.availabilityTier === "same-day"
                ? "success"
                : service.availabilityTier === "next-day"
                  ? "brand"
                  : "neutral"
            }
            dot
          >
            {tierLabel}
          </Badge>
        ) : null}
      </div>

      <p className="mt-2 text-xs leading-relaxed text-fg-muted">
        {service.pricingNote}
      </p>

      <div className="mt-5 space-y-3 border-t border-border-subtle pt-5">
        <Select
          label={pick(
            "Sylhet neighborhood (sample choice)",
            "সিলেটের এলাকা (নমুনা নির্বাচন)",
          )}
          value={selectedAreaId}
          onValueChange={setSelectedAreaId}
          options={areaOptions}
        />

        {/* Honest Location & Mock Scheduling Notice (No Fabricated Live Coverage) */}
        <div
          role="status"
          className="rounded-[var(--radius-md)] border border-border-subtle bg-subtle/70 p-3.5 text-xs"
        >
          <div className="flex items-start gap-2.5">
            <Info
              size={16}
              className="mt-0.5 shrink-0 text-accent-secondary"
              aria-hidden={true}
            />
            <div>
              <p className="font-medium text-fg-primary">
                {pick(
                  `Sample area selected: ${areaLabel}, Sylhet (${selectedArea.postalRange})`,
                  `নির্বাচিত নমুনা এলাকা: ${areaLabel}, সিলেট (${selectedArea.postalRange})`,
                )}
              </p>
              <p className="mt-1 leading-relaxed text-fg-secondary">
                {isInSampleAreaList
                  ? pick(
                      `Prototype tier: ${tierLabel}. Sample location choices do not confirm live provider availability—exact timing is confirmed during booking coordination.`,
                      `নমুনা সময়সূচি: ${tierLabel}। নমুনা এলাকা নির্বাচন তাৎক্ষণিক টেকনিশিয়ান উপস্থিতি নিশ্চিত করে না—বুকিং সমন্বয়ের সময় সঠিক সময় জানানো হয়।`,
                    )
                  : pick(
                      "This specialized mock service is currently tagged for central Sylhet sample areas. You can still preview a booking request or choose another sample area.",
                      "এই বিশেষায়িত নমুনা সার্ভিসটি বর্তমানে কেন্দ্রীয় সিলেটের নমুনা এলাকার জন্য চিহ্নিত। তবুও আপনি বুকিং প্রিভিউ দেখতে বা অন্য এলাকা বেছে নিতে পারেন।",
                    )}
              </p>
            </div>
          </div>
        </div>
      </div>

      <dl className="mt-5 space-y-2.5 border-t border-border-subtle pt-4 text-xs">
        <div className="flex items-center justify-between gap-3">
          <dt className="inline-flex items-center gap-1.5 text-fg-muted">
            <Clock size={14} aria-hidden={true} />
            {pick("Estimated duration", "আনুমানিক সময়")}
          </dt>
          <dd className="font-medium text-fg-primary">
            {formatDurationMinutes(service.durationMinutes)}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="inline-flex items-center gap-1.5 text-fg-muted">
            <CalendarBlank size={14} aria-hidden={true} />
            {pick("Coordination hours", "সমন্বয় সময়")}
          </dt>
          <dd className="font-medium text-fg-primary">
            {pick("Sat – Thu · 8 AM – 9 PM", "শনি – বৃহস্পতি · সকাল ৮টা – রাত ৯টা")}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="inline-flex items-center gap-1.5 text-fg-muted">
            <MapPin size={14} aria-hidden={true} />
            {pick("Account required", "অ্যাকাউন্ট প্রয়োজন")}
          </dt>
          <dd className="font-medium text-fg-primary">
            {pick("No — browse freely", "না — সরাসরি দেখুন")}
          </dd>
        </div>
      </dl>

      <div className="mt-6">
        <Button
          size="lg"
          className="w-full"
          rightIcon={<ArrowRight size={16} aria-hidden={true} />}
          onClick={() => openBooking({ serviceId: service.id })}
        >
          {pick("Request this service", "এই সার্ভিস বুক করুন")}
        </Button>
        <p className="mt-2.5 text-center text-[11px] text-fg-muted">
          {pick(
            "No upfront payment · Final scope confirmed on site before work begins.",
            "আগাম পেমেন্ট নয় · কাজ শুরুর আগে ঘটনাস্থলেই চূড়ান্ত পরিধি নিশ্চিত করা হয়।",
          )}
        </p>
      </div>
    </div>
  );
}
