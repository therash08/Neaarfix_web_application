import { ALL_SYLHET_AREA_IDS } from "@/data/mock-areas";
import { MEDIA_REGISTRY, type MediaAssetKey } from "@/data/media-registry";
import type {
  RoomId,
  ServiceAvailabilityTier,
  ServiceCategorySlug,
  ServiceFaqItem,
  ServiceFulfillmentState,
  ServiceItem,
  ServicePricingMode,
  ServicePricingModel,
  ServicePricingUnit,
  ServiceVariant,
} from "@/types/domain";

export const ALL_SYLHET_SAMPLE_AREAS = ALL_SYLHET_AREA_IDS;

export interface CompactVariantInput {
  slug: string;
  name: string;
  nameBn: string;
  description: string;
  descriptionBn: string;
  durationMinutes?: number;
  pricingUnit?: ServicePricingUnit;
}

export interface CompactServiceInput {
  id: string;
  slug: string;
  category: ServiceCategorySlug;
  secondaryCategories?: ServiceCategorySlug[];
  subcategorySlug: string;
  rooms: RoomId[];
  title: string;
  titleBn: string;
  summary: string;
  summaryBn: string;
  detailedDescription?: string;
  detailedDescriptionBn?: string;
  mediaKey: MediaAssetKey;
  galleryKeys?: MediaAssetKey[];
  durationMinutes: number;
  pricingUnit?: ServicePricingUnit;
  /** Optional Phase 2 priced estimate overrides; defaults to honest QUOTE_ONLY when omitted. */
  estimatedMinBDT?: number;
  estimatedMaxBDT?: number;
  pricingModel?: ServicePricingModel;
  pricingMode?: ServicePricingMode;
  priceSource?: string;
  priceSourceBn?: string;
  priceCheckedAt?: string;
  pricingConfidence?: "starter" | "preliminary-bd" | "quote-required";
  inspectionFeeIncluded?: boolean;
  inspectionFeeBDT?: number;
  banglaKeywords?: string[];
  banglishKeywords?: string[];
  fulfillmentState?: ServiceFulfillmentState;
  availabilityTier?: ServiceAvailabilityTier;
  materialsExcluded?: boolean;
  requiresQualification?: boolean;
  safetyNoticeEn?: string;
  safetyNoticeBn?: string;
  featured?: boolean;
  searchAliases?: string[];
  included: string[];
  includedBn: string[];
  notIncluded?: string[];
  notIncludedBn?: string[];
  preparationSteps?: string[];
  preparationStepsBn?: string[];
  variants: CompactVariantInput[];
  faqs?: ServiceFaqItem[];
}

/**
 * Builds a fully typed, honest QUOTE_ONLY catalog service record for newly introduced
 * Phase 05 services (zero invented prices — Phase 07 will attach market-researched tariffs).
 */
export function buildCatalogService(input: CompactServiceInput): ServiceItem {
  const media = MEDIA_REGISTRY[input.mediaKey];
  const unit = input.pricingUnit ?? "CUSTOM_ASSESSMENT";
  const hasPrice =
    typeof input.estimatedMinBDT === "number" && input.estimatedMinBDT > 0;
  const resolvedPricingMode: ServicePricingMode =
    input.pricingMode ?? (hasPrice ? "FIXED" : "QUOTE_ONLY");
  const resolvedPricingModel: ServicePricingModel =
    input.pricingModel ?? (hasPrice ? "range" : "quote");
  const fulfillment =
    input.fulfillmentState ?? (hasPrice ? "AVAILABLE" : "REQUEST_ONLY");
  const materialsExcluded = input.materialsExcluded ?? true;
  const minBDT = hasPrice ? input.estimatedMinBDT! : 0;
  const maxBDT = hasPrice
    ? Math.max(input.estimatedMinBDT!, input.estimatedMaxBDT ?? input.estimatedMinBDT!)
    : 0;
  const resolvedConfidence =
    input.pricingConfidence ?? (hasPrice ? "preliminary-bd" : "quote-required");
  const resolvedSource =
    input.priceSource ??
    (hasPrice
      ? "Comparable BD marketplace estimate (preliminary for Sylhet)"
      : "Quote after scope review");
  const resolvedSourceBn =
    input.priceSourceBn ??
    (hasPrice
      ? "তুলনামূলক বাংলাদেশি বাজার অনুমান (সিলেটে প্রাথমিক)"
      : "কাজের পরিধি পর্যালোচনার পর কোটেশন");

  const variants: ServiceVariant[] = input.variants.map((v, i) => ({
    id: `${input.id}-var-${i + 1}`,
    slug: v.slug,
    name: v.name,
    nameBn: v.nameBn,
    description: v.description,
    descriptionBn: v.descriptionBn,
    durationMinutes: v.durationMinutes ?? input.durationMinutes,
    pricingMode: "QUOTE_ONLY",
    pricingUnit: v.pricingUnit ?? unit,
    priceBDT: null,
    maxPriceBDT: null,
  }));

  const galleryImages = [
    { src: media.localPath, altEn: media.altEn, altBn: media.altBn },
    ...(input.galleryKeys ?? [])
      .filter((k) => k !== input.mediaKey)
      .map((k) => ({
        src: MEDIA_REGISTRY[k].localPath,
        altEn: MEDIA_REGISTRY[k].altEn,
        altBn: MEDIA_REGISTRY[k].altBn,
      })),
  ];

  const defaultNotIncludedEn = materialsExcluded
    ? [
        "Replacement parts, fittings, or consumables unless listed in your approved quote",
        "Unrelated structural modifications or third-party municipal permits",
      ]
    : [
        "Specialty restoration chemicals or third-party disposal fees unless approved",
        "Work outside the agreed rooms or service scope",
      ];

  const defaultNotIncludedBn = materialsExcluded
    ? [
        "অনুমোদিত কোটেশনে উল্লেখ না থাকলে পার্টস, ফিটিংস বা উপকরণের মূল্য আলাদা",
        "সম্পর্কহীন স্ট্রাকচারাল পরিবর্তন বা তৃতীয় পক্ষের অনুমতি",
      ]
    : [
        "অনুমোদিত না হলে বিশেষ রাসায়নিক বা অতিরিক্ত বর্জ্য অপসারণ খরচ",
        "নির্ধারিত রুম বা পরিধির বাইরের অতিরিক্ত কাজ",
      ];

  const defaultPrepEn = [
    "Clear personal belongings around the work area so the technician can inspect safely.",
    "Share brief issue notes or apartment access details when submitting your request.",
  ];
  const defaultPrepBn = [
    "নিরাপদ কাজের সুবিধার্থে নির্ধারিত স্থানের আশপাশ থেকে ব্যক্তিগত জিনিসপত্র সরিয়ে রাখুন।",
    "অনুরোধ পাঠানোর সময় সমস্যার সংক্ষিপ্ত বিবরণ ও বাসার প্রবেশ নির্দেশনা উল্লেখ করুন।",
  ];

  const defaultFaqs: ServiceFaqItem[] = [
    {
      id: `${input.slug}-faq-quote`,
      question: `How is pricing confirmed for ${input.title}?`,
      questionBn: `${input.titleBn}-এর মূল্য কীভাবে নির্ধারণ করা হয়?`,
      answer:
        "This catalog service currently uses request-based quotation. Share your task scope and Sylhet area, and NearFix confirms an itemized BDT quote before any work proceeds.",
      answerBn:
        "এই সেবাটি বর্তমানে কোটেশন-ভিত্তিক। আপনার কাজের বিবরণ ও সিলেটের এলাকা জানালে কাজ শুরুর আগে স্পষ্ট কোটেশন জানিয়ে দেওয়া হয়।",
    },
  ];

  return {
    id: input.id,
    slug: input.slug,
    category: input.category,
    secondaryCategories: input.secondaryCategories ?? [],
    subcategorySlug: input.subcategorySlug,
    rooms: input.rooms,
    title: input.title,
    titleBn: input.titleBn,
    summary: input.summary,
    summaryBn: input.summaryBn,
    detailedDescription:
      input.detailedDescription ??
      `${input.summary} Scoped clearly for Sylhet City households with transparent scope confirmation and written quotation before work starts.`,
    detailedDescriptionBn:
      input.detailedDescriptionBn ??
      `${input.summaryBn} সিলেট সিটির বাসাবাড়ির জন্য কাজ শুরুর আগে স্পষ্ট পরিধি ও লিখিত কোটেশন নিশ্চিত করা হয়।`,
    imageSrc: media.localPath,
    imageAlt: media.altEn,
    imageAltBn: media.altBn,
    galleryImages,
    estimatedMinBDT: minBDT,
    estimatedMaxBDT: maxBDT,
    pricingModel: resolvedPricingModel,
    pricingMode: resolvedPricingMode,
    pricingUnit: unit,
    priceSource: resolvedSource,
    priceSourceBn: resolvedSourceBn,
    priceCheckedAt: input.priceCheckedAt ?? "2026-12-22",
    pricingConfidence: resolvedConfidence,
    bookingMode: hasPrice ? "instant-demo" : "quote-request",
    inspectionFeeBDT: input.inspectionFeeBDT,
    banglaKeywords: input.banglaKeywords ?? [],
    banglishKeywords: input.banglishKeywords ?? [],
    fulfillmentState: fulfillment,
    publicationStatus: "PUBLISHED",
    materialsExcluded,
    inspectionFeeIncluded: input.inspectionFeeIncluded ?? hasPrice,
    durationMinutes: input.durationMinutes,
    pricingNote: hasPrice
      ? "Preliminary demo estimate (BDT). Materials, spare parts, or gas refills are excluded and require your approval before work starts."
      : "Quote-based catalog service — pricing is confirmed after reviewing your task scope. Parts and materials are billed only upon approval.",
    pricingNoteBn: hasPrice
      ? "প্রাথমিক ডেমো আনুমানিক মূল্য (টাকা)। পার্টস, উপকরণ বা গ্যাস রিফিল আলাদা এবং আপনার সম্মতি সাপেক্ষে।"
      : "কোটেশন-ভিত্তিক সেবা — কাজের পরিধি পর্যালোচনার পর চূড়ান্ত মূল্য জানানো হয়। যন্ত্রাংশ ও উপকরণ আপনার সম্মতি সাপেক্ষে।",
    availabilityTier: input.availabilityTier ?? "scheduled",
    availableAreaIds: ALL_SYLHET_SAMPLE_AREAS,
    featured: input.featured ?? false,
    requiresQualification: input.requiresQualification ?? false,
    safetyNoticeEn: input.safetyNoticeEn,
    safetyNoticeBn: input.safetyNoticeBn,
    searchAliases: input.searchAliases ?? [],
    variants,
    included: input.included,
    includedBn: input.includedBn,
    notIncluded: input.notIncluded ?? defaultNotIncludedEn,
    notIncludedBn: input.notIncludedBn ?? defaultNotIncludedBn,
    preparationSteps: input.preparationSteps ?? defaultPrepEn,
    preparationStepsBn: input.preparationStepsBn ?? defaultPrepBn,
    pricingExplanation: [
      {
        label: "Quote-based assessment",
        labelBn: "কোটেশন-ভিত্তিক মূল্যায়ন",
        detail:
          "Final pricing depends on task scope, site condition, and required parts. No work begins without your explicit approval.",
        detailBn:
          "কাজের ধরন, বাসার অবস্থা ও প্রয়োজনীয় যন্ত্রাংশ অনুযায়ী চূড়ান্ত মূল্য নির্ধারিত হয়। আপনার সম্মতি ছাড়া কোনো কাজ শুরু হয় না।",
      },
      {
        label: materialsExcluded ? "Parts & materials excluded" : "Standard supplies clarified",
        labelBn: materialsExcluded ? "যন্ত্রাংশ ও উপকরণ আলাদা" : "উপকরণ সংক্রান্ত তথ্য",
        detail: materialsExcluded
          ? "Replacement hardware, cables, fixtures, or parts are quoted separately and installed only with your consent."
          : "Basic service supplies are clarified during quotation; specialty materials require separate approval.",
        detailBn: materialsExcluded
          ? "প্রয়োজনীয় পার্টস, তার বা ফিটিংস আলাদাভাবে উল্লেখ করা হয় এবং আপনার সম্মতিতেই লাগানো হয়।"
          : "প্রাথমিক উপকরণের তথ্য কোটেশনে স্পষ্ট থাকে; বিশেষ কোনো উপকরণ লাগলে আগে জানানো হয়।",
      },
    ],
    faqs: input.faqs && input.faqs.length > 0 ? input.faqs : defaultFaqs,
  };
}
