import type { ServiceCategorySlug } from "./domain";

export type ServicePackageId = "standard" | "comprehensive" | "inspection";

export interface ServicePackageOption {
  id: ServicePackageId;
  name: string;
  tagline: string;
  description: string;
  priceMultiplier: number;
  fixedMinBDT?: number;
  fixedMaxBDT?: number;
  durationDeltaMinutes: number;
}

export type PaymentPreferenceId = "cash-after" | "mfs-after" | "card-preview";

export interface PaymentPreferenceOption {
  id: PaymentPreferenceId;
  title: string;
  subtitle: string;
  note: string;
  prototypeBadge: string;
}

export interface ProblemPhotoPreview {
  id: string;
  name: string;
  sizeLabel: string;
  previewUrl: string;
  isObjectUrl: boolean;
}

export interface SimulatedTimeSlot {
  id: string;
  label: string;
  windowRange: string;
  status: "available" | "limited" | "booked";
}

export interface BookingDateOption {
  isoDate: string;
  weekdayShort: string;
  dayNumber: string;
  monthShort: string;
  fullLabel: string;
  isFriday: boolean;
}

export interface BookingDraft {
  // Step 1
  categoryFilter: ServiceCategorySlug | "all";
  serviceId: string;
  packageId: ServicePackageId;
  quantity: number;

  // Step 2
  problemDescription: string;
  photos: ProblemPhotoPreview[];

  // Step 3
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  areaId: string;
  streetAddress: string;
  flatFloor: string;
  landmarkNote: string;

  // Step 4
  selectedDateIso: string;
  selectedSlotId: string;

  // Step 6
  paymentPreference: PaymentPreferenceId;
  acceptedEstimateTerms: boolean;
}

export interface ConfirmedDemoBooking {
  reference: string;
  createdAtDisplay: string;
  serviceId: string;
  serviceTitle: string;
  serviceTitleBn: string;
  packageName: string;
  quantity: number;
  problemDescription: string;
  photoCount: number;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  areaName: string;
  fullAddress: string;
  landmarkNote?: string;
  dateLabel: string;
  timeWindowLabel: string;
  estimatedMinBDT: number;
  estimatedMaxBDT: number;
  paymentPreferenceLabel: string;
}
