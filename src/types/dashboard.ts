import type { BookingStatus, ServiceCategorySlug } from "./domain";

export interface BookingTimelineEvent {
  id: string;
  label: string;
  description: string;
  timestamp: string;
  state: "completed" | "current" | "upcoming" | "cancelled";
}

export interface AssignedTechnician {
  id: string;
  name: string;
  tradeTitle: string;
  experienceYears: number;
  languages: string[];
  dispatchZone: string;
  badgeCode: string;
  arrivalNote: string;
}

export interface CustomerBookingRecord {
  reference: string;
  serviceId: string;
  serviceSlug: string;
  serviceTitle: string;
  serviceTitleBn: string;
  category: ServiceCategorySlug;
  packageName: string;
  quantity: number;
  status: BookingStatus;
  areaId: string;
  areaName: string;
  fullAddress: string;
  scheduledDateLabel: string;
  scheduledSlot: string;
  estimatedMinBDT: number;
  estimatedMaxBDT: number;
  finalAmountBDT?: number;
  paymentMethod: string;
  issueNotes: string;
  technician?: AssignedTechnician;
  timeline: BookingTimelineEvent[];
  canReschedule: boolean;
  canCancel: boolean;
  hasReview?: boolean;
}

export interface SavedAddressRecord {
  id: string;
  label: string;
  recipientName: string;
  phone: string;
  areaId: string;
  areaName: string;
  postalRange: string;
  streetAddress: string;
  flatFloor: string;
  landmarkNote?: string;
  isDefault: boolean;
}

export type PaymentRecordStatus = "paid" | "pending" | "void";

export interface PaymentHistoryRecord {
  invoiceId: string;
  bookingRef: string;
  serviceTitle: string;
  dateLabel: string;
  methodLabel: string;
  laborBDT: number;
  partsBDT: number;
  totalBDT: number;
  status: PaymentRecordStatus;
  note: string;
}

export interface CustomerNotificationRecord {
  id: string;
  title: string;
  message: string;
  timeAgo: string;
  category: "dispatch" | "schedule" | "billing" | "support";
  unread: boolean;
  href?: string;
}

export interface CustomerReviewRecord {
  id: string;
  bookingRef: string;
  serviceTitle: string;
  technicianName: string;
  dateLabel: string;
  overallRating: number;
  punctualityRating: number;
  workmanshipRating: number;
  clarityRating: number;
  comment: string;
}

export type SupportTicketStatus = "open" | "in-review" | "resolved";

export interface SupportTicketRecord {
  id: string;
  bookingRef?: string;
  subject: string;
  category: "Rescheduling" | "Workmanship" | "Billing" | "Arrival" | "General";
  status: SupportTicketStatus;
  createdAt: string;
  lastUpdate: string;
  message: string;
  coordinatorReply?: string;
}

export interface CustomerProfileState {
  name: string;
  phone: string;
  email: string;
  defaultAreaId: string;
  preferredLanguage: "en" | "bn";
  smsArrivalAlerts: boolean;
  emailReceipts: boolean;
  seasonalReminders: boolean;
  /** Optional local browser preview URL for profile photo upload UI (prototype only). */
  avatarPreviewUrl?: string;
}
