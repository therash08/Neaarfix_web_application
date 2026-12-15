import type { ServiceCategorySlug } from "@/types/domain";
import type { MediaAssetKey } from "./media-registry";

export interface CategoryAccentTheme {
  accentHex: string;
  softBgHex: string;
  darkBgHex: string;
  borderClass: string;
  badgeTextClass: string;
  iconBgClass: string;
  hoverRingClass: string;
}

/**
 * Controlled category-specific accents extending NearFix's official Navy & Blue palette.
 * Accessible foreground contrast preserved in both Light and Dark themes.
 */
export const CATEGORY_ACCENTS: Record<ServiceCategorySlug, CategoryAccentTheme> =
  {
    "ac-repair": {
      accentHex: "#0EA5E9",
      softBgHex: "#E0F2FE",
      darkBgHex: "#0C2A3E",
      borderClass: "border-sky-200/80 dark:border-sky-800/60",
      badgeTextClass: "text-sky-700 dark:text-sky-300",
      iconBgClass: "bg-[#E0F2FE] text-[#0369A1] dark:bg-sky-950/80 dark:text-sky-300",
      hoverRingClass: "hover:border-sky-400/80 dark:hover:border-sky-500/60",
    },
    electrical: {
      accentHex: "#D97706",
      softBgHex: "#FEF3C7",
      darkBgHex: "#33240C",
      borderClass: "border-amber-200/80 dark:border-amber-800/60",
      badgeTextClass: "text-amber-800 dark:text-amber-300",
      iconBgClass:
        "bg-[#FEF3C7] text-[#B45309] dark:bg-amber-950/80 dark:text-amber-300",
      hoverRingClass: "hover:border-amber-400/80 dark:hover:border-amber-500/60",
    },
    plumbing: {
      accentHex: "#0891B2",
      softBgHex: "#CFFAFE",
      darkBgHex: "#0A2B36",
      borderClass: "border-cyan-200/80 dark:border-cyan-800/60",
      badgeTextClass: "text-cyan-800 dark:text-cyan-300",
      iconBgClass:
        "bg-[#CFFAFE] text-[#0E7490] dark:bg-cyan-950/80 dark:text-cyan-300",
      hoverRingClass: "hover:border-cyan-400/80 dark:hover:border-cyan-500/60",
    },
    "home-cleaning": {
      accentHex: "#059669",
      softBgHex: "#D1FAE5",
      darkBgHex: "#0A2D22",
      borderClass: "border-emerald-200/80 dark:border-emerald-800/60",
      badgeTextClass: "text-emerald-800 dark:text-emerald-300",
      iconBgClass:
        "bg-[#D1FAE5] text-[#047857] dark:bg-emerald-950/80 dark:text-emerald-300",
      hoverRingClass:
        "hover:border-emerald-400/80 dark:hover:border-emerald-500/60",
    },
    "appliance-repair": {
      accentHex: "#EA580C",
      softBgHex: "#FFEDD5",
      darkBgHex: "#351B0B",
      borderClass: "border-orange-200/80 dark:border-orange-800/60",
      badgeTextClass: "text-orange-800 dark:text-orange-300",
      iconBgClass:
        "bg-[#FFEDD5] text-[#C2410C] dark:bg-orange-950/80 dark:text-orange-300",
      hoverRingClass:
        "hover:border-orange-400/80 dark:hover:border-orange-500/60",
    },
    painting: {
      accentHex: "#7C3AED",
      softBgHex: "#EDE9FE",
      darkBgHex: "#241645",
      borderClass: "border-violet-200/80 dark:border-violet-800/60",
      badgeTextClass: "text-violet-800 dark:text-violet-300",
      iconBgClass:
        "bg-[#EDE9FE] text-[#6D28D9] dark:bg-violet-950/80 dark:text-violet-300",
      hoverRingClass:
        "hover:border-violet-400/80 dark:hover:border-violet-500/60",
    },
    carpentry: {
      accentHex: "#92400E",
      softBgHex: "#FEF3C7",
      darkBgHex: "#311E0D",
      borderClass: "border-amber-200/80 dark:border-amber-800/60",
      badgeTextClass: "text-amber-900 dark:text-amber-300",
      iconBgClass:
        "bg-[#FEF3C7] text-[#92400E] dark:bg-amber-950/80 dark:text-amber-300",
      hoverRingClass: "hover:border-amber-500/70 dark:hover:border-amber-500/60",
    },
    "pest-control": {
      accentHex: "#65A30D",
      softBgHex: "#ECFCCB",
      darkBgHex: "#1D2E0B",
      borderClass: "border-lime-200/80 dark:border-lime-800/60",
      badgeTextClass: "text-lime-800 dark:text-lime-300",
      iconBgClass:
        "bg-[#ECFCCB] text-[#4D7C0F] dark:bg-lime-950/80 dark:text-lime-300",
      hoverRingClass: "hover:border-lime-500/70 dark:hover:border-lime-500/60",
    },
  };

export type RoomId =
  | "kitchen"
  | "bathroom"
  | "bedroom"
  | "living-room"
  | "balcony"
  | "entire-home";

export interface RoomDiscoveryConfig {
  id: RoomId;
  mediaKey: MediaAssetKey;
  accentHex: string;
  softBgHex: string;
  /** Real existing service slugs in MOCK_SAMPLE_SERVICES */
  serviceSlugs: string[];
  /** Fallback category slug for quick exploration */
  primaryCategory: ServiceCategorySlug;
  /** Bento grid span on desktop */
  bentoSpanClass: string;
}

export const ROOM_DISCOVERY_ITEMS: readonly RoomDiscoveryConfig[] = [
  {
    id: "kitchen",
    mediaKey: "roomKitchen",
    accentHex: "#EA580C",
    softBgHex: "#FFEDD5",
    serviceSlugs: [
      "kitchen-bathroom-deep-clean",
      "sink-faucet-leak-repair",
      "refrigerator-diagnosis",
      "kitchen-gel-pest-treatment",
    ],
    primaryCategory: "home-cleaning",
    bentoSpanClass: "lg:col-span-6 lg:row-span-2 min-h-[290px] lg:min-h-[420px]",
  },
  {
    id: "bathroom",
    mediaKey: "roomBathroom",
    accentHex: "#0D9488",
    softBgHex: "#CCFBF1",
    serviceSlugs: [
      "bathroom-cleaning",
      "drain-cleaning",
      "bathroom-fittings-flush-repair",
      "geyser-microwave-service",
    ],
    primaryCategory: "plumbing",
    bentoSpanClass: "lg:col-span-6 min-h-[220px] lg:min-h-[200px]",
  },
  {
    id: "living-room",
    mediaKey: "roomLiving",
    accentHex: "#2D6CDF",
    softBgHex: "#D6E4FA",
    serviceSlugs: [
      "ac-basic-servicing",
      "ceiling-fan-light-fixture-installation",
      "damp-patch-putty-touchup",
      "shelf-curtain-rod-furniture-fitting",
    ],
    primaryCategory: "ac-repair",
    bentoSpanClass: "lg:col-span-6 min-h-[220px] lg:min-h-[200px]",
  },
  {
    id: "bedroom",
    mediaKey: "roomBedroom",
    accentHex: "#7C3AED",
    softBgHex: "#EDE9FE",
    serviceSlugs: [
      "split-ac-master-service",
      "light-installation",
      "switch-socket-repair",
      "door-cabinet-hinge-repair",
    ],
    primaryCategory: "electrical",
    bentoSpanClass: "lg:col-span-4 min-h-[210px]",
  },
  {
    id: "balcony",
    mediaKey: "roomBalcony",
    accentHex: "#65A30D",
    softBgHex: "#ECFCCB",
    serviceSlugs: [
      "washing-machine-diagnostics",
      "ac-cooling-fault-diagnosis",
      "minor-pipe-leak-repair",
      "full-home-cockroach-ant-prevention",
    ],
    primaryCategory: "appliance-repair",
    bentoSpanClass: "lg:col-span-4 min-h-[210px]",
  },
  {
    id: "entire-home",
    mediaKey: "roomEntireHome",
    accentHex: "#059669",
    softBgHex: "#D1FAE5",
    serviceSlugs: [
      "full-apartment-refresh-clean",
      "electrical-fault-diagnosis",
      "single-room-wall-refresh",
      "technician-general-inspection",
    ],
    primaryCategory: "home-cleaning",
    bentoSpanClass: "lg:col-span-4 min-h-[210px]",
  },
];

export interface ServiceGalleryItem {
  id: string;
  category: ServiceCategorySlug;
  mediaKey: MediaAssetKey;
  serviceSlug: string;
  titleKey:
    | "landing.galleryAcTitle"
    | "landing.galleryElectricalTitle"
    | "landing.galleryPlumbingTitle"
    | "landing.galleryCleaningTitle"
    | "landing.galleryPaintingTitle"
    | "landing.galleryCarpentryTitle";
  captionKey:
    | "landing.galleryAcCaption"
    | "landing.galleryElectricalCaption"
    | "landing.galleryPlumbingCaption"
    | "landing.galleryCleaningCaption"
    | "landing.galleryPaintingCaption"
    | "landing.galleryCarpentryCaption";
}

/**
 * Authentic household service photography gallery (replaces Before/After slider
 * honestly because genuine matched same-job before/after photo pairs are not yet available).
 */
export const SERVICE_GALLERY_ITEMS: readonly ServiceGalleryItem[] = [
  {
    id: "gal-ac",
    category: "ac-repair",
    mediaKey: "heroAcMaintenance",
    serviceSlug: "ac-basic-servicing",
    titleKey: "landing.galleryAcTitle",
    captionKey: "landing.galleryAcCaption",
  },
  {
    id: "gal-electrical",
    category: "electrical",
    mediaKey: "serviceElectricalOutlet",
    serviceSlug: "switch-socket-repair",
    titleKey: "landing.galleryElectricalTitle",
    captionKey: "landing.galleryElectricalCaption",
  },
  {
    id: "gal-plumbing",
    category: "plumbing",
    mediaKey: "servicePlumbingSink",
    serviceSlug: "sink-faucet-leak-repair",
    titleKey: "landing.galleryPlumbingTitle",
    captionKey: "landing.galleryPlumbingCaption",
  },
  {
    id: "gal-cleaning",
    category: "home-cleaning",
    mediaKey: "serviceBathroomCleaning",
    serviceSlug: "bathroom-cleaning",
    titleKey: "landing.galleryCleaningTitle",
    captionKey: "landing.galleryCleaningCaption",
  },
  {
    id: "gal-painting",
    category: "painting",
    mediaKey: "servicePainting",
    serviceSlug: "damp-patch-putty-touchup",
    titleKey: "landing.galleryPaintingTitle",
    captionKey: "landing.galleryPaintingCaption",
  },
  {
    id: "gal-carpentry",
    category: "carpentry",
    mediaKey: "serviceCarpentry",
    serviceSlug: "door-cabinet-hinge-repair",
    titleKey: "landing.galleryCarpentryTitle",
    captionKey: "landing.galleryCarpentryCaption",
  },
];
