import type { ServiceCategorySlug } from "./domain";

export type TechnicianJobStatus =
  | "assigned"
  | "accepted"
  | "on-the-way"
  | "in-progress"
  | "awaiting-confirmation"
  | "completed";

export type ProviderAvailabilityMode = "available" | "busy" | "time-off";

export type ProviderNotificationCategory =
  | "dispatch"
  | "quote"
  | "payout"
  | "verification"
  | "system";

export interface ProviderNotificationRecord {
  id: string;
  title: string;
  titleBn: string;
  message: string;
  messageBn: string;
  category: ProviderNotificationCategory;
  timestampLabel: string;
  timestampLabelBn: string;
  read: boolean;
  href?: string;
}

export interface ProviderServiceRate {
  serviceId: string;
  minBDT: number;
  maxBDT: number;
  inspectionFeeBDT: number;
  note: string;
  updatedLabel: string;
}

export interface AdditionalQuoteItem {
  id: string;
  label: string;
  quantity: number;
  unitPriceBDT: number;
  reason: string;
  approvalStatus: "pending-customer" | "approved-on-site";
}

export interface JobPhotoItem {
  id: string;
  stage: "before" | "after";
  name: string;
  previewUrl: string;
  isObjectUrl: boolean;
}

export interface JobChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

export interface TechnicianJobRecord {
  id: string;
  bookingRef: string;
  serviceTitle: string;
  serviceTitleBn: string;
  category: ServiceCategorySlug;
  packageName: string;
  quantity: number;
  status: TechnicianJobStatus;
  scheduleBucket: "today" | "upcoming" | "completed";
  dateLabel: string;
  timeWindow: string;
  areaId?: string;
  areaName: string;
  postalCode: string;
  /** Revealed only after provider accepts the job to protect customer privacy. */
  streetAndFlat: string;
  gateNote?: string;
  customerNeighborhoodNote?: string;
  /** Privacy-safe display name (first name + last initial). */
  customerShortName: string;
  maskedPhone: string;
  problemDescription: string;
  baseEstimateMinBDT: number;
  baseEstimateMaxBDT: number;
  settledLaborBDT?: number;
  additionalQuotes: AdditionalQuoteItem[];
  photos: JobPhotoItem[];
  checklist: JobChecklistItem[];
  issueReports: Array<{
    id: string;
    category: string;
    note: string;
    timestamp: string;
  }>;
}

export interface WorkDaySchedule {
  day: string;
  dayBn: string;
  shortDay: string;
  shortDayBn: string;
  enabled: boolean;
  morning: boolean;
  afternoon: boolean;
  evening: boolean;
}

export interface TechnicianEarningRecord {
  id: string;
  bookingRef: string;
  serviceTitle: string;
  areaName: string;
  dateLabel: string;
  grossLaborBDT: number;
  technicianShareBDT: number;
  partsReimbursedBDT: number;
  payoutStatus: "settled" | "processing";
}

export interface TechnicianFeedbackRecord {
  id: string;
  bookingRef: string;
  serviceTitle: string;
  areaName: string;
  dateLabel: string;
  customerFirstName: string;
  punctuality: number;
  workmanship: number;
  clarity: number;
  comment: string;
}

export type VerificationDocStatus =
  | "verified"
  | "pending-review"
  | "action-needed";

export interface VerificationDocumentRecord {
  id: string;
  title: string;
  titleBn: string;
  description: string;
  descriptionBn: string;
  status: VerificationDocStatus;
  updatedLabel: string;
  fileName?: string;
}

export interface TechnicianProfileState {
  name: string;
  badgeCode: string;
  tradeTitle: string;
  tradeTitleBn: string;
  phone: string;
  experienceYears: number;
  languages: string;
  dispatchHub: string;
  dispatchHubBn: string;
  activeZones: string[];
  offeredServiceIds: string[];
  onDuty: boolean;
  availabilityMode: ProviderAvailabilityMode;
  maxDailyJobs: number;
  sameDayRequests: boolean;
  emergencySlots: boolean;
  preferredPayoutMethod: "bKash (Demo)" | "Nagad (Demo)" | "Bank Transfer (Demo)";
  smsJobAlerts: boolean;
  lowDataMode: boolean;
}
