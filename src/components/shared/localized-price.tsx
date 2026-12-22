"use client";

import * as React from "react";
import { useLanguage } from "@/components/i18n/language-provider";
import { formatBDT, formatBDTRange } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { ServicePricingModel } from "@/types/domain";

export interface LocalizedPriceProps {
  minBDT: number;
  maxBDT?: number;
  pricingModel?: ServicePricingModel;
  /** Optional subtitle such as "Parts excl." */
  materialsExcluded?: boolean;
  /** Compact spacing for dense mobile/grid cards. */
  compact?: boolean;
  className?: string;
}

/**
 * Displays NearFix BDT pricing cleanly in the active language ('en' or 'bn').
 */
export function LocalizedPrice({
  minBDT,
  maxBDT = minBDT,
  pricingModel = "fixed",
  materialsExcluded = false,
  compact = false,
  className,
}: LocalizedPriceProps) {
  const { mode } = useLanguage();
  const isQuote = pricingModel === "quote" || (minBDT <= 0 && maxBDT <= 0);

  if (isQuote) {
    return (
      <div className={cn("min-w-0", className)}>
        <span
          lang={mode}
          className={cn(
            "block text-[11px] font-medium text-fg-muted",
            mode === "bn" && "font-bangla",
          )}
        >
          {mode === "bn" ? "কোটেশন ভিত্তিক" : "Quote-based"}
        </span>
        <span
          lang={mode}
          className={cn(
            "mt-0.5 block font-semibold text-fg-primary",
            compact ? "text-[13px] sm:text-sm" : "text-sm",
            mode === "bn" && "font-bangla",
          )}
        >
          {mode === "bn" ? "কোটেশন অনুরোধ করুন" : "Request a quote"}
        </span>
      </div>
    );
  }

  const labelMap: Record<
    Exclude<ServicePricingModel, "quote">,
    { en: string; bn: string }
  > = {
    fixed: { en: "Fixed estimate", bn: "নির্ধারিত মূল্য" },
    starting: { en: "Starting from", bn: "শুরু" },
    range: { en: "Estimated range", bn: "আনুমানিক পরিসর" },
    inspection: { en: "Inspection fee", bn: "পরিদর্শন ফি" },
  };

  const label = labelMap[pricingModel];

  if (mode === "bn") {
    const formatted =
      pricingModel === "starting"
        ? `শুরু ${formatBDT(minBDT, "bn")} থেকে`
        : formatBDTRange(minBDT, maxBDT, "bn");
    return (
      <div className={cn("min-w-0", className)}>
        <span
          lang="bn"
          className="block font-bangla text-[11px] font-medium text-fg-muted"
        >
          {label.bn}
          {materialsExcluded ? " · পার্টস আলাদা" : ""}
        </span>
        <span
          lang="bn"
          className={cn(
            "mt-0.5 block font-bangla font-semibold tabular-nums text-fg-primary",
            compact ? "text-[14.5px] sm:text-[15.5px]" : "text-base",
          )}
        >
          {formatted}
        </span>
      </div>
    );
  }

  const formatted =
    pricingModel === "starting"
      ? `Starting from ${formatBDT(minBDT, "en")}`
      : formatBDTRange(minBDT, maxBDT, "en");
  return (
    <div className={cn("min-w-0", className)}>
      <span lang="en" className="block text-[11px] font-medium text-fg-muted">
        {label.en}
        {materialsExcluded ? " · Parts excl." : ""}
      </span>
      <span
        className={cn(
          "nf-price mt-0.5 block text-fg-primary",
          compact ? "text-[14.5px] sm:text-[15.5px]" : "text-base",
        )}
      >
        {formatted}
      </span>
    </div>
  );
}
