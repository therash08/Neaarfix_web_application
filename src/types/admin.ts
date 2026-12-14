import type {
  BookingStatus,
  ServiceAvailabilityTier,
  ServiceCategorySlug,
  ServicePricingModel,
} from "./domain";

export interface AdminBookingItem {
  reference: string;
  customerName: string;
  customerPhoneMasked: string;
  serviceTitle: string;
  category: ServiceCategorySlug;
  areaName: string;
  scheduledDate: string;
  timeWindow: string;
  estimatedBDT: number;
  status: BookingStatus;
  assignedTechnicianId?: string;
  assignedTechnicianName?: string;
  issueSummary: string;
}

export interface AdminCustomerItem {
  id: string;
  name: string;
  phoneMasked: string;
  email: string;
  primaryArea: string;
  totalBookings: number;
  lastVisit: string;
  status: "active" | "flagged";
  notes?: string;
}

export interface AdminTechnicianItem {
  id: string;
  badgeCode: string;
  name: string;
  phoneMasked: string;
  trade: ServiceCategorySlug;
  tradeLabel: string;
  zones: string[];
  experienceYears: number;
  activeJobsToday: number;
  onDuty: boolean;
  verificationStatus: "verified" | "pending" | "suspended";
}

export interface AdminVerificationRequest {
  id: string;
  applicantName: string;
  phoneMasked: string;
  trade: ServiceCategorySlug;
  tradeLabel: string;
  experienceYears: number;
  preferredZones: string[];
  submittedAt: string;
  nidCheck: "format-ok" | "needs-in-person";
  certificateProvided: boolean;
  status: "pending" | "clarification-requested" | "approved" | "rejected";
  reviewerNote?: string;
}

export interface AdminCategoryItem {
  slug: ServiceCategorySlug | string;
  name: string;
  nameBn: string;
  description: string;
  serviceCount: number;
  active: boolean;
}

export interface AdminServicePricingItem {
  id: string;
  title: string;
  titleBn: string;
  category: ServiceCategorySlug;
  pricingModel: ServicePricingModel;
  minBDT: number;
  maxBDT: number;
  durationMinutes: number;
  availability: ServiceAvailabilityTier;
  active: boolean;
}

export interface AdminAreaItem {
  id: string;
  name: string;
  nameBn: string;
  postalRange: string;
  dispatchHub: string;
  activeTechnicians: number;
  status: "active" | "planned" | "paused";
}

export interface AdminPaymentItem {
  invoiceId: string;
  bookingRef: string;
  customerName: string;
  serviceTitle: string;
  dateLabel: string;
  method: string;
  amountBDT: number;
  refundedBDT: number;
  status: "settled" | "pending" | "refunded" | "void";
}

export interface AdminCommissionRule {
  id: string;
  category: ServiceCategorySlug;
  categoryLabel: string;
  platformCommissionPct: number;
  providerSharePct: number;
  minFeeBDT: number;
  partsCommissionPct: number;
  effectiveLabel: string;
  active: boolean;
  note: string;
}

export interface AdminReviewItem {
  id: string;
  bookingRef: string;
  customerFirstName: string;
  technicianName: string;
  serviceTitle: string;
  areaName: string;
  dateLabel: string;
  punctuality: number;
  workmanship: number;
  clarity: number;
  comment: string;
  status: "published" | "under-review" | "hidden";
}

export interface AdminComplaintItem {
  id: string;
  bookingRef: string;
  customerName: string;
  customerPhoneMasked: string;
  providerName: string;
  areaName: string;
  category:
    | "Service Quality"
    | "Overcharging"
    | "Late Arrival"
    | "Property Care"
    | "Conduct";
  severity: "critical" | "high" | "medium";
  subject: string;
  details: string;
  requestedOutcome: string;
  status: "new" | "investigating" | "action-proposed" | "resolved";
  createdAt: string;
  assignedTo: string;
  resolutionNote?: string;
  refundRecommendationBDT?: number;
}

export interface AdminSupportDisputeItem {
  id: string;
  bookingRef?: string;
  reporterType: "Customer" | "Technician";
  reporterName: string;
  category: "Dispute" | "Rescheduling" | "Billing" | "Workmanship" | "Access";
  priority: "high" | "normal";
  subject: string;
  message: string;
  status: "open" | "in-review" | "escalated" | "resolved";
  createdAt: string;
  resolutionNote?: string;
}

export interface AdminWebsiteContentState {
  heroHeadline: string;
  heroBanglaSubtitle: string;
  supportHoursText: string;
  announcementEnabled: boolean;
  announcementText: string;
  faqs: Array<{
    id: string;
    question: string;
    answer: string;
    published: boolean;
  }>;
}

export interface AdminNotificationItem {
  id: string;
  title: string;
  message: string;
  category: "dispatch" | "verification" | "complaint" | "finance" | "broadcast";
  audience:
    | "Admin Ops"
    | "Sylhet Customers (Demo)"
    | "Sylhet Providers (Demo)"
    | "All Users (Demo)";
  priority: "high" | "normal";
  timestamp: string;
  read: boolean;
  href?: string;
}

export interface AdminPlatformSettingsState {
  supportPhoneDisplay: string;
  supportEmail: string;
  dispatchCutoffMinutes: number;
  technicianSharePercent: number;
  allowSameDayBooking: boolean;
  maintenanceBannerMode: boolean;
  requireChecklistForCompletion: boolean;
}

export interface AdminAuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  module:
    | "Bookings"
    | "Dispatch"
    | "Customers"
    | "Technicians"
    | "Verification"
    | "Catalog"
    | "Areas"
    | "Payments"
    | "Commissions"
    | "Reviews"
    | "Complaints"
    | "Support"
    | "Content"
    | "Notifications"
    | "Settings";
  action: string;
  target: string;
  summary: string;
}
