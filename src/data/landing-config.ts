import type { RoomId, ServiceCategorySlug } from "@/types/domain";
import {
  CATALOG_ROOMS,
  CATEGORY_ACCENTS,
  type CategoryAccentTheme,
} from "./catalog";
import type { MediaAssetKey } from "./media-registry";

export { CATEGORY_ACCENTS, type CategoryAccentTheme, type RoomId };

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

/**
 * Homepage Bento Room Discovery — powered directly by the authoritative Phase 05
 * CATALOG_ROOMS mapping so homepage & /services/rooms always stay 100% in sync.
 */
export const ROOM_DISCOVERY_ITEMS: readonly RoomDiscoveryConfig[] =
  CATALOG_ROOMS.filter((room) => room.showOnHomepage).map((room) => ({
    id: room.id,
    mediaKey: room.mediaKey,
    accentHex: room.accentHex,
    softBgHex: room.softBgHex,
    serviceSlugs: room.featuredServiceSlugs,
    primaryCategory: room.primaryCategory,
    bentoSpanClass: room.bentoSpanClass,
  }));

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
