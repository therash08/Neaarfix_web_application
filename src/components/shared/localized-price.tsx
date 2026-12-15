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
  className?: string;
}

/**
 * Displays NearFix BDT pricing consistently across all 3 language modes:
 * - 'en': "Starting from ৳1,200" / "৳800"
 * - 'bn': "শুরু ৳১,২০০ থেকে" / "৳৮০০"
 * - 'both': Shared numeric price with concise bilingual label ("Starting from / শুরু" + "৳1,200")
 *           to avoid duplicating numbers awkwardly.
 */
export function LocalizedPrice({
  minBDT,
  maxBDT = minBDT,
  pricingModel = "fixed",
  materialsExcluded = false,
  className,
}: LocalizedPriceProps) {
  const { mode } = useLanguage();
  const isQuote = pricingModel === "quote" || (minBDT <= 0 && maxBDT <= 0);

  if (isQuote) {
    return (
      <div className={cn("min-w-0", className)}>
        {mode === "both" ? (
          <>
            <span className="block text-[11px] font-medium text-fg-muted">
              <span lang="en">Quote-based</span> /{" "}
              <span lang="bn" className="font-bangla">
                কোটেশন ভিত্তিক
              </span>
            </span>
            <span className="mt-0.5 block text-sm font-bold text-fg-primary">
              <span lang="en">Request a quote</span>
              <span
                lang="bn"
                className="block font-bangla text-xs font-medium text-fg-secondary"
              >
                কোটেশন অনুরোধ করুন
              </span>
            </span>
          </>
        ) : (
          <span
            lang={mode}
            className={cn(
              "block text-sm font-bold text-fg-primary",
              mode === "bn" && "font-bangla",
            )}
          >
            {mode === "bn" ? "কোটেশন অনুরোধ করুন" : "Request a quote"}
          </span>
        )}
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
        <span lang="bn" className="block font-bangla text-[11px] font-medium text-fg-muted">
          {label.bn}
          {materialsExcluded ? " · পার্টস আলাদা" : ""}
        </span>
        <span
          lang="bn"
          className="mt-0.5 block font-bangla text-base font-bold tabular-nums text-fg-primary"
        >
          {formatted}
        </span>
      </div>
    );
  }

  if (mode === "en") {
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
        <span className="nf-price mt-0.5 block text-base text-fg-primary">
          {formatted}
        </span>
      </div>
    );
  }

  // mode === "both": shared numeric price + clean bilingual descriptor (no duplicate numbers)
  const numericDisplay = formatBDTRange(minBDT, maxBDT, "en");
  return (
    <div className={cn("min-w-0", className)}>
      <span className="block text-[11px] font-medium text-fg-muted">
        <span lang="en">{label.en}</span>
        {" / "}
        <span lang="bn" className="font-bangla">
          {label.bn}
        </span>
      </span>
      <span className="nf-price mt-0.5 block text-[1.0625rem] text-fg-primary">
        {numericDisplay}
      </span>
    </div>
  );
}
