import { ALL_MEDIA_ASSETS } from "@/data/media-registry";
import type {
  RoomId,
  ServiceCategory,
  ServiceCategorySlug,
  ServiceItem,
  ServiceSubcategory,
} from "@/types/domain";
import {
  CATALOG_CATEGORY_DEFS,
  CATALOG_SUBCATEGORIES,
  CATEGORY_ACCENTS,
  type CatalogCategoryDefinition,
  type CategoryAccentTheme,
} from "./categories";
import { LEGACY_SERVICE_ENRICHMENTS } from "./legacy-enrichment";
import {
  CATALOG_ROOMS,
  getRoomById,
  getRoomMedia,
  type CatalogRoomDefinition,
  type RoomHotspot,
} from "./rooms";
import { EXPANSION_SERVICES_A } from "./services-expansion-a";
import { EXPANSION_SERVICES_B } from "./services-expansion-b";
import { EXPANSION_SERVICES_C } from "./services-expansion-c";
import { EXPANSION_SERVICES_D } from "./services-expansion-d";
import { EXPANSION_SERVICES_E } from "./services-expansion-e";
import { EXPANSION_SERVICES_F } from "./services-expansion-f";

export {
  CATALOG_CATEGORY_DEFS,
  CATALOG_ROOMS,
  CATALOG_SUBCATEGORIES,
  CATEGORY_ACCENTS,
  getRoomById,
  getRoomMedia,
  type CatalogCategoryDefinition,
  type CatalogRoomDefinition,
  type CategoryAccentTheme,
  type RoomHotspot,
};

/**
 * Merges the 20 preserved legacy services (passed from mock-services.ts to avoid
 * circular imports and preserve every existing ID, slug, and starter BDT estimate)
 * with all Phase 05 expansion services into one canonical authoritative catalog.
 */
export function buildFullCatalogServices(
  legacyServices: readonly ServiceItem[],
): ServiceItem[] {
  const enrichedLegacy = legacyServices.map((svc): ServiceItem => {
    const extra = LEGACY_SERVICE_ENRICHMENTS[svc.slug];
    if (!extra) return svc;
    return {
      ...svc,
      secondaryCategories: extra.secondaryCategories ?? [],
      subcategorySlug: extra.subcategorySlug,
      rooms: extra.rooms,
      summaryBn: extra.summaryBn,
      detailedDescriptionBn: extra.detailedDescriptionBn,
      pricingMode: extra.pricingMode,
      pricingUnit: extra.pricingUnit,
      priceSource:
        svc.priceSource ??
        (svc.pricingModel === "quote"
          ? "Quote after scope review"
          : "NearFix starter demo estimate (Sylhet)"),
      priceSourceBn:
        svc.priceSourceBn ??
        (svc.pricingModel === "quote"
          ? "কাজের পরিধি পর্যালোচনার পর কোটেশন"
          : "NearFix প্রাথমিক ডেমো আনুমানিক মূল্য (সিলেট)"),
      priceCheckedAt: svc.priceCheckedAt ?? "2026-12-22",
      pricingConfidence:
        svc.pricingConfidence ??
        (svc.pricingModel === "quote" ? "quote-required" : "starter"),
      bookingMode: svc.pricingModel === "quote" ? "quote-request" : "instant-demo",
      fulfillmentState: extra.fulfillmentState,
      publicationStatus: "PUBLISHED",
      requiresQualification: extra.requiresQualification ?? false,
      safetyNoticeEn: extra.safetyNoticeEn,
      safetyNoticeBn: extra.safetyNoticeBn,
      searchAliases: extra.searchAliases,
      includedBn: extra.includedBn,
      notIncludedBn: extra.notIncludedBn,
      preparationStepsBn: extra.preparationStepsBn,
      variants: extra.variants,
      galleryImages: [
        {
          src: svc.imageSrc,
          altEn: svc.imageAlt,
          altBn: svc.imageAltBn ?? svc.titleBn,
        },
      ],
    };
  });

  return [
    ...enrichedLegacy,
    ...EXPANSION_SERVICES_A,
    ...EXPANSION_SERVICES_B,
    ...EXPANSION_SERVICES_C,
    ...EXPANSION_SERVICES_D,
    ...EXPANSION_SERVICES_E,
    ...EXPANSION_SERVICES_F,
  ];
}

export const CATALOG_CATEGORIES: ServiceCategory[] = CATALOG_CATEGORY_DEFS.map(
  (def) => ({
    id: def.id,
    slug: def.slug,
    name: def.name,
    nameBn: def.nameBn,
    shortDescription: def.shortDescription,
    shortDescriptionBn: def.shortDescriptionBn,
    imageSrc: def.imageSrc,
    imageAlt: def.imageAlt,
    imageAltBn: def.imageAltBn,
    iconName: def.iconName,
    accentHex: def.accentHex,
    softBgHex: def.softBgHex,
    displayOrder: def.displayOrder,
    publicationStatus: def.publicationStatus,
    commonProblems: def.commonProblems,
    relatedCategorySlugs: def.relatedCategorySlugs,
    faqs: def.faqs,
  }),
);

export function getCategoryDefinition(
  slug: string,
): CatalogCategoryDefinition | undefined {
  return CATALOG_CATEGORY_DEFS.find((c) => c.slug === slug);
}

export function getSubcategoriesForCategory(
  categorySlug: ServiceCategorySlug,
): ServiceSubcategory[] {
  return CATALOG_SUBCATEGORIES.filter((s) => s.categorySlug === categorySlug);
}

/**
 * Returns all canonical services belonging to a category either primarily
 * OR via cross-listed secondaryCategories (zero duplicate records).
 */
export function filterServicesByCategory(
  allServices: readonly ServiceItem[],
  categorySlug: ServiceCategorySlug,
): ServiceItem[] {
  return allServices.filter(
    (s) =>
      s.category === categorySlug ||
      (s.secondaryCategories?.includes(categorySlug) ?? false),
  );
}

export function filterServicesByRoom(
  allServices: readonly ServiceItem[],
  roomId: RoomId,
): ServiceItem[] {
  return allServices.filter((s) => s.rooms?.includes(roomId) ?? false);
}

export interface CatalogStatsSummary {
  totalCategories: number;
  totalSubcategories: number;
  totalCanonicalServices: number;
  totalVariants: number;
  totalSearchAliases: number;
  totalRooms: number;
  totalImageAssets: number;
  publishedServices: number;
  pricedStarterServices: number;
  quoteOnlyServices: number;
  availableServices: number;
  requestOnlyServices: number;
  unavailableServices: number;
}

export function computeCatalogStats(
  allServices: readonly ServiceItem[],
): CatalogStatsSummary {
  let totalVariants = 0;
  let totalSearchAliases = 0;
  let publishedServices = 0;
  let pricedStarterServices = 0;
  let quoteOnlyServices = 0;
  let availableServices = 0;
  let requestOnlyServices = 0;
  let unavailableServices = 0;

  for (const s of allServices) {
    totalVariants += s.variants?.length ?? 0;
    totalSearchAliases += s.searchAliases?.length ?? 0;
    if ((s.publicationStatus ?? "PUBLISHED") === "PUBLISHED") {
      publishedServices++;
    }
    const mode = s.pricingMode ?? (s.pricingModel === "quote" ? "QUOTE_ONLY" : "FIXED");
    if (mode === "QUOTE_ONLY" || s.pricingModel === "quote") {
      quoteOnlyServices++;
    } else if (s.estimatedMinBDT > 0) {
      pricedStarterServices++;
    }
    const state = s.fulfillmentState ?? "REQUEST_ONLY";
    if (state === "AVAILABLE") availableServices++;
    else if (state === "UNAVAILABLE" || state === "COMING_SOON") unavailableServices++;
    else requestOnlyServices++;
  }

  return {
    totalCategories: CATALOG_CATEGORY_DEFS.length,
    totalSubcategories: CATALOG_SUBCATEGORIES.length,
    totalCanonicalServices: allServices.length,
    totalVariants,
    totalSearchAliases,
    totalRooms: CATALOG_ROOMS.length,
    totalImageAssets: ALL_MEDIA_ASSETS.length,
    publishedServices,
    pricedStarterServices,
    quoteOnlyServices,
    availableServices,
    requestOnlyServices,
    unavailableServices,
  };
}
