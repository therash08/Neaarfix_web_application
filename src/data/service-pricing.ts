import { formatBDT } from "@/lib/format";
import type {
  ServiceCategorySlug,
  ServiceItem,
  ServicePricingModel,
} from "@/types/domain";

/**
 * Centralized Nearfix Sylhet demonstration pricing configuration (BDT ৳).
 * Single source of truth consumed by Homepage, Service Discovery, Service Details,
 * Booking Summary, Customer Portal, Provider Portal, and Admin Service Management.
 *
 * NOTE: All figures are editable demonstration estimates — not approved production prices.
 */

export const STANDARD_INSPECTION_FEE_BDT = 300;

export const PRICING_MODEL_LABELS: Record<
  ServicePricingModel,
  { en: string; bn: string; shortEn: string; shortBn: string }
> = {
  fixed: {
    en: "Fixed estimate",
    bn: "নির্ধারিত নমুনা মূল্য",
    shortEn: "Fixed",
    shortBn: "নির্ধারিত",
  },
  starting: {
    en: "Starting estimate",
    bn: "সর্বনিম্ন নমুনা মূল্য",
    shortEn: "Starting",
    shortBn: "শুরু",
  },
  range: {
    en: "Estimated range",
    bn: "আনুমানিক পরিসর",
    shortEn: "Range",
    shortBn: "পরিসর",
  },
  inspection: {
    en: "Inspection / diagnosis",
    bn: "পরিদর্শন / ডায়াগনসিস",
    shortEn: "Inspection",
    shortBn: "পরিদর্শন",
  },
  quote: {
    en: "Quote-based",
    bn: "কোটেশন ভিত্তিক",
    shortEn: "Quote",
    shortBn: "কোটেশন",
  },
};

export const PRICING_TRANSPARENCY_RULES = [
  {
    id: "demo-only",
    title: {
      en: "Editable demonstration estimates",
      bn: "পরিবর্তনযোগ্য নমুনা মূল্য",
    },
    detail: {
      en: "All BDT (৳) figures are starter Sylhet demonstration estimates for planning, not final production tariffs.",
      bn: "প্রদর্শিত সব টাকা (৳)-এর মূল্য প্রাথমিক পরিকল্পনার জন্য নমুনা ধারণা—চূড়ান্ত প্রোডাকশন রেট নয়।",
    },
  },
  {
    id: "materials-excluded",
    title: {
      en: "Materials & parts excluded",
      bn: "যন্ত্রাংশ ও উপকরণ আলাদা",
    },
    detail: {
      en: "Replacement parts, cables, switches, valves, paint, or refrigerant are billed separately only if required.",
      bn: "প্রয়োজনীয় পার্টস, সুইচ, পাইপ, রং বা গ্যাস আলাদাভাবে যুক্ত হয়—যদি কাজের জন্য প্রয়োজন পড়ে।",
    },
  },
  {
    id: "no-double-inspection",
    title: {
      en: "No duplicate inspection fee",
      bn: "দ্বিগুণ পরিদর্শন ফি নেই",
    },
    detail: {
      en: `Standard technician inspection is ${formatBDT(STANDARD_INSPECTION_FEE_BDT)}. When inspection is already included in an approved service or diagnosis charge, it is never billed twice.`,
      bn: `সাধারণ টেকনিশিয়ান পরিদর্শন ফি ${formatBDT(STANDARD_INSPECTION_FEE_BDT)}। অনুমোদিত সার্ভিস বা ডায়াগনসিস চার্জে পরিদর্শন অন্তর্ভুক্ত থাকলে তা কখনোই দুইবার নেওয়া হয় না।`,
    },
  },
  {
    id: "customer-approval",
    title: {
      en: "Approval before extra work",
      bn: "অতিরিক্ত কাজে পূর্বসম্মতি",
    },
    detail: {
      en: "Any additional work or replacement cost discovered on site requires your explicit approval before work begins.",
      bn: "কাজের সময় অতিরিক্ত কোনো কাজ বা খরচ দেখা দিলে কাজ শুরুর আগে আপনার স্পষ্ট সম্মতি নেওয়া হয়।",
    },
  },
] as const;

export function formatServicePrice(
  minBDT: number,
  maxBDT: number,
  pricingModel: ServicePricingModel,
  locale: "en" | "bn" = "en",
): string {
  if (pricingModel === "quote" || (minBDT <= 0 && maxBDT <= 0)) {
    return locale === "bn" ? "কোটেশন অনুরোধ করুন" : "Request a quote";
  }

  if (pricingModel === "starting") {
    return locale === "bn"
      ? `শুরু ${formatBDT(minBDT, "bn")} থেকে`
      : `Starting from ${formatBDT(minBDT, "en")}`;
  }

  if (pricingModel === "fixed" || minBDT === maxBDT) {
    return formatBDT(minBDT, locale);
  }

  return `${formatBDT(minBDT, locale)}–${formatBDT(maxBDT, locale)}`;
}

export function formatServiceItemPrice(
  service: Pick<
    ServiceItem,
    "estimatedMinBDT" | "estimatedMaxBDT" | "pricingModel"
  >,
  locale: "en" | "bn" = "en",
): string {
  return formatServicePrice(
    service.estimatedMinBDT,
    service.estimatedMaxBDT,
    service.pricingModel,
    locale,
  );
}

/**
 * Returns a clean, centralized starting price string for a service category
 * so homepage cards stay automatically synchronized with the service catalog.
 */
export function getCategoryStartingPriceLabel(
  categorySlug: ServiceCategorySlug,
  services: ServiceItem[],
  locale: "en" | "bn" = "en",
): string {
  const priced = services.filter(
    (s) =>
      s.category === categorySlug &&
      s.pricingModel !== "quote" &&
      s.estimatedMinBDT > 0,
  );

  if (priced.length === 0) {
    return locale === "bn" ? "কোটেশন ভিত্তিক" : "Quote-based";
  }

  const lowest = Math.min(...priced.map((s) => s.estimatedMinBDT));
  return locale === "bn"
    ? `শুরু ${formatBDT(lowest, "bn")} থেকে`
    : `Starting from ${formatBDT(lowest, "en")}`;
}
