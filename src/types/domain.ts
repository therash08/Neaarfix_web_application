/**
 * Centralized domain types for NearFix (Sylhet, Bangladesh home services marketplace).
 * Extended in Phase 05 to support 30 major categories, subcategories, variants,
 * multi-category cross-listing, 11 rooms, flexible pricing units, and fulfillment states.
 */

export type ServiceCategorySlug =
  | "electrical"
  | "fan-services"
  | "ac-repair"
  | "plumbing"
  | "bathroom"
  | "kitchen"
  | "refrigerator"
  | "washing-machine"
  | "appliance-repair"
  | "water-purifier"
  | "water-pump-tank"
  | "ips-ups-solar"
  | "home-cleaning"
  | "carpentry"
  | "sofa-upholstery"
  | "painting"
  | "masonry-construction"
  | "tiles-flooring"
  | "interior-decoration"
  | "door-window-glass"
  | "lock-home-security"
  | "cctv-smart-home"
  | "computer-networking"
  | "tv-electronics"
  | "pest-control"
  | "home-shifting"
  | "gardening"
  | "laundry-ironing"
  | "domestic-help"
  | "handyman";

export type RoomId =
  | "kitchen"
  | "bathroom"
  | "bedroom"
  | "living-room"
  | "dining-room"
  | "balcony"
  | "rooftop"
  | "garage"
  | "staircase"
  | "garden"
  | "entire-home";

export type ServiceAvailabilityTier = "same-day" | "next-day" | "scheduled";

export type ServicePricingModel =
  | "fixed"
  | "starting"
  | "range"
  | "inspection"
  | "quote";

export type ServicePricingMode =
  | "FIXED"
  | "STARTING_FROM"
  | "INSPECTION"
  | "QUOTE_ONLY";

export type ServicePricingUnit =
  | "PER_VISIT"
  | "PER_UNIT"
  | "PER_ROOM"
  | "PER_ITEM"
  | "PER_SQFT"
  | "CUSTOM_ASSESSMENT";

export type ServiceFulfillmentState =
  | "AVAILABLE"
  | "REQUEST_ONLY"
  | "UNAVAILABLE"
  | "COMING_SOON";

export type PublicationStatus = "PUBLISHED" | "DRAFT" | "ARCHIVED";

export interface ServiceFaqItem {
  id: string;
  question: string;
  questionBn?: string;
  answer: string;
  answerBn?: string;
}

export interface ServicePricingPoint {
  label: string;
  labelBn?: string;
  detail: string;
  detailBn?: string;
}

export interface ServiceSubcategory {
  id: string;
  slug: string;
  categorySlug: ServiceCategorySlug;
  name: string;
  nameBn: string;
  displayOrder: number;
}

export interface ServiceVariant {
  id: string;
  slug: string;
  name: string;
  nameBn: string;
  description: string;
  descriptionBn: string;
  durationMinutes?: number;
  pricingMode: ServicePricingMode;
  pricingUnit: ServicePricingUnit;
  /** Minor/BDT estimate only when approved; null for quote-only variants (never 0). */
  priceBDT: number | null;
  maxPriceBDT?: number | null;
}

export interface ServiceCategory {
  id?: string;
  slug: ServiceCategorySlug;
  name: string;
  nameBn: string;
  shortDescription: string;
  shortDescriptionBn?: string;
  imageSrc: string;
  imageAlt: string;
  imageAltBn?: string;
  iconName?: string;
  accentHex?: string;
  softBgHex?: string;
  displayOrder?: number;
  publicationStatus?: PublicationStatus;
  commonProblems?: Array<{ en: string; bn: string; query: string }>;
  relatedCategorySlugs?: ServiceCategorySlug[];
  faqs?: ServiceFaqItem[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  category: ServiceCategorySlug;
  /** Cross-listed canonical category relationships (no duplicate DB rows). */
  secondaryCategories?: ServiceCategorySlug[];
  subcategorySlug?: string;
  rooms?: RoomId[];
  title: string;
  titleBn: string;
  summary: string;
  summaryBn?: string;
  detailedDescription: string;
  detailedDescriptionBn?: string;
  imageSrc: string;
  imageAlt: string;
  imageAltBn?: string;
  galleryImages?: Array<{ src: string; altEn: string; altBn: string }>;
  estimatedMinBDT: number;
  estimatedMaxBDT: number;
  pricingModel: ServicePricingModel;
  pricingMode?: ServicePricingMode;
  pricingUnit?: ServicePricingUnit;
  /** Phase 2 honest pricing transparency metadata. */
  priceSource?: string;
  priceSourceBn?: string;
  priceCheckedAt?: string;
  pricingConfidence?: "starter" | "preliminary-bd" | "quote-required";
  bookingMode?: "instant-demo" | "quote-request";
  inspectionFeeBDT?: number;
  banglaKeywords?: string[];
  banglishKeywords?: string[];
  fulfillmentState?: ServiceFulfillmentState;
  publicationStatus?: PublicationStatus;
  /** True when replacement parts, hardware, or major materials are billed separately upon approval. */
  materialsExcluded: boolean;
  /** True when the service/diagnostic estimate already includes inspection (no duplicate inspection fee). */
  inspectionFeeIncluded: boolean;
  durationMinutes: number;
  pricingNote: string;
  pricingNoteBn?: string;
  availabilityTier: ServiceAvailabilityTier;
  availableAreaIds: string[];
  featured?: boolean;
  requiresQualification?: boolean;
  safetyNoticeEn?: string;
  safetyNoticeBn?: string;
  searchAliases?: string[];
  variants?: ServiceVariant[];
  included: string[];
  includedBn?: string[];
  notIncluded: string[];
  notIncludedBn?: string[];
  preparationSteps: string[];
  preparationStepsBn?: string[];
  pricingExplanation: ServicePricingPoint[];
  faqs: ServiceFaqItem[];
}

export interface CustomerReview {
  id: string;
  customerName: string;
  areaName: string;
  serviceCategory: string;
  quote: string;
  completedDate: string;
}

export interface CityOption {
  id: string;
  name: string;
  nameBn: string;
  district: string;
  districtBn: string;
  country: string;
  countryBn: string;
  isDefault: boolean;
  launchStage: "launch-city" | "future-city";
}

export interface ServiceArea {
  id: string;
  name: string;
  nameBn: string;
  cityId: string;
  city: string;
  cityBn: string;
  postalRange: string;
  status: "active" | "upcoming";
  /** Explicitly flags initial sample location options (not verified live coverage). */
  isSampleOption: boolean;
  /** Official SCC ward number when verified; null when multi-ward or newly reorganized. */
  wardNumber?: number | null;
  wardVerified?: boolean;
  alternativeSpellings?: string[];
  searchAliases?: string[];
  isOtherManual?: boolean;
}

export type BookingStatus =
  | "requested"
  | "assigned"
  | "in-progress"
  | "completed"
  | "cancelled";

export interface MockBooking {
  reference: string;
  serviceTitle: string;
  category: ServiceCategorySlug;
  areaName: string;
  scheduledSlot: string;
  estimatedBDT: number;
  status: BookingStatus;
  technicianAssigned?: string;
}

export interface MockUser {
  id: string;
  name: string;
  email: string;
  phoneDisplay: string;
  defaultAreaId: string;
  role: "customer" | "coordinator";
}

export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}
