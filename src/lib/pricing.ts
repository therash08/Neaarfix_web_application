import { STANDARD_INSPECTION_FEE_BDT } from "@/data/service-pricing";
import { formatBDT, formatLocalizedNumber } from "@/lib/format";
import type { ServicePackageOption } from "@/types/booking";
import type {
  ServiceItem,
  ServicePricingModel,
  ServiceVariant,
} from "@/types/domain";

/**
 * Centralized Phase 2 demo pricing, sorting, and calculation helpers.
 * Guarantees:
 * - Quote-only services never return ৳0 or sort as free.
 * - Quantity is strictly sanitized (finite integer clamped to 1..10).
 * - Inspection fee is never double-charged on top of a booked service.
 */

export function sanitizeBookingQuantity(rawQty: number): number {
  if (!Number.isFinite(rawQty)) return 1;
  return Math.max(1, Math.min(10, Math.floor(rawQty)));
}

export function isQuoteOnlyService(
  service: Pick<ServiceItem, "pricingModel" | "pricingMode" | "estimatedMinBDT" | "estimatedMaxBDT">,
): boolean {
  if (service.pricingMode === "QUOTE_ONLY") return true;
  if (service.pricingModel === "quote") return true;
  if (service.estimatedMinBDT <= 0 && service.estimatedMaxBDT <= 0) return true;
  return false;
}

/**
 * Sort key for ascending price sort.
 * Quote-only and unpriced services always sort last (never treated as ৳0 / free).
 */
export function getSortableMinPrice(
  service: Pick<ServiceItem, "pricingModel" | "pricingMode" | "estimatedMinBDT" | "estimatedMaxBDT">,
): number {
  if (isQuoteOnlyService(service) || service.estimatedMinBDT <= 0) {
    return Number.POSITIVE_INFINITY;
  }
  return service.estimatedMinBDT;
}

/**
 * Sort key for descending price sort.
 * Quote-only and unpriced services always sort last.
 */
export function getSortableMaxPrice(
  service: Pick<ServiceItem, "pricingModel" | "pricingMode" | "estimatedMinBDT" | "estimatedMaxBDT">,
): number {
  if (isQuoteOnlyService(service)) return -1;
  const maxVal = Math.max(service.estimatedMinBDT, service.estimatedMaxBDT);
  return maxVal > 0 ? maxVal : -1;
}

export interface DemoPriceCalculationInput {
  service: ServiceItem;
  quantity?: number;
  visitMode?: "standard" | "inspection";
  packageOption?: ServicePackageOption;
  variant?: ServiceVariant | null;
}

export interface DemoPriceBreakdown {
  quantity: number;
  isQuoteOnly: boolean;
  pricingModel: ServicePricingModel;
  unitMinBDT: number | null;
  unitMaxBDT: number | null;
  labourMinBDT: number | null;
  labourMaxBDT: number | null;
  /** Separate inspection fee added to total (always 0 when included or quote-only to avoid double charging). */
  separateInspectionFeeBDT: number;
  /** Inspection fee value referenced for policy messaging (never double-charged). */
  inspectionFeeIncluded: boolean;
  minTotalBDT: number | null;
  maxTotalBDT: number | null;
  estimatedDurationMinutes: number;
  confidenceLabelEn: string;
  confidenceLabelBn: string;
}

function getConfidenceLabels(service: ServiceItem): { en: string; bn: string } {
  if (isQuoteOnlyService(service)) {
    return {
      en: "Confirmed after scope review",
      bn: "কাজের পরিধি পর্যালোচনার পর নির্ধারিত",
    };
  }
  if (service.pricingConfidence === "preliminary-bd") {
    return {
      en: "Preliminary BD estimate (Sylhet rate may vary)",
      bn: "প্রাথমিক বাংলাদেশি অনুমান (সিলেটে ভিন্ন হতে পারে)",
    };
  }
  return {
    en: "NearFix starter demo estimate",
    bn: "NearFix প্রাথমিক ডেমো আনুমানিক মূল্য",
  };
}

export function calculateDemoBookingPrice({
  service,
  quantity = 1,
  visitMode = "standard",
  packageOption,
  variant = null,
}: DemoPriceCalculationInput): DemoPriceBreakdown {
  const safeQty = sanitizeBookingQuantity(quantity);
  const effectiveVisitMode =
    packageOption?.id === "inspection" ? "inspection" : visitMode;
  const confidence = getConfidenceLabels(service);
  const baseDuration = variant?.durationMinutes ?? service.durationMinutes;

  // Inspection-only visit: charge single inspection/diagnosis rate once, never double-charge.
  if (effectiveVisitMode === "inspection") {
    const rawInspection =
      service.inspectionFeeBDT && service.inspectionFeeBDT > 0
        ? service.inspectionFeeBDT
        : service.pricingModel === "inspection" && service.estimatedMinBDT > 0
          ? service.estimatedMinBDT
          : STANDARD_INSPECTION_FEE_BDT;
    const fee = Math.round(rawInspection);
    return {
      quantity: 1,
      isQuoteOnly: false,
      pricingModel: "inspection",
      unitMinBDT: fee,
      unitMaxBDT: fee,
      labourMinBDT: fee,
      labourMaxBDT: fee,
      separateInspectionFeeBDT: 0,
      inspectionFeeIncluded: true,
      minTotalBDT: fee,
      maxTotalBDT: fee,
      estimatedDurationMinutes: Math.max(25, Math.min(60, baseDuration)),
      confidenceLabelEn: "Single inspection fee — not billed twice if repaired",
      confidenceLabelBn: "একক পরিদর্শন ফি — মেরামতে দুইবার ধরা হয় না",
    };
  }

  // Variant with explicit quote-only pricing on a normally quote-only service
  const variantHasPrice =
    variant !== null &&
    variant.priceBDT !== null &&
    Number.isFinite(variant.priceBDT) &&
    variant.priceBDT > 0;

  if (!variantHasPrice && isQuoteOnlyService(service)) {
    return {
      quantity: safeQty,
      isQuoteOnly: true,
      pricingModel: "quote",
      unitMinBDT: null,
      unitMaxBDT: null,
      labourMinBDT: null,
      labourMaxBDT: null,
      separateInspectionFeeBDT: 0,
      inspectionFeeIncluded: false,
      minTotalBDT: null,
      maxTotalBDT: null,
      estimatedDurationMinutes: baseDuration * safeQty,
      confidenceLabelEn: confidence.en,
      confidenceLabelBn: confidence.bn,
    };
  }

  const multiplier =
    packageOption && Number.isFinite(packageOption.priceMultiplier) && packageOption.priceMultiplier > 0
      ? packageOption.priceMultiplier
      : 1;

  const baseMin = variantHasPrice ? variant.priceBDT! : service.estimatedMinBDT;
  const baseMax = variantHasPrice
    ? Math.max(variant.priceBDT!, variant.maxPriceBDT ?? variant.priceBDT!)
    : Math.max(service.estimatedMinBDT, service.estimatedMaxBDT);

  const unitMinBDT = Math.round((baseMin * multiplier) / 10) * 10;
  const unitMaxBDT = Math.round((baseMax * multiplier) / 10) * 10;
  const labourMinBDT = unitMinBDT * safeQty;
  const labourMaxBDT = unitMaxBDT * safeQty;
  const durationDelta = packageOption?.durationDeltaMinutes ?? 0;
  const estimatedDurationMinutes = Math.max(
    20,
    (baseDuration + durationDelta) * safeQty,
  );

  return {
    quantity: safeQty,
    isQuoteOnly: false,
    pricingModel: service.pricingModel,
    unitMinBDT,
    unitMaxBDT,
    labourMinBDT,
    labourMaxBDT,
    // Inspection is never billed separately on top of a priced service booking.
    separateInspectionFeeBDT: 0,
    inspectionFeeIncluded: true,
    minTotalBDT: labourMinBDT,
    maxTotalBDT: labourMaxBDT,
    estimatedDurationMinutes,
    confidenceLabelEn: confidence.en,
    confidenceLabelBn: confidence.bn,
  };
}

export function formatPriceBreakdownTotal(
  breakdown: DemoPriceBreakdown,
  locale: "en" | "bn" = "en",
): string {
  if (
    breakdown.isQuoteOnly ||
    breakdown.minTotalBDT === null ||
    breakdown.maxTotalBDT === null
  ) {
    return locale === "bn" ? "কোটেশন পর্যালোচনার পর" : "Confirmed after review";
  }
  if (breakdown.pricingModel === "starting") {
    return locale === "bn"
      ? `শুরু ${formatBDT(breakdown.minTotalBDT, "bn")} থেকে`
      : `Starting from ${formatBDT(breakdown.minTotalBDT, "en")}`;
  }
  if (breakdown.minTotalBDT === breakdown.maxTotalBDT) {
    return formatBDT(breakdown.minTotalBDT, locale);
  }
  return `${formatBDT(breakdown.minTotalBDT, locale)}–${formatBDT(breakdown.maxTotalBDT, locale)}`;
}

export function formatDemoPriceSummary(
  service: Pick<
    ServiceItem,
    "estimatedMinBDT" | "estimatedMaxBDT" | "pricingModel" | "pricingMode"
  >,
  locale: "en" | "bn" = "en",
): string {
  if (isQuoteOnlyService(service)) {
    return locale === "bn" ? "কোটেশন অনুরোধ করুন" : "Request a Quote";
  }
  if (service.pricingModel === "starting") {
    return locale === "bn"
      ? `শুরু ${formatBDT(service.estimatedMinBDT, "bn")} থেকে`
      : `From ${formatBDT(service.estimatedMinBDT, "en")}`;
  }
  if (service.estimatedMinBDT === service.estimatedMaxBDT) {
    return formatBDT(service.estimatedMinBDT, locale);
  }
  return `${formatBDT(service.estimatedMinBDT, locale)}–${formatBDT(service.estimatedMaxBDT, locale)}`;
}

export function formatQuantityLabel(
  qty: number,
  locale: "en" | "bn" = "en",
): string {
  const safe = sanitizeBookingQuantity(qty);
  if (locale === "bn") {
    return `${formatLocalizedNumber(safe, "bn")}টি ইউনিট/ভিজিট`;
  }
  return `${safe} ${safe === 1 ? "unit / visit" : "units / visits"}`;
}
