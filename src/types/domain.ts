/**
 * Centralized frontend domain types for Nearfix (Bangladesh local home services).
 * All data using these types is strictly frontend mock data.
 */

export type ServiceCategorySlug =
  | "ac-repair"
  | "electrical"
  | "plumbing"
  | "home-cleaning"
  | "appliance-repair"
  | "painting"
  | "carpentry"
  | "pest-control";

export type ServiceAvailabilityTier = "same-day" | "next-day" | "scheduled";

export type ServicePricingModel =
  | "fixed"
  | "starting"
  | "range"
  | "inspection"
  | "quote";

export interface ServiceFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServicePricingPoint {
  label: string;
  detail: string;
}

export interface ServiceCategory {
  slug: ServiceCategorySlug;
  name: string;
  nameBn: string;
  shortDescription: string;
  shortDescriptionBn?: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  category: ServiceCategorySlug;
  title: string;
  titleBn: string;
  summary: string;
  detailedDescription: string;
  imageSrc: string;
  imageAlt: string;
  estimatedMinBDT: number;
  estimatedMaxBDT: number;
  pricingModel: ServicePricingModel;
  /** True when replacement parts, hardware, or major materials are billed separately upon approval. */
  materialsExcluded: boolean;
  /** True when the service/diagnostic estimate already includes inspection (no duplicate inspection fee). */
  inspectionFeeIncluded: boolean;
  durationMinutes: number;
  pricingNote: string;
  availabilityTier: ServiceAvailabilityTier;
  availableAreaIds: string[];
  featured?: boolean;
  included: string[];
  notIncluded: string[];
  preparationSteps: string[];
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
