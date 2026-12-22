import {
  DEMO_BOOKINGS_STORAGE_KEY,
  generateDemoBookingId,
  type DemoBookingRecord,
  type DemoBookingStatus,
  type DhakaTimeSlotOption,
} from "@/lib/demo-bookings";
import { getDhakaNowParts } from "@/lib/demo-bookings";
import { MOCK_SERVICE_AREAS } from "@/data/mock-areas";
import { MOCK_SAMPLE_SERVICES } from "@/data/mock-services";
import type { ServiceCategorySlug, ServiceItem } from "@/types/domain";

/**
 * Centralized Phase 3 Shared Demo Marketplace Store.
 * Single local source of truth synchronizing:
 * - Public /book and /bookings (Phase 2 compatibility)
 * - Customer Dashboard (/customer/*)
 * - Service Provider Dashboard (/provider/*)
 * - Admin Operations Dashboard (/admin/*)
 * - Admin local catalog overrides reflected on /services
 *
 * IMPORTANT: Strictly non-sensitive synthetic demo data in browser localStorage.
 * Never store passwords, OTPs, card numbers, NID documents, or real tokens.
 */

export const DEMO_MARKETPLACE_STORAGE_KEY = "nearfix-demo-marketplace-v3";
export const DEMO_SESSION_STORAGE_KEY = "nearfix-demo-session-v3";

export const DEMO_CUSTOMER_PRIMARY_ID = "demo-customer-001";
export const DEMO_PROVIDER_PRIMARY_ID = "demo-provider-approved-001";
export const DEMO_PROVIDER_PENDING_ID = "demo-provider-pending-001";
export const DEMO_ADMIN_PRIMARY_ID = "demo-admin-001";

export type DemoRole = "guest" | "customer" | "provider" | "admin";
export type DemoProviderAvailability = "available" | "busy" | "offline";
export type DemoApprovalStatus = "pending" | "approved" | "rejected";
export type DemoAudienceRole = "customer" | "provider" | "admin";

export interface DemoCustomer {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  areaId: string;
  joinedAt: string;
  status: "active" | "suspended";
}

export interface DemoProvider {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  profession: string;
  professionBn: string;
  experienceYears: number;
  bio: string;
  serviceCategories: ServiceCategorySlug[];
  serviceAreaIds: string[];
  availability: DemoProviderAvailability;
  workingDays: string[];
  workingHours: string;
  approvalStatus: DemoApprovalStatus;
  rejectionReason: string | null;
  badgeCode: string;
  joinedAt: string;
}

export interface DemoQuoteOffer {
  amountBDT: number;
  note: string;
  submittedByProviderId: string;
  submittedByProviderName: string;
  submittedAt: string;
  status: "submitted" | "accepted" | "declined";
}

export interface DemoTimelineEvent {
  id: string;
  status: DemoBookingStatus | "Rescheduled" | "Quoted" | "Assigned" | "Reviewed";
  labelEn: string;
  labelBn: string;
  detailEn: string;
  detailBn: string;
  at: string;
}

export interface DemoMarketplaceBooking {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  providerId: string | null;
  providerName: string | null;
  declinedByProviderIds: string[];
  serviceId: string;
  serviceSlug: string;
  serviceTitleEn: string;
  serviceTitleBn: string;
  categorySlug: ServiceCategorySlug;
  variantSlug?: string | null;
  variantNameEn?: string | null;
  variantNameBn?: string | null;
  visitMode: "standard" | "inspection";
  quantity: number;
  isQuoteOnly: boolean;
  estimatedMinBDT: number | null;
  estimatedMaxBDT: number | null;
  agreedPriceBDT: number | null;
  quoteOffer?: DemoQuoteOffer;
  status: DemoBookingStatus;
  areaId: string;
  areaNameEn: string;
  areaNameBn: string;
  customAreaLabel?: string;
  address: string;
  landmark?: string;
  notes?: string;
  scheduledDate: string; // YYYY-MM-DD in Asia/Dhaka
  slotId: string;
  slotLabelEn: string;
  slotLabelBn: string;
  estimatedDurationMinutes: number;
  paymentLabelEn: string;
  paymentLabelBn: string;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  cancelReason?: string;
  timeline: DemoTimelineEvent[];
}

export interface DemoEarning {
  id: string;
  bookingId: string;
  providerId: string;
  serviceTitleEn: string;
  serviceTitleBn: string;
  completedAt: string;
  grossBDT: number;
  commissionPct: number;
  commissionBDT: number;
  netBDT: number;
  status: "recorded" | "pending";
}

export interface DemoReview {
  id: string;
  bookingId: string;
  customerId: string;
  customerName: string;
  providerId: string;
  serviceId: string;
  serviceTitleEn: string;
  serviceTitleBn: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  createdAt: string;
  updatedAt: string;
  moderationStatus: "published" | "flagged" | "hidden";
}

export interface DemoNotification {
  id: string;
  audienceRole: DemoAudienceRole;
  targetUserId?: string;
  titleEn: string;
  titleBn: string;
  bodyEn: string;
  bodyBn: string;
  href: string;
  createdAt: string;
  read: boolean;
  category:
    | "booking"
    | "assignment"
    | "quote"
    | "status"
    | "review"
    | "application"
    | "system";
}

export interface DemoAddress {
  id: string;
  customerId: string;
  label: "Home" | "Office" | "Other";
  areaId: string;
  streetAddress: string;
  landmark: string;
  isDefault: boolean;
}

export interface DemoServiceOverride {
  serviceId: string;
  titleEn?: string;
  titleBn?: string;
  summaryEn?: string;
  summaryBn?: string;
  estimatedMinBDT?: number;
  estimatedMaxBDT?: number;
  durationMinutes?: number;
  enabled: boolean;
  featured?: boolean;
  updatedAt: string;
  updatedBy: string;
}

export interface DemoActivity {
  id: string;
  actorRole: DemoAudienceRole | "guest";
  actorName: string;
  action: string;
  targetId: string;
  summary: string;
  at: string;
}

export interface DemoMarketplaceState {
  version: 3;
  /** Configurable sample assumption for demo earnings calculation (not official platform fee). */
  commissionPct: number;
  customers: DemoCustomer[];
  providers: DemoProvider[];
  bookings: DemoMarketplaceBooking[];
  earnings: DemoEarning[];
  reviews: DemoReview[];
  notifications: DemoNotification[];
  addresses: DemoAddress[];
  favoriteServiceIds: string[];
  serviceOverrides: Record<string, DemoServiceOverride>;
  activities: DemoActivity[];
}

export interface DemoActionResult<T = DemoMarketplaceState> {
  ok: boolean;
  state: T;
  error?: string;
  createdId?: string;
}

/* -------------------------------------------------------------------------- */
/* Helpers                                                                     */
/* -------------------------------------------------------------------------- */

function addDays(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d + days, 12, 0, 0));
  return `${utc.getUTCFullYear()}-${String(utc.getUTCMonth() + 1).padStart(2, "0")}-${String(utc.getUTCDate()).padStart(2, "0")}`;
}

function makeIso(daysOffset: number, hour = 10, now = new Date()): string {
  const copy = new Date(now.getTime() + daysOffset * 86_400_000);
  copy.setUTCHours(Math.max(0, hour - 6), 0, 0, 0);
  return copy.toISOString();
}

function getAreaNames(areaId: string): { en: string; bn: string } {
  const found = MOCK_SERVICE_AREAS.find((a) => a.id === areaId);
  return found
    ? { en: found.name, bn: found.nameBn }
    : { en: "Zindabazar", bn: "জিন্দাবাজার" };
}

function makeEarningFromBooking(
  booking: DemoMarketplaceBooking,
  commissionPct: number,
  providerId: string,
): DemoEarning {
  const gross =
    booking.agreedPriceBDT ??
    booking.estimatedMinBDT ??
    0;
  const pct = Math.max(0, Math.min(50, commissionPct));
  const commissionBDT = Math.round((gross * pct) / 100);
  return {
    id: `earn-${booking.id}`,
    bookingId: booking.id,
    providerId,
    serviceTitleEn: booking.serviceTitleEn,
    serviceTitleBn: booking.serviceTitleBn,
    completedAt: booking.completedAt ?? new Date().toISOString(),
    grossBDT: gross,
    commissionPct: pct,
    commissionBDT,
    netBDT: Math.max(0, gross - commissionBDT),
    status: "recorded",
  };
}

function pushNotif(
  list: DemoNotification[],
  entry: Omit<DemoNotification, "id" | "createdAt" | "read">,
  at?: string,
): DemoNotification[] {
  const next: DemoNotification = {
    ...entry,
    id: `ntf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: at ?? new Date().toISOString(),
    read: false,
  };
  return [next, ...list].slice(0, 100);
}

function pushActivity(
  list: DemoActivity[],
  entry: Omit<DemoActivity, "id" | "at">,
  at?: string,
): DemoActivity[] {
  const next: DemoActivity = {
    ...entry,
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    at: at ?? new Date().toISOString(),
  };
  return [next, ...list].slice(0, 120);
}

/* -------------------------------------------------------------------------- */
/* Seed Dataset (12 Customers, 8 Providers, 24 Bookings, Reviews, Alerts)     */
/* -------------------------------------------------------------------------- */

export function buildInitialDemoMarketplaceState(
  now: Date = new Date(),
): DemoMarketplaceState {
  const today = getDhakaNowParts(now).dateStr;
  const commissionPct = 15;

  const customers: DemoCustomer[] = [
    { id: DEMO_CUSTOMER_PRIMARY_ID, fullName: "Rahim Ahmed", email: "customer@nearfix.test", phone: "01700000101", areaId: "zindabazar", joinedAt: makeIso(-90, 9, now), status: "active" },
    { id: "demo-customer-002", fullName: "Farhana Yasmin", email: "farhana@nearfix.test", phone: "01700000102", areaId: "ambarkhana", joinedAt: makeIso(-82, 11, now), status: "active" },
    { id: "demo-customer-003", fullName: "Mahmudul Hasan", email: "mahmud@nearfix.test", phone: "01700000103", areaId: "uposhohor", joinedAt: makeIso(-75, 14, now), status: "active" },
    { id: "demo-customer-004", fullName: "Nusrat Jahan", email: "nusrat@nearfix.test", phone: "01700000104", areaId: "subidbazar", joinedAt: makeIso(-68, 10, now), status: "active" },
    { id: "demo-customer-005", fullName: "Tanvir Rahman", email: "tanvir@nearfix.test", phone: "01700000105", areaId: "mirabazar", joinedAt: makeIso(-60, 12, now), status: "active" },
    { id: "demo-customer-006", fullName: "Sadia Islam", email: "sadia@nearfix.test", phone: "01700000106", areaId: "shibganj", joinedAt: makeIso(-54, 15, now), status: "active" },
    { id: "demo-customer-007", fullName: "Imran Chowdhury", email: "imran@nearfix.test", phone: "01700000107", areaId: "tilagor", joinedAt: makeIso(-48, 10, now), status: "active" },
    { id: "demo-customer-008", fullName: "Maliha Karim", email: "maliha@nearfix.test", phone: "01700000108", areaId: "kumarpara", joinedAt: makeIso(-40, 16, now), status: "active" },
    { id: "demo-customer-009", fullName: "Ashikur Rahman", email: "ashik@nearfix.test", phone: "01700000109", areaId: "akhalia", joinedAt: makeIso(-35, 9, now), status: "active" },
    { id: "demo-customer-010", fullName: "Ruma Akter", email: "ruma@nearfix.test", phone: "01700000110", areaId: "pathantula", joinedAt: makeIso(-28, 13, now), status: "active" },
    { id: "demo-customer-011", fullName: "Saiful Islam", email: "saiful@nearfix.test", phone: "01700000111", areaId: "jalalabad", joinedAt: makeIso(-18, 11, now), status: "active" },
    { id: "demo-customer-012", fullName: "Jannat Ara", email: "jannat@nearfix.test", phone: "01700000112", areaId: "bagbari", joinedAt: makeIso(-10, 15, now), status: "suspended" },
  ];

  const providers: DemoProvider[] = [
    {
      id: DEMO_PROVIDER_PRIMARY_ID,
      fullName: "Karim Hossain",
      email: "provider@nearfix.test",
      phone: "01800000201",
      profession: "AC & Electrical Technician",
      professionBn: "এসি ও বৈদ্যুতিক টেকনিশিয়ান",
      experienceYears: 6,
      bio: "Residential split AC servicing, jet wash, cooling fault diagnosis, and home electrical maintenance across Sylhet City.",
      serviceCategories: ["ac-repair", "electrical", "fan-services"],
      serviceAreaIds: ["zindabazar", "ambarkhana", "uposhohor", "subidbazar", "kumarpara", "mirabazar", "shibganj", "tilagor", "chowhatta", "nayasarak", "bandar-bazar", "pathantula", "akhalia"],
      availability: "available",
      workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
      workingHours: "09:00 – 20:00",
      approvalStatus: "approved",
      rejectionReason: null,
      badgeCode: "NF-PRV-01",
      joinedAt: makeIso(-120, 9, now),
    },
    {
      id: "demo-provider-002",
      fullName: "Mizanur Rahman",
      email: "mizan@nearfix.test",
      phone: "01800000202",
      profession: "Plumbing & Bathroom Specialist",
      professionBn: "প্লাম্বিং ও বাথরুম বিশেষজ্ঞ",
      experienceYears: 8,
      bio: "Water tap repairs, pipe leak fixes, basin/commode servicing, and bathroom fitting installations.",
      serviceCategories: ["plumbing", "bathroom", "kitchen"],
      serviceAreaIds: ["zindabazar", "ambarkhana", "uposhohor", "mirabazar", "shibganj", "tilagor", "kumarpara", "naiorpul"],
      availability: "available",
      workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
      workingHours: "09:00 – 19:00",
      approvalStatus: "approved",
      rejectionReason: null,
      badgeCode: "NF-PRV-02",
      joinedAt: makeIso(-110, 10, now),
    },
    {
      id: "demo-provider-003",
      fullName: "Salma Begum",
      email: "salma@nearfix.test",
      phone: "01800000203",
      profession: "Home & Deep Cleaning Lead",
      professionBn: "হোম ও ডিপ ক্লিনিং বিশেষজ্ঞ",
      experienceYears: 5,
      bio: "Kitchen, bathroom, sofa shampoo, balcony, and apartment deep cleaning team lead in Sylhet.",
      serviceCategories: ["home-cleaning", "sofa-upholstery", "kitchen", "bathroom"],
      serviceAreaIds: ["zindabazar", "ambarkhana", "uposhohor", "subidbazar", "kumarpara", "jalalabad", "shahi-eidgah"],
      availability: "busy",
      workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed"],
      workingHours: "08:30 – 18:00",
      approvalStatus: "approved",
      rejectionReason: null,
      badgeCode: "NF-PRV-03",
      joinedAt: makeIso(-95, 10, now),
    },
    {
      id: "demo-provider-004",
      fullName: "Shakil Mia",
      email: "shakil@nearfix.test",
      phone: "01800000204",
      profession: "Home Appliance Technician",
      professionBn: "হোম অ্যাপ্লায়েন্স টেকনিশিয়ান",
      experienceYears: 7,
      bio: "Refrigerator, washing machine, microwave oven, and small kitchen appliance diagnostics.",
      serviceCategories: ["refrigerator", "washing-machine", "appliance-repair"],
      serviceAreaIds: ["zindabazar", "ambarkhana", "subidbazar", "pathantula", "akhalia", "madina-market"],
      availability: "available",
      workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
      workingHours: "10:00 – 20:00",
      approvalStatus: "approved",
      rejectionReason: null,
      badgeCode: "NF-PRV-04",
      joinedAt: makeIso(-85, 11, now),
    },
    {
      id: "demo-provider-005",
      fullName: "Rashedul Islam",
      email: "rashed@nearfix.test",
      phone: "01800000205",
      profession: "Carpentry & Painting Specialist",
      professionBn: "কাঠমিস্ত্রি ও পেইন্টিং বিশেষজ্ঞ",
      experienceYears: 9,
      bio: "Bed/wardrobe repair, door hinge alignment, wall putty patching, and interior paint touch-ups.",
      serviceCategories: ["carpentry", "painting", "handyman"],
      serviceAreaIds: ["zindabazar", "uposhohor", "mirabazar", "shibganj", "tilagor", "majortila", "mendibag"],
      availability: "offline",
      workingDays: ["Sun", "Mon", "Tue", "Wed", "Thu"],
      workingHours: "09:00 – 18:00",
      approvalStatus: "approved",
      rejectionReason: null,
      badgeCode: "NF-PRV-05",
      joinedAt: makeIso(-72, 9, now),
    },
    {
      id: DEMO_PROVIDER_PENDING_ID,
      fullName: "Rafiqul Islam",
      email: "pending@nearfix.demo",
      phone: "01811223344",
      profession: "Plumbing & Bathroom Specialist",
      professionBn: "প্লাম্বিং ও বাথরুম বিশেষজ্ঞ",
      experienceYears: 4,
      bio: "Kitchen tap replacement, pipe leak fixes, and bathroom fittings servicing in Sylhet.",
      serviceCategories: ["plumbing", "bathroom"],
      serviceAreaIds: ["shibganj", "tilagor", "mirabazar"],
      availability: "available",
      workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
      workingHours: "09:00 – 19:00",
      approvalStatus: "pending",
      rejectionReason: null,
      badgeCode: "NF-APP-02",
      joinedAt: makeIso(-5, 11, now),
    },
    {
      id: "demo-provider-pending-002",
      fullName: "Arifur Rahman",
      email: "arif.app@nearfix.test",
      phone: "01800000207",
      profession: "Pest Control Technician",
      professionBn: "পেস্ট কন্ট্রোল টেকনিশিয়ান",
      experienceYears: 3,
      bio: "Odorless cockroach gel treatment and residential ant/mosquito management.",
      serviceCategories: ["pest-control", "home-cleaning"],
      serviceAreaIds: ["zindabazar", "ambarkhana", "subidbazar", "akhalia"],
      availability: "available",
      workingDays: ["Sat", "Sun", "Mon", "Tue", "Thu"],
      workingHours: "10:00 – 18:00",
      approvalStatus: "pending",
      rejectionReason: null,
      badgeCode: "NF-APP-03",
      joinedAt: makeIso(-3, 14, now),
    },
    {
      id: "demo-provider-pending-003",
      fullName: "Sohel Ahmed",
      email: "sohel.app@nearfix.test",
      phone: "01800000208",
      profession: "CCTV & Smart Home Installer",
      professionBn: "সিসিটিভি ও স্মার্ট হোম ইনস্টলার",
      experienceYears: 5,
      bio: "Residential Wi-Fi mesh setup, doorbell installation, and home CCTV servicing.",
      serviceCategories: ["cctv-smart-home", "computer-networking", "electrical"],
      serviceAreaIds: ["zindabazar", "uposhohor", "kumarpara", "chowhatta"],
      availability: "available",
      workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
      workingHours: "09:30 – 19:30",
      approvalStatus: "pending",
      rejectionReason: null,
      badgeCode: "NF-APP-04",
      joinedAt: makeIso(-1, 10, now),
    },
  ];

  const findSvc = (slug: string): ServiceItem =>
    MOCK_SAMPLE_SERVICES.find((s) => s.slug === slug) ?? MOCK_SAMPLE_SERVICES[0];

  const seedDefs: Array<{
    id: string;
    custIdx: number;
    provId: string | null;
    slug: string;
    areaId: string;
    dayOffset: number;
    slotId: string;
    slotEn: string;
    slotBn: string;
    status: DemoBookingStatus;
    qty?: number;
    agreed?: number;
    quoteAmount?: number;
    notes?: string;
  }> = [
    // Customer 0 (Rahim Ahmed) bookings spanning all lifecycle states
    { id: "NF-DEMO-A1001", custIdx: 0, provId: DEMO_PROVIDER_PRIMARY_ID, slug: "ac-basic-servicing", areaId: "zindabazar", dayOffset: 0, slotId: "slot-14-16", slotEn: "2:00 PM – 4:00 PM", slotBn: "দুপুর ২:০০ – বিকাল ৪:০০", status: "Confirmed", qty: 1, notes: "Bedroom split AC filter cleaning." },
    { id: "NF-DEMO-A1002", custIdx: 0, provId: DEMO_PROVIDER_PRIMARY_ID, slug: "switch-socket-repair", areaId: "zindabazar", dayOffset: -1, slotId: "slot-11-13", slotEn: "11:00 AM – 1:00 PM", slotBn: "সকাল ১১:০০ – দুপুর ১:০০", status: "In Progress", qty: 2, notes: "Living room 3-pin socket loose." },
    { id: "NF-DEMO-A1003", custIdx: 0, provId: DEMO_PROVIDER_PRIMARY_ID, slug: "ac-jet-wash-servicing", areaId: "zindabazar", dayOffset: -6, slotId: "slot-09-11", slotEn: "9:00 AM – 11:00 AM", slotBn: "সকাল ৯:০০ – ১১:০০", status: "Completed", qty: 1, agreed: 1100 },
    { id: "NF-DEMO-A1004", custIdx: 0, provId: "demo-provider-002", slug: "water-tap-new-installation", areaId: "ambarkhana", dayOffset: -14, slotId: "slot-16-18", slotEn: "4:00 PM – 6:00 PM", slotBn: "বিকাল ৪:০০ – সন্ধ্যা ৬:০০", status: "Completed", qty: 1, agreed: 400 },
    { id: "NF-DEMO-A1005", custIdx: 0, provId: null, slug: "ceiling-fan-inspection-repair", areaId: "zindabazar", dayOffset: 1, slotId: "slot-11-13", slotEn: "11:00 AM – 1:00 PM", slotBn: "সকাল ১১:০০ – দুপুর ১:০০", status: "Requested", qty: 1, notes: "Fan spinning slowly in master bedroom." },
    { id: "NF-DEMO-A1006", custIdx: 0, provId: null, slug: "full-apartment-refresh-clean", areaId: "zindabazar", dayOffset: 3, slotId: "slot-09-11", slotEn: "9:00 AM – 11:00 AM", slotBn: "সকাল ৯:০০ – ১১:০০", status: "Quote Requested", qty: 1, quoteAmount: 4200, notes: "3-bedroom apartment post-monsoon refresh." },
    { id: "NF-DEMO-A1007", custIdx: 0, provId: null, slug: "wall-crack-damp-putty-repair", areaId: "zindabazar", dayOffset: -19, slotId: "slot-14-16", slotEn: "2:00 PM – 4:00 PM", slotBn: "দুপুর ২:০০ – বিকাল ৪:০০", status: "Cancelled", qty: 1 },

    // Other Sylhet customers across all providers
    { id: "NF-DEMO-B2001", custIdx: 1, provId: null, slug: "ac-basic-servicing", areaId: "ambarkhana", dayOffset: 1, slotId: "slot-09-11", slotEn: "9:00 AM – 11:00 AM", slotBn: "সকাল ৯:০০ – ১১:০০", status: "Requested", qty: 2, notes: "Two 1.5 ton split units need pre-summer wash." },
    { id: "NF-DEMO-B2002", custIdx: 2, provId: DEMO_PROVIDER_PRIMARY_ID, slug: "short-circuit-trip-inspection", areaId: "uposhohor", dayOffset: 0, slotId: "slot-16-18", slotEn: "4:00 PM – 6:00 PM", slotBn: "বিকাল ৪:০০ – সন্ধ্যা ৬:০০", status: "Confirmed", qty: 1 },
    { id: "NF-DEMO-B2003", custIdx: 3, provId: null, slug: "ac-drain-pipe-cleaning", areaId: "subidbazar", dayOffset: 2, slotId: "slot-14-16", slotEn: "2:00 PM – 4:00 PM", slotBn: "দুপুর ২:০০ – বিকাল ৪:০০", status: "Requested", qty: 1, notes: "Water dripping inside bedroom." },
    { id: "NF-DEMO-B2004", custIdx: 4, provId: DEMO_PROVIDER_PRIMARY_ID, slug: "doorbell-chime-installation", areaId: "mirabazar", dayOffset: -3, slotId: "slot-11-13", slotEn: "11:00 AM – 1:00 PM", slotBn: "সকাল ১১:০০ – দুপুর ১:০০", status: "Completed", qty: 1, agreed: 350 },
    { id: "NF-DEMO-B2005", custIdx: 5, provId: DEMO_PROVIDER_PRIMARY_ID, slug: "ac-cooling-fault-diagnosis", areaId: "shibganj", dayOffset: -8, slotId: "slot-14-16", slotEn: "2:00 PM – 4:00 PM", slotBn: "দুপুর ২:০০ – বিকাল ৪:০০", status: "Completed", qty: 1, agreed: 500 },
    { id: "NF-DEMO-B2006", custIdx: 6, provId: "demo-provider-002", slug: "minor-pipe-leak-repair", areaId: "tilagor", dayOffset: 0, slotId: "slot-11-13", slotEn: "11:00 AM – 1:00 PM", slotBn: "সকাল ১১:০০ – দুপুর ১:০০", status: "In Progress", qty: 1 },
    { id: "NF-DEMO-B2007", custIdx: 7, provId: "demo-provider-002", slug: "hand-shower-health-faucet-install", areaId: "kumarpara", dayOffset: -4, slotId: "slot-14-16", slotEn: "2:00 PM – 4:00 PM", slotBn: "দুপুর ২:০০ – বিকাল ৪:০০", status: "Completed", qty: 1, agreed: 450 },
    { id: "NF-DEMO-B2008", custIdx: 8, provId: "demo-provider-002", slug: "kitchen-sink-blockage-clearing", areaId: "akhalia", dayOffset: -11, slotId: "slot-09-11", slotEn: "9:00 AM – 11:00 AM", slotBn: "সকাল ৯:০০ – ১১:০০", status: "Completed", qty: 1, agreed: 650 },
    { id: "NF-DEMO-B2009", custIdx: 9, provId: "demo-provider-003", slug: "bathroom-cleaning", areaId: "pathantula", dayOffset: 1, slotId: "slot-09-11", slotEn: "9:00 AM – 11:00 AM", slotBn: "সকাল ৯:০০ – ১১:০০", status: "Confirmed", qty: 2 },
    { id: "NF-DEMO-B2010", custIdx: 10, provId: "demo-provider-003", slug: "sofa-shampoo-deep-cleaning", areaId: "jalalabad", dayOffset: -5, slotId: "slot-11-13", slotEn: "11:00 AM – 1:00 PM", slotBn: "সকাল ১১:০০ – দুপুর ১:০০", status: "Completed", qty: 1, agreed: 1400 },
    { id: "NF-DEMO-B2011", custIdx: 1, provId: "demo-provider-003", slug: "window-glass-balcony-cleaning", areaId: "ambarkhana", dayOffset: -12, slotId: "slot-14-16", slotEn: "2:00 PM – 4:00 PM", slotBn: "দুপুর ২:০০ – বিকাল ৪:০০", status: "Completed", qty: 1, agreed: 900 },
    { id: "NF-DEMO-B2012", custIdx: 2, provId: "demo-provider-004", slug: "refrigerator-diagnosis", areaId: "uposhohor", dayOffset: -2, slotId: "slot-14-16", slotEn: "2:00 PM – 4:00 PM", slotBn: "দুপুর ২:০০ – বিকাল ৪:০০", status: "Completed", qty: 1, agreed: 450 },
    { id: "NF-DEMO-B2013", custIdx: 3, provId: "demo-provider-004", slug: "microwave-oven-diagnosis", areaId: "subidbazar", dayOffset: 2, slotId: "slot-11-13", slotEn: "11:00 AM – 1:00 PM", slotBn: "সকাল ১১:০০ – দুপুর ১:০০", status: "Confirmed", qty: 1 },
    { id: "NF-DEMO-B2014", custIdx: 4, provId: "demo-provider-005", slug: "bed-table-chair-carpentry-repair", areaId: "mirabazar", dayOffset: -7, slotId: "slot-09-11", slotEn: "9:00 AM – 11:00 AM", slotBn: "সকাল ৯:০০ – ১১:০০", status: "Completed", qty: 1, agreed: 700 },
    { id: "NF-DEMO-B2015", custIdx: 5, provId: null, slug: "cockroach-gel-home-treatment", areaId: "shibganj", dayOffset: 2, slotId: "slot-16-18", slotEn: "4:00 PM – 6:00 PM", slotBn: "বিকাল ৪:০০ – সন্ধ্যা ৬:০০", status: "Requested", qty: 1 },
    { id: "NF-DEMO-B2016", custIdx: 6, provId: null, slug: "masonry-plaster-roof-wall-waterproofing", areaId: "tilagor", dayOffset: 4, slotId: "slot-09-11", slotEn: "9:00 AM – 11:00 AM", slotBn: "সকাল ৯:০০ – ১১:০০", status: "Quote Requested", qty: 1 },
    { id: "NF-DEMO-B2017", custIdx: 7, provId: null, slug: "curtain-rod-wall-drilling-setup", areaId: "kumarpara", dayOffset: -15, slotId: "slot-16-18", slotEn: "4:00 PM – 6:00 PM", slotBn: "বিকাল ৪:০০ – সন্ধ্যা ৬:০০", status: "Cancelled", qty: 1 },
  ];

  const bookings: DemoMarketplaceBooking[] = [];
  const earnings: DemoEarning[] = [];

  for (const def of seedDefs) {
    const cust = customers[def.custIdx];
    const prov = def.provId ? providers.find((p) => p.id === def.provId) ?? null : null;
    const svc = findSvc(def.slug);
    const area = getAreaNames(def.areaId);
    const qty = def.qty ?? 1;
    const isQuote = svc.pricingModel === "quote" || svc.pricingMode === "QUOTE_ONLY";
    const minBDT = isQuote ? null : svc.estimatedMinBDT * qty;
    const maxBDT = isQuote ? null : Math.max(svc.estimatedMinBDT, svc.estimatedMaxBDT) * qty;
    const createdAt = makeIso(Math.min(def.dayOffset - 1, -1), 9, now);
    const completedAt = def.status === "Completed" ? makeIso(def.dayOffset, 15, now) : undefined;
    const scheduledDate = addDays(today, def.dayOffset);

    const timeline: DemoTimelineEvent[] = [
      {
        id: `tl-${def.id}-1`,
        status: def.status === "Quote Requested" ? "Quote Requested" : "Requested",
        labelEn: def.status === "Quote Requested" ? "Quote requested" : "Booking requested",
        labelBn: def.status === "Quote Requested" ? "কোটেশন অনুরোধ করা হয়েছে" : "বুকিং অনুরোধ করা হয়েছে",
        detailEn: `Request logged for ${area.en}, Sylhet.`,
        detailBn: `${area.bn}, সিলেটের জন্য অনুরোধ সংরক্ষিত হয়েছে।`,
        at: createdAt,
      },
    ];
    if (prov && (def.status === "Confirmed" || def.status === "In Progress" || def.status === "Completed")) {
      timeline.push({
        id: `tl-${def.id}-2`,
        status: "Confirmed",
        labelEn: "Provider assigned & confirmed",
        labelBn: "সেবাদাতা নির্ধারিত ও নিশ্চিত",
        detailEn: `${prov.fullName} accepted the appointment.`,
        detailBn: `${prov.fullName} কাজটি গ্রহণ করেছেন।`,
        at: makeIso(def.dayOffset - 1, 12, now),
      });
    }
    if (def.status === "In Progress" || def.status === "Completed") {
      timeline.push({
        id: `tl-${def.id}-3`,
        status: "In Progress",
        labelEn: "Work started",
        labelBn: "কাজ শুরু হয়েছে",
        detailEn: "Technician began on-site service.",
        detailBn: "টেকনিশিয়ান কাজ শুরু করেছেন।",
        at: makeIso(def.dayOffset, 11, now),
      });
    }
    if (def.status === "Completed") {
      timeline.push({
        id: `tl-${def.id}-4`,
        status: "Completed",
        labelEn: "Job completed",
        labelBn: "কাজ সম্পন্ন হয়েছে",
        detailEn: "Service finished and demo labour earning recorded.",
        detailBn: "সেবা সম্পন্ন হয়েছে এবং ডেমো আয় সংরক্ষিত হয়েছে।",
        at: completedAt!,
      });
    }
    if (def.status === "Cancelled") {
      timeline.push({
        id: `tl-${def.id}-c`,
        status: "Cancelled",
        labelEn: "Booking cancelled",
        labelBn: "বুকিং বাতিল হয়েছে",
        detailEn: "Schedule cancelled before dispatch.",
        detailBn: "ভিজিটের আগে বুকিং বাতিল করা হয়েছে।",
        at: makeIso(def.dayOffset, 8, now),
      });
    }

    const record: DemoMarketplaceBooking = {
      id: def.id,
      customerId: cust.id,
      customerName: cust.fullName,
      customerPhone: cust.phone,
      providerId: prov?.id ?? null,
      providerName: prov?.fullName ?? null,
      declinedByProviderIds: [],
      serviceId: svc.id,
      serviceSlug: svc.slug,
      serviceTitleEn: svc.title,
      serviceTitleBn: svc.titleBn,
      categorySlug: svc.category,
      visitMode: "standard",
      quantity: qty,
      isQuoteOnly: isQuote,
      estimatedMinBDT: minBDT,
      estimatedMaxBDT: maxBDT,
      agreedPriceBDT: def.agreed ?? null,
      quoteOffer:
        def.quoteAmount && def.status === "Quote Requested"
          ? {
              amountBDT: def.quoteAmount,
              note: "Includes 2-person team and standard eco-safe cleaning supplies.",
              submittedByProviderId: "demo-provider-003",
              submittedByProviderName: "Salma Begum",
              submittedAt: makeIso(-1, 16, now),
              status: "submitted",
            }
          : undefined,
      status: def.status,
      areaId: def.areaId,
      areaNameEn: area.en,
      areaNameBn: area.bn,
      address: `House ${10 + def.custIdx}, Road ${3 + (def.custIdx % 5)} (Demo)`,
      landmark: "Near main neighborhood point",
      notes: def.notes,
      scheduledDate,
      slotId: def.slotId,
      slotLabelEn: def.slotEn,
      slotLabelBn: def.slotBn,
      estimatedDurationMinutes: svc.durationMinutes * qty,
      paymentLabelEn: "Pay after service — Demo only",
      paymentLabelBn: "সেবার পর পেমেন্ট — শুধুমাত্র ডেমো",
      createdAt,
      updatedAt: completedAt ?? createdAt,
      completedAt,
      timeline,
    };

    bookings.push(record);
    if (record.status === "Completed" && record.providerId) {
      earnings.push(makeEarningFromBooking(record, commissionPct, record.providerId));
    }
  }

  const reviews: DemoReview[] = [
    {
      id: "rev-001",
      bookingId: "NF-DEMO-A1003",
      customerId: DEMO_CUSTOMER_PRIMARY_ID,
      customerName: "Rahim Ahmed",
      providerId: DEMO_PROVIDER_PRIMARY_ID,
      serviceId: findSvc("ac-jet-wash-servicing").id,
      serviceTitleEn: "AC Jet Wash Servicing",
      serviceTitleBn: "এসি জেট ওয়াশ সার্ভিসিং",
      rating: 5,
      comment: "Clean jacket wash with zero wall splashes and noticeably cooler airflow.",
      createdAt: makeIso(-5, 16, now),
      updatedAt: makeIso(-5, 16, now),
      moderationStatus: "published",
    },
    {
      id: "rev-002",
      bookingId: "NF-DEMO-B2004",
      customerId: customers[4].id,
      customerName: customers[4].fullName,
      providerId: DEMO_PROVIDER_PRIMARY_ID,
      serviceId: findSvc("doorbell-chime-installation").id,
      serviceTitleEn: "Doorbell & Chime Installation",
      serviceTitleBn: "ডোরবেল ও কলিং বেল ইনস্টলেশন",
      rating: 4,
      comment: "Arrived on time and wired neatly around the doorway.",
      createdAt: makeIso(-2, 15, now),
      updatedAt: makeIso(-2, 15, now),
      moderationStatus: "published",
    },
    {
      id: "rev-003",
      bookingId: "NF-DEMO-B2005",
      customerId: customers[5].id,
      customerName: customers[5].fullName,
      providerId: DEMO_PROVIDER_PRIMARY_ID,
      serviceId: findSvc("ac-cooling-fault-diagnosis").id,
      serviceTitleEn: "AC Cooling Fault Diagnosis",
      serviceTitleBn: "এসি কুলিং সমস্যা নির্ণয়",
      rating: 5,
      comment: "Explained the capacitor fault clearly before quoting any parts.",
      createdAt: makeIso(-7, 17, now),
      updatedAt: makeIso(-7, 17, now),
      moderationStatus: "published",
    },
    {
      id: "rev-004",
      bookingId: "NF-DEMO-B2010",
      customerId: customers[10].id,
      customerName: customers[10].fullName,
      providerId: "demo-provider-003",
      serviceId: findSvc("sofa-shampoo-deep-cleaning").id,
      serviceTitleEn: "Sofa Shampoo & Foam Cleaning",
      serviceTitleBn: "সোফা শ্যাম্পু ও ফোম ডিপ ক্লিনিং",
      rating: 5,
      comment: "Living room sofa looked bright and dried evenly by evening.",
      createdAt: makeIso(-4, 18, now),
      updatedAt: makeIso(-4, 18, now),
      moderationStatus: "published",
    },
  ];

  const addresses: DemoAddress[] = [
    {
      id: "addr-home-001",
      customerId: DEMO_CUSTOMER_PRIMARY_ID,
      label: "Home",
      areaId: "zindabazar",
      streetAddress: "House 12, Road 4, Flat 3B (Demo)",
      landmark: "Opposite community mosque",
      isDefault: true,
    },
    {
      id: "addr-office-001",
      customerId: DEMO_CUSTOMER_PRIMARY_ID,
      label: "Office",
      areaId: "ambarkhana",
      streetAddress: "Suite 402, Trade Point (Demo)",
      landmark: "Near Ambarkhana point",
      isDefault: false,
    },
  ];

  const notifications: DemoNotification[] = [
    {
      id: "ntf-seed-c1",
      audienceRole: "customer",
      targetUserId: DEMO_CUSTOMER_PRIMARY_ID,
      titleEn: "Booking confirmed",
      titleBn: "বুকিং নিশ্চিত হয়েছে",
      bodyEn: "Karim Hossain accepted NF-DEMO-A1001 (AC Basic Servicing).",
      bodyBn: "করিম হোসেন NF-DEMO-A1001 (এসি বেসিক সার্ভিসিং) গ্রহণ করেছেন।",
      href: "/customer/bookings",
      createdAt: makeIso(-1, 12, now),
      read: false,
      category: "assignment",
    },
    {
      id: "ntf-seed-c2",
      audienceRole: "customer",
      targetUserId: DEMO_CUSTOMER_PRIMARY_ID,
      titleEn: "Demo quote received",
      titleBn: "ডেমো কোটেশন পাওয়া গেছে",
      bodyEn: "Salma Begum quoted ৳4,200 for Full Home Cleaning (NF-DEMO-A1006).",
      bodyBn: "সালমা বেগম ফুল হোম ক্লিনিংয়ের জন্য ৳৪,২০০ কোটেশন দিয়েছেন।",
      href: "/customer/bookings",
      createdAt: makeIso(-1, 16, now),
      read: false,
      category: "quote",
    },
    {
      id: "ntf-seed-p1",
      audienceRole: "provider",
      targetUserId: DEMO_PROVIDER_PRIMARY_ID,
      titleEn: "New matching job request",
      titleBn: "নতুন কাজের অনুরোধ",
      bodyEn: "AC Basic Servicing in Ambarkhana (NF-DEMO-B2001) matches your skills.",
      bodyBn: "আম্বরখানায় এসি বেসিক সার্ভিসিং (NF-DEMO-B2001) আপনার কাজের সাথে মিলেছে।",
      href: "/provider/requests",
      createdAt: makeIso(0, 9, now),
      read: false,
      category: "booking",
    },
    {
      id: "ntf-seed-p2",
      audienceRole: "provider",
      targetUserId: DEMO_PROVIDER_PRIMARY_ID,
      titleEn: "New 5-star demo review",
      titleBn: "নতুন ৫-স্টার ডেমো রিভিউ",
      bodyEn: "Rahim Ahmed rated AC Jet Wash Servicing 5/5.",
      bodyBn: "রহিম আহমেদ এসি জেট ওয়াশ সার্ভিসিংয়ে ৫/৫ রেটিং দিয়েছেন।",
      href: "/provider/reviews",
      createdAt: makeIso(-5, 16, now),
      read: true,
      category: "review",
    },
    {
      id: "ntf-seed-a1",
      audienceRole: "admin",
      titleEn: "3 pending provider applications",
      titleBn: "৩টি সেবাদাতার আবেদন পর্যালোচনায়",
      bodyEn: "Rafiqul Islam, Arifur Rahman, and Sohel Ahmed await demo review.",
      bodyBn: "রফিকুল ইসলাম, আরিফুর রহমান এবং সোহেল আহমেদের আবেদন পর্যালোচনার অপেক্ষায়।",
      href: "/admin/providers/applications",
      createdAt: makeIso(-1, 10, now),
      read: false,
      category: "application",
    },
    {
      id: "ntf-seed-a2",
      audienceRole: "admin",
      titleEn: "New booking requests logged",
      titleBn: "নতুন বুকিং অনুরোধ জমা হয়েছে",
      bodyEn: "4 unassigned bookings are open in the Sylhet demo queue.",
      bodyBn: "সিলেট ডেমো তালিকায় ৪টি বুকিং নির্ধারণের অপেক্ষায় রয়েছে।",
      href: "/admin/bookings",
      createdAt: makeIso(0, 9, now),
      read: false,
      category: "booking",
    },
  ];

  const activities: DemoActivity[] = [
    { id: "act-1", actorRole: "provider", actorName: "Karim Hossain", action: "job.accepted", targetId: "NF-DEMO-A1001", summary: "Accepted AC Basic Servicing in Zindabazar", at: makeIso(-1, 12, now) },
    { id: "act-2", actorRole: "provider", actorName: "Salma Begum", action: "quote.submitted", targetId: "NF-DEMO-A1006", summary: "Submitted ৳4,200 demo quote", at: makeIso(-1, 16, now) },
    { id: "act-3", actorRole: "customer", actorName: "Rahim Ahmed", action: "review.submitted", targetId: "NF-DEMO-A1003", summary: "Rated Karim Hossain 5/5 (demo)", at: makeIso(-5, 16, now) },
    { id: "act-4", actorRole: "admin", actorName: "NearFix Administrator", action: "seed.initialized", targetId: "demo-v3", summary: "Initialized synthetic Sylhet marketplace dataset", at: makeIso(-1, 8, now) },
  ];

  return {
    version: 3,
    commissionPct,
    customers,
    providers,
    bookings,
    earnings,
    reviews,
    notifications,
    addresses,
    favoriteServiceIds: ["svc-ac-basic-wash", "svc-clean-sofa-shampoo"],
    serviceOverrides: {},
    activities,
  };
}

/* -------------------------------------------------------------------------- */
/* State Machine & Pure Actions                                                */
/* -------------------------------------------------------------------------- */

const ALLOWED_TRANSITIONS: Record<DemoBookingStatus, DemoBookingStatus[]> = {
  Requested: ["Confirmed", "Cancelled"],
  "Quote Requested": ["Confirmed", "Cancelled"],
  Confirmed: ["In Progress", "Cancelled"],
  "In Progress": ["Completed", "Cancelled"],
  Completed: [],
  Cancelled: [],
};

export function canTransitionBookingStatus(
  from: DemoBookingStatus,
  to: DemoBookingStatus,
): boolean {
  return ALLOWED_TRANSITIONS[from]?.includes(to) ?? false;
}

export function hasProviderScheduleConflict(
  state: DemoMarketplaceState,
  providerId: string,
  scheduledDate: string,
  slotId: string,
  excludeBookingId?: string,
): boolean {
  return state.bookings.some(
    (b) =>
      b.id !== excludeBookingId &&
      b.providerId === providerId &&
      b.scheduledDate === scheduledDate &&
      b.slotId === slotId &&
      (b.status === "Confirmed" || b.status === "In Progress"),
  );
}

export function isBookingMatchingProvider(
  booking: DemoMarketplaceBooking,
  provider: DemoProvider,
): boolean {
  if (booking.declinedByProviderIds.includes(provider.id)) return false;
  if (booking.providerId && booking.providerId !== provider.id) return false;
  const catMatch = provider.serviceCategories.includes(booking.categorySlug);
  const areaMatch =
    provider.serviceAreaIds.includes(booking.areaId) ||
    booking.areaId === "other-sylhet";
  return catMatch && areaMatch;
}

export interface CreateMarketplaceBookingInput {
  customerId?: string;
  customerName: string;
  customerPhone: string;
  serviceId: string;
  serviceSlug: string;
  serviceTitleEn: string;
  serviceTitleBn: string;
  categorySlug: ServiceCategorySlug;
  variantSlug?: string | null;
  variantNameEn?: string | null;
  variantNameBn?: string | null;
  visitMode: "standard" | "inspection";
  quantity: number;
  isQuoteOnly: boolean;
  estimatedMinBDT: number | null;
  estimatedMaxBDT: number | null;
  estimatedDurationMinutes: number;
  areaId: string;
  areaNameEn: string;
  areaNameBn: string;
  customAreaLabel?: string;
  address: string;
  landmark?: string;
  notes?: string;
  scheduledDate: string;
  slotId: string;
  slotLabelEn: string;
  slotLabelBn: string;
}

export function applyCreateBooking(
  state: DemoMarketplaceState,
  input: CreateMarketplaceBookingInput,
): DemoActionResult {
  const nowIso = new Date().toISOString();
  const id = generateDemoBookingId(state.bookings.map((b) => b.id));
  const status: DemoBookingStatus = input.isQuoteOnly
    ? "Quote Requested"
    : "Requested";

  const booking: DemoMarketplaceBooking = {
    id,
    customerId: input.customerId ?? DEMO_CUSTOMER_PRIMARY_ID,
    customerName: input.customerName.trim(),
    customerPhone: input.customerPhone.trim(),
    providerId: null,
    providerName: null,
    declinedByProviderIds: [],
    serviceId: input.serviceId,
    serviceSlug: input.serviceSlug,
    serviceTitleEn: input.serviceTitleEn,
    serviceTitleBn: input.serviceTitleBn,
    categorySlug: input.categorySlug,
    variantSlug: input.variantSlug ?? null,
    variantNameEn: input.variantNameEn ?? null,
    variantNameBn: input.variantNameBn ?? null,
    visitMode: input.visitMode,
    quantity: Math.max(1, input.quantity),
    isQuoteOnly: input.isQuoteOnly,
    estimatedMinBDT: input.isQuoteOnly ? null : input.estimatedMinBDT,
    estimatedMaxBDT: input.isQuoteOnly ? null : input.estimatedMaxBDT,
    agreedPriceBDT: null,
    status,
    areaId: input.areaId,
    areaNameEn: input.areaNameEn,
    areaNameBn: input.areaNameBn,
    customAreaLabel: input.customAreaLabel,
    address: input.address.trim(),
    landmark: input.landmark?.trim() || undefined,
    notes: input.notes?.trim() || undefined,
    scheduledDate: input.scheduledDate,
    slotId: input.slotId,
    slotLabelEn: input.slotLabelEn,
    slotLabelBn: input.slotLabelBn,
    estimatedDurationMinutes: input.estimatedDurationMinutes,
    paymentLabelEn: "Pay after service — Demo only",
    paymentLabelBn: "সেবার পর পেমেন্ট — শুধুমাত্র ডেমো",
    createdAt: nowIso,
    updatedAt: nowIso,
    timeline: [
      {
        id: `tl-${id}-1`,
        status,
        labelEn: input.isQuoteOnly ? "Quote requested" : "Booking submitted",
        labelBn: input.isQuoteOnly ? "কোটেশন অনুরোধ জমা" : "বুকিং জমা হয়েছে",
        detailEn: `Submitted for ${input.areaNameEn}, Sylhet (${input.slotLabelEn}).`,
        detailBn: `${input.areaNameBn}, সিলেটের জন্য জমা (${input.slotLabelBn})।`,
        at: nowIso,
      },
    ],
  };

  let notifications = state.notifications;
  notifications = pushNotif(
    notifications,
    {
      audienceRole: "customer",
      targetUserId: booking.customerId,
      titleEn: input.isQuoteOnly ? "Quote request submitted" : "Booking submitted",
      titleBn: input.isQuoteOnly ? "কোটেশন অনুরোধ জমা হয়েছে" : "বুকিং জমা হয়েছে",
      bodyEn: `${booking.serviceTitleEn} (${booking.id}) is awaiting a matching provider.`,
      bodyBn: `${booking.serviceTitleBn} (${booking.id}) সেবাদাতার অপেক্ষায় রয়েছে।`,
      href: "/customer/bookings",
      category: input.isQuoteOnly ? "quote" : "booking",
    },
    nowIso,
  );

  // Notify matching approved providers
  const matchingProviders = state.providers.filter(
    (p) => p.approvalStatus === "approved" && isBookingMatchingProvider(booking, p),
  );
  for (const p of matchingProviders) {
    notifications = pushNotif(
      notifications,
      {
        audienceRole: "provider",
        targetUserId: p.id,
        titleEn: input.isQuoteOnly ? "New quote request" : "New matching job request",
        titleBn: input.isQuoteOnly ? "নতুন কোটেশন অনুরোধ" : "নতুন কাজের অনুরোধ",
        bodyEn: `${booking.serviceTitleEn} in ${booking.areaNameEn} (${booking.id}).`,
        bodyBn: `${booking.areaNameBn}-এ ${booking.serviceTitleBn} (${booking.id})।`,
        href: "/provider/requests",
        category: input.isQuoteOnly ? "quote" : "booking",
      },
      nowIso,
    );
  }

  notifications = pushNotif(
    notifications,
    {
      audienceRole: "admin",
      titleEn: input.isQuoteOnly ? "New quote request" : "New booking created",
      titleBn: input.isQuoteOnly ? "নতুন কোটেশন অনুরোধ" : "নতুন বুকিং তৈরি হয়েছে",
      bodyEn: `${booking.customerName} requested ${booking.serviceTitleEn} (${booking.id}).`,
      bodyBn: `${booking.customerName} ${booking.serviceTitleBn} অনুরোধ করেছেন (${booking.id})।`,
      href: "/admin/bookings",
      category: input.isQuoteOnly ? "quote" : "booking",
    },
    nowIso,
  );

  return {
    ok: true,
    createdId: id,
    state: {
      ...state,
      bookings: [booking, ...state.bookings],
      notifications,
      activities: pushActivity(
        state.activities,
        {
          actorRole: "customer",
          actorName: booking.customerName,
          action: input.isQuoteOnly ? "quote.requested" : "booking.created",
          targetId: booking.id,
          summary: `${booking.serviceTitleEn} in ${booking.areaNameEn}`,
        },
        nowIso,
      ),
    },
  };
}

export function applyProviderAcceptJob(
  state: DemoMarketplaceState,
  bookingId: string,
  providerId: string,
): DemoActionResult {
  const provider = state.providers.find((p) => p.id === providerId);
  if (!provider || provider.approvalStatus !== "approved") {
    return { ok: false, state, error: "Only approved providers can accept jobs." };
  }
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return { ok: false, state, error: "Booking not found." };
  if (booking.providerId && booking.providerId !== providerId) {
    return { ok: false, state, error: "This job is already assigned to another provider." };
  }
  if (booking.status === "Confirmed" && booking.providerId === providerId) {
    return { ok: false, state, error: "You have already accepted this job." };
  }
  if (!canTransitionBookingStatus(booking.status, "Confirmed")) {
    return { ok: false, state, error: `Cannot accept a booking in ${booking.status} state.` };
  }
  if (booking.isQuoteOnly && booking.quoteOffer?.status !== "accepted") {
    return {
      ok: false,
      state,
      error: "Quote-based jobs require an accepted customer quote before confirmation.",
    };
  }
  if (
    hasProviderScheduleConflict(
      state,
      providerId,
      booking.scheduledDate,
      booking.slotId,
      booking.id,
    )
  ) {
    return {
      ok: false,
      state,
      error: "Schedule conflict: you already have an active job in this time slot.",
    };
  }

  const nowIso = new Date().toISOString();
  const updated: DemoMarketplaceBooking = {
    ...booking,
    providerId: provider.id,
    providerName: provider.fullName,
    status: "Confirmed",
    updatedAt: nowIso,
    timeline: [
      ...booking.timeline,
      {
        id: `tl-${booking.id}-acc-${Date.now()}`,
        status: "Confirmed",
        labelEn: "Accepted by provider",
        labelBn: "সেবাদাতা কাজটি গ্রহণ করেছেন",
        detailEn: `${provider.fullName} confirmed the visit.`,
        detailBn: `${provider.fullName} ভিজিট নিশ্চিত করেছেন।`,
        at: nowIso,
      },
    ],
  };

  let notifications = pushNotif(
    state.notifications,
    {
      audienceRole: "customer",
      targetUserId: booking.customerId,
      titleEn: "Provider assigned & confirmed",
      titleBn: "সেবাদাতা নির্ধারিত ও নিশ্চিত",
      bodyEn: `${provider.fullName} accepted ${booking.serviceTitleEn} (${booking.id}).`,
      bodyBn: `${provider.fullName} ${booking.serviceTitleBn} (${booking.id}) গ্রহণ করেছেন।`,
      href: "/customer/bookings",
      category: "assignment",
    },
    nowIso,
  );
  notifications = pushNotif(
    notifications,
    {
      audienceRole: "admin",
      titleEn: "Job accepted",
      titleBn: "কাজ গৃহীত হয়েছে",
      bodyEn: `${provider.fullName} accepted ${booking.id}.`,
      bodyBn: `${provider.fullName} ${booking.id} গ্রহণ করেছেন।`,
      href: "/admin/bookings",
      category: "status",
    },
    nowIso,
  );

  return {
    ok: true,
    state: {
      ...state,
      bookings: state.bookings.map((b) => (b.id === bookingId ? updated : b)),
      notifications,
      activities: pushActivity(
        state.activities,
        {
          actorRole: "provider",
          actorName: provider.fullName,
          action: "job.accepted",
          targetId: booking.id,
          summary: `Accepted ${booking.serviceTitleEn}`,
        },
        nowIso,
      ),
    },
  };
}

export function applyProviderDeclineJob(
  state: DemoMarketplaceState,
  bookingId: string,
  providerId: string,
): DemoActionResult {
  const provider = state.providers.find((p) => p.id === providerId);
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!provider || !booking) return { ok: false, state, error: "Booking or provider not found." };
  if (booking.status === "Completed" || booking.status === "Cancelled") {
    return { ok: false, state, error: "Cannot decline a closed booking." };
  }
  if (booking.declinedByProviderIds.includes(providerId)) {
    return { ok: true, state };
  }

  const nowIso = new Date().toISOString();
  const isCurrentlyAssigned = booking.providerId === providerId;
  const updated: DemoMarketplaceBooking = {
    ...booking,
    providerId: isCurrentlyAssigned ? null : booking.providerId,
    providerName: isCurrentlyAssigned ? null : booking.providerName,
    status:
      isCurrentlyAssigned && booking.status === "Confirmed"
        ? booking.isQuoteOnly
          ? "Quote Requested"
          : "Requested"
        : booking.status,
    declinedByProviderIds: [...booking.declinedByProviderIds, providerId],
    updatedAt: nowIso,
  };

  return {
    ok: true,
    state: {
      ...state,
      bookings: state.bookings.map((b) => (b.id === bookingId ? updated : b)),
      notifications: pushNotif(
        state.notifications,
        {
          audienceRole: "admin",
          titleEn: "Provider declined job",
          titleBn: "সেবাদাতা কাজটি প্রত্যাখ্যান করেছেন",
          bodyEn: `${provider.fullName} declined ${booking.id}. Booking stays open for assignment.`,
          bodyBn: `${provider.fullName} ${booking.id} প্রত্যাখ্যান করেছেন। অন্য সেবাদাতা নির্ধারণ করা যাবে।`,
          href: "/admin/bookings",
          category: "status",
        },
        nowIso,
      ),
      activities: pushActivity(
        state.activities,
        {
          actorRole: "provider",
          actorName: provider.fullName,
          action: "job.declined",
          targetId: booking.id,
          summary: "Declined request; kept open for other providers",
        },
        nowIso,
      ),
    },
  };
}

export function applyProviderSubmitQuote(
  state: DemoMarketplaceState,
  bookingId: string,
  providerId: string,
  amountBDT: number,
  note: string,
): DemoActionResult {
  const provider = state.providers.find((p) => p.id === providerId);
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!provider || !booking) return { ok: false, state, error: "Booking or provider not found." };
  if (booking.status !== "Quote Requested") {
    return { ok: false, state, error: "Quotes can only be submitted for Quote Requested bookings." };
  }
  const cleanAmount = Math.round(amountBDT);
  if (!Number.isFinite(cleanAmount) || cleanAmount < 100) {
    return { ok: false, state, error: "Enter a valid demo quote amount (minimum ৳100)." };
  }

  const nowIso = new Date().toISOString();
  const updated: DemoMarketplaceBooking = {
    ...booking,
    quoteOffer: {
      amountBDT: cleanAmount,
      note: note.trim() || "Estimated labor scope — materials confirmed on site.",
      submittedByProviderId: provider.id,
      submittedByProviderName: provider.fullName,
      submittedAt: nowIso,
      status: "submitted",
    },
    updatedAt: nowIso,
    timeline: [
      ...booking.timeline,
      {
        id: `tl-${booking.id}-q-${Date.now()}`,
        status: "Quoted",
        labelEn: "Demo quote submitted",
        labelBn: "ডেমো কোটেশন পাঠানো হয়েছে",
        detailEn: `${provider.fullName} quoted ৳${cleanAmount}. Waiting for customer response.`,
        detailBn: `${provider.fullName} ৳${cleanAmount} কোটেশন দিয়েছেন। গ্রাহকের সম্মতির অপেক্ষায়।`,
        at: nowIso,
      },
    ],
  };

  return {
    ok: true,
    state: {
      ...state,
      bookings: state.bookings.map((b) => (b.id === bookingId ? updated : b)),
      notifications: pushNotif(
        state.notifications,
        {
          audienceRole: "customer",
          targetUserId: booking.customerId,
          titleEn: "Demo quote received",
          titleBn: "ডেমো কোটেশন পাওয়া গেছে",
          bodyEn: `${provider.fullName} quoted ৳${cleanAmount} for ${booking.serviceTitleEn} (${booking.id}).`,
          bodyBn: `${provider.fullName} ${booking.serviceTitleBn}-এর জন্য ৳${cleanAmount} কোটেশন দিয়েছেন।`,
          href: "/customer/bookings",
          category: "quote",
        },
        nowIso,
      ),
      activities: pushActivity(
        state.activities,
        {
          actorRole: "provider",
          actorName: provider.fullName,
          action: "quote.submitted",
          targetId: booking.id,
          summary: `Submitted ৳${cleanAmount} demo quote`,
        },
        nowIso,
      ),
    },
  };
}

export function applyCustomerRespondQuote(
  state: DemoMarketplaceState,
  bookingId: string,
  accept: boolean,
  customerName: string,
): DemoActionResult {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking || !booking.quoteOffer || booking.quoteOffer.status !== "submitted") {
    return { ok: false, state, error: "No active quote available to respond to." };
  }

  const nowIso = new Date().toISOString();
  const offer = booking.quoteOffer;
  if (accept) {
    const updated: DemoMarketplaceBooking = {
      ...booking,
      providerId: offer.submittedByProviderId,
      providerName: offer.submittedByProviderName,
      agreedPriceBDT: offer.amountBDT,
      status: "Confirmed",
      quoteOffer: { ...offer, status: "accepted" },
      updatedAt: nowIso,
      timeline: [
        ...booking.timeline,
        {
          id: `tl-${booking.id}-qa-${Date.now()}`,
          status: "Confirmed",
          labelEn: "Quote accepted & confirmed",
          labelBn: "কোটেশন গৃহীত ও নিশ্চিত",
          detailEn: `Agreed demo estimate: ৳${offer.amountBDT}.`,
          detailBn: `সম্মত ডেমো মূল্য: ৳${offer.amountBDT}।`,
          at: nowIso,
        },
      ],
    };

    return {
      ok: true,
      state: {
        ...state,
        bookings: state.bookings.map((b) => (b.id === bookingId ? updated : b)),
        notifications: pushNotif(
          state.notifications,
          {
            audienceRole: "provider",
            targetUserId: offer.submittedByProviderId,
            titleEn: "Customer accepted quote",
            titleBn: "গ্রাহক কোটেশন গ্রহণ করেছেন",
            bodyEn: `${customerName} accepted ৳${offer.amountBDT} for ${booking.id}.`,
            bodyBn: `${customerName} ${booking.id}-এর জন্য ৳${offer.amountBDT} গ্রহণ করেছেন।`,
            href: "/provider/assigned",
            category: "quote",
          },
          nowIso,
        ),
        activities: pushActivity(
          state.activities,
          {
            actorRole: "customer",
            actorName: customerName,
            action: "quote.accepted",
            targetId: booking.id,
            summary: `Accepted ৳${offer.amountBDT} quote`,
          },
          nowIso,
        ),
      },
    };
  }

  const updated: DemoMarketplaceBooking = {
    ...booking,
    status: "Cancelled",
    cancelReason: "Quote declined by customer",
    quoteOffer: { ...offer, status: "declined" },
    updatedAt: nowIso,
    timeline: [
      ...booking.timeline,
      {
        id: `tl-${booking.id}-qd-${Date.now()}`,
        status: "Cancelled",
        labelEn: "Quote declined",
        labelBn: "কোটেশন প্রত্যাখ্যাত",
        detailEn: "Customer declined the submitted demo quote.",
        detailBn: "গ্রাহক ডেমো কোটেশনটি গ্রহণ করেননি।",
        at: nowIso,
      },
    ],
  };

  return {
    ok: true,
    state: {
      ...state,
      bookings: state.bookings.map((b) => (b.id === bookingId ? updated : b)),
      activities: pushActivity(
        state.activities,
        {
          actorRole: "customer",
          actorName: customerName,
          action: "quote.declined",
          targetId: booking.id,
          summary: "Declined demo quote",
        },
        nowIso,
      ),
    },
  };
}

export function applyProviderStartJob(
  state: DemoMarketplaceState,
  bookingId: string,
  providerId: string,
): DemoActionResult {
  const provider = state.providers.find((p) => p.id === providerId);
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!provider || !booking) return { ok: false, state, error: "Booking or provider not found." };
  if (booking.providerId !== providerId) {
    return { ok: false, state, error: "Only the assigned provider can start this job." };
  }
  if (!canTransitionBookingStatus(booking.status, "In Progress")) {
    return { ok: false, state, error: `Cannot start a job in ${booking.status} state.` };
  }

  const nowIso = new Date().toISOString();
  const updated: DemoMarketplaceBooking = {
    ...booking,
    status: "In Progress",
    updatedAt: nowIso,
    timeline: [
      ...booking.timeline,
      {
        id: `tl-${booking.id}-st-${Date.now()}`,
        status: "In Progress",
        labelEn: "Job in progress",
        labelBn: "কাজ চলমান",
        detailEn: `${provider.fullName} started working on site.`,
        detailBn: `${provider.fullName} কাজ শুরু করেছেন।`,
        at: nowIso,
      },
    ],
  };

  return {
    ok: true,
    state: {
      ...state,
      bookings: state.bookings.map((b) => (b.id === bookingId ? updated : b)),
      notifications: pushNotif(
        state.notifications,
        {
          audienceRole: "customer",
          targetUserId: booking.customerId,
          titleEn: "Job started",
          titleBn: "কাজ শুরু হয়েছে",
          bodyEn: `${provider.fullName} has started ${booking.serviceTitleEn} (${booking.id}).`,
          bodyBn: `${provider.fullName} ${booking.serviceTitleBn} (${booking.id}) শুরু করেছেন।`,
          href: "/customer/bookings",
          category: "status",
        },
        nowIso,
      ),
      activities: pushActivity(
        state.activities,
        {
          actorRole: "provider",
          actorName: provider.fullName,
          action: "job.started",
          targetId: booking.id,
          summary: `Started ${booking.serviceTitleEn}`,
        },
        nowIso,
      ),
    },
  };
}

export function applyProviderCompleteJob(
  state: DemoMarketplaceState,
  bookingId: string,
  providerId: string,
): DemoActionResult {
  const provider = state.providers.find((p) => p.id === providerId);
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!provider || !booking) return { ok: false, state, error: "Booking or provider not found." };
  if (booking.providerId !== providerId) {
    return { ok: false, state, error: "Only the assigned provider can complete this job." };
  }
  if (booking.status === "Completed") {
    return { ok: false, state, error: "This job is already completed." };
  }
  if (!canTransitionBookingStatus(booking.status, "Completed")) {
    return { ok: false, state, error: `Cannot complete a job in ${booking.status} state.` };
  }

  const nowIso = new Date().toISOString();
  const updated: DemoMarketplaceBooking = {
    ...booking,
    status: "Completed",
    completedAt: nowIso,
    updatedAt: nowIso,
    timeline: [
      ...booking.timeline,
      {
        id: `tl-${booking.id}-done-${Date.now()}`,
        status: "Completed",
        labelEn: "Job completed",
        labelBn: "কাজ সম্পন্ন হয়েছে",
        detailEn: "Service finished. Customer can now leave a demo review.",
        detailBn: "কাজ সম্পন্ন হয়েছে। গ্রাহক এখন ডেমো রিভিউ দিতে পারবেন।",
        at: nowIso,
      },
    ],
  };

  // STRICT IDEMPOTENCY: record earning EXACTLY ONCE per bookingId
  const alreadyRecorded = state.earnings.some((e) => e.bookingId === bookingId);
  const earnings = alreadyRecorded
    ? state.earnings
    : [
        makeEarningFromBooking(updated, state.commissionPct, providerId),
        ...state.earnings,
      ];

  let notifications = pushNotif(
    state.notifications,
    {
      audienceRole: "customer",
      targetUserId: booking.customerId,
      titleEn: "Job completed — share a review",
      titleBn: "কাজ সম্পন্ন — রিভিউ দিন",
      bodyEn: `${provider.fullName} completed ${booking.serviceTitleEn} (${booking.id}).`,
      bodyBn: `${provider.fullName} ${booking.serviceTitleBn} (${booking.id}) সম্পন্ন করেছেন।`,
      href: "/customer/reviews",
      category: "status",
    },
    nowIso,
  );
  notifications = pushNotif(
    notifications,
    {
      audienceRole: "admin",
      titleEn: "Job completed",
      titleBn: "কাজ সম্পন্ন হয়েছে",
      bodyEn: `${provider.fullName} completed ${booking.id}. Demo earning recorded.`,
      bodyBn: `${provider.fullName} ${booking.id} সম্পন্ন করেছেন। ডেমো আয় যুক্ত হয়েছে।`,
      href: "/admin/bookings",
      category: "status",
    },
    nowIso,
  );

  return {
    ok: true,
    state: {
      ...state,
      bookings: state.bookings.map((b) => (b.id === bookingId ? updated : b)),
      earnings,
      notifications,
      activities: pushActivity(
        state.activities,
        {
          actorRole: "provider",
          actorName: provider.fullName,
          action: "job.completed",
          targetId: booking.id,
          summary: `Completed ${booking.serviceTitleEn} (earning recorded once)`,
        },
        nowIso,
      ),
    },
  };
}

export function applyCancelBooking(
  state: DemoMarketplaceState,
  bookingId: string,
  actorRole: DemoAudienceRole | "guest",
  actorName: string,
  reason?: string,
): DemoActionResult {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return { ok: false, state, error: "Booking not found." };
  if (booking.status === "Completed") {
    return { ok: false, state, error: "Completed bookings cannot be cancelled." };
  }
  if (booking.status === "Cancelled") {
    return { ok: false, state, error: "Booking is already cancelled." };
  }

  const nowIso = new Date().toISOString();
  const updated: DemoMarketplaceBooking = {
    ...booking,
    status: "Cancelled",
    cancelReason: reason?.trim() || "Cancelled in demo workspace",
    updatedAt: nowIso,
    timeline: [
      ...booking.timeline,
      {
        id: `tl-${booking.id}-can-${Date.now()}`,
        status: "Cancelled",
        labelEn: "Booking cancelled",
        labelBn: "বুকিং বাতিল করা হয়েছে",
        detailEn: `Cancelled by ${actorName}.`,
        detailBn: `${actorName} কর্তৃক বাতিল।`,
        at: nowIso,
      },
    ],
  };

  let notifications = state.notifications;
  if (booking.providerId && actorRole !== "provider") {
    notifications = pushNotif(
      notifications,
      {
        audienceRole: "provider",
        targetUserId: booking.providerId,
        titleEn: "Booking cancelled",
        titleBn: "বুকিং বাতিল হয়েছে",
        bodyEn: `${booking.id} (${booking.serviceTitleEn}) was cancelled.`,
        bodyBn: `${booking.id} (${booking.serviceTitleBn}) বাতিল হয়েছে।`,
        href: "/provider/assigned",
        category: "status",
      },
      nowIso,
    );
  }
  if (actorRole !== "admin") {
    notifications = pushNotif(
      notifications,
      {
        audienceRole: "admin",
        titleEn: "Booking cancelled",
        titleBn: "বুকিং বাতিল হয়েছে",
        bodyEn: `${actorName} cancelled ${booking.id}.`,
        bodyBn: `${actorName} ${booking.id} বাতিল করেছেন।`,
        href: "/admin/bookings",
        category: "status",
      },
      nowIso,
    );
  }

  return {
    ok: true,
    state: {
      ...state,
      bookings: state.bookings.map((b) => (b.id === bookingId ? updated : b)),
      notifications,
      activities: pushActivity(
        state.activities,
        {
          actorRole,
          actorName,
          action: "booking.cancelled",
          targetId: booking.id,
          summary: reason?.trim() || "Cancelled booking",
        },
        nowIso,
      ),
    },
  };
}

export function applyRescheduleBooking(
  state: DemoMarketplaceState,
  bookingId: string,
  newDate: string,
  newSlot: Pick<DhakaTimeSlotOption, "id" | "labelEn" | "labelBn">,
  actorName: string,
): DemoActionResult {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return { ok: false, state, error: "Booking not found." };
  if (booking.status === "Completed" || booking.status === "Cancelled") {
    return { ok: false, state, error: "Cannot reschedule a closed booking." };
  }

  const nowIso = new Date().toISOString();
  const updated: DemoMarketplaceBooking = {
    ...booking,
    scheduledDate: newDate,
    slotId: newSlot.id,
    slotLabelEn: newSlot.labelEn,
    slotLabelBn: newSlot.labelBn,
    updatedAt: nowIso,
    timeline: [
      ...booking.timeline,
      {
        id: `tl-${booking.id}-rs-${Date.now()}`,
        status: "Rescheduled",
        labelEn: "Schedule updated",
        labelBn: "সময়সূচি পরিবর্তন হয়েছে",
        detailEn: `Moved to ${newDate}, ${newSlot.labelEn}.`,
        detailBn: `${newDate}, ${newSlot.labelBn}-এ পরিবর্তন করা হয়েছে।`,
        at: nowIso,
      },
    ],
  };

  let notifications = state.notifications;
  if (booking.providerId) {
    notifications = pushNotif(
      notifications,
      {
        audienceRole: "provider",
        targetUserId: booking.providerId,
        titleEn: "Schedule changed",
        titleBn: "সময়সূচি পরিবর্তিত",
        bodyEn: `${booking.id} moved to ${newDate} (${newSlot.labelEn}).`,
        bodyBn: `${booking.id} ${newDate} (${newSlot.labelBn})-এ পরিবর্তিত।`,
        href: "/provider/schedule",
        category: "status",
      },
      nowIso,
    );
  }

  return {
    ok: true,
    state: {
      ...state,
      bookings: state.bookings.map((b) => (b.id === bookingId ? updated : b)),
      notifications,
      activities: pushActivity(
        state.activities,
        {
          actorRole: "customer",
          actorName,
          action: "booking.rescheduled",
          targetId: booking.id,
          summary: `Rescheduled to ${newDate} (${newSlot.labelEn})`,
        },
        nowIso,
      ),
    },
  };
}

export function applyUpsertReview(
  state: DemoMarketplaceState,
  input: {
    bookingId: string;
    customerId: string;
    customerName: string;
    rating: 1 | 2 | 3 | 4 | 5;
    comment: string;
  },
): DemoActionResult {
  const booking = state.bookings.find((b) => b.id === input.bookingId);
  if (!booking || booking.status !== "Completed" || !booking.providerId) {
    return { ok: false, state, error: "Reviews can only be added for completed bookings." };
  }

  const nowIso = new Date().toISOString();
  const existing = state.reviews.find((r) => r.bookingId === input.bookingId);
  let reviews: DemoReview[];
  if (existing) {
    reviews = state.reviews.map((r) =>
      r.bookingId === input.bookingId
        ? { ...r, rating: input.rating, comment: input.comment.trim(), updatedAt: nowIso }
        : r,
    );
  } else {
    reviews = [
      {
        id: `rev-${Date.now()}`,
        bookingId: booking.id,
        customerId: input.customerId,
        customerName: input.customerName,
        providerId: booking.providerId,
        serviceId: booking.serviceId,
        serviceTitleEn: booking.serviceTitleEn,
        serviceTitleBn: booking.serviceTitleBn,
        rating: input.rating,
        comment: input.comment.trim(),
        createdAt: nowIso,
        updatedAt: nowIso,
        moderationStatus: "published",
      },
      ...state.reviews,
    ];
  }

  return {
    ok: true,
    state: {
      ...state,
      reviews,
      notifications: pushNotif(
        state.notifications,
        {
          audienceRole: "provider",
          targetUserId: booking.providerId,
          titleEn: existing ? "Customer updated review" : "New customer review",
          titleBn: existing ? "গ্রাহক রিভিউ আপডেট করেছেন" : "নতুন গ্রাহক রিভিউ",
          bodyEn: `${input.customerName} rated ${booking.serviceTitleEn} ${input.rating}/5 (demo).`,
          bodyBn: `${input.customerName} ${booking.serviceTitleBn}-এ ${input.rating}/5 রেটিং দিয়েছেন।`,
          href: "/provider/reviews",
          category: "review",
        },
        nowIso,
      ),
      activities: pushActivity(
        state.activities,
        {
          actorRole: "customer",
          actorName: input.customerName,
          action: existing ? "review.updated" : "review.submitted",
          targetId: booking.id,
          summary: `Rated ${input.rating}/5 on ${booking.id}`,
        },
        nowIso,
      ),
    },
  };
}

export function applyAdminAssignProvider(
  state: DemoMarketplaceState,
  bookingId: string,
  providerId: string,
  adminName = "NearFix Administrator",
): DemoActionResult {
  const provider = state.providers.find((p) => p.id === providerId);
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!provider || !booking) return { ok: false, state, error: "Provider or booking not found." };
  if (provider.approvalStatus !== "approved") {
    return { ok: false, state, error: "Only approved providers can be assigned." };
  }
  if (booking.status === "Completed" || booking.status === "Cancelled") {
    return { ok: false, state, error: "Cannot reassign a closed booking." };
  }
  if (
    hasProviderScheduleConflict(
      state,
      providerId,
      booking.scheduledDate,
      booking.slotId,
      booking.id,
    )
  ) {
    return { ok: false, state, error: "Selected provider has a conflicting booking in this slot." };
  }

  const nowIso = new Date().toISOString();
  const nextStatus: DemoBookingStatus =
    booking.status === "Requested" ? "Confirmed" : booking.status;

  const updated: DemoMarketplaceBooking = {
    ...booking,
    providerId: provider.id,
    providerName: provider.fullName,
    status: nextStatus,
    updatedAt: nowIso,
    timeline: [
      ...booking.timeline,
      {
        id: `tl-${booking.id}-ad-${Date.now()}`,
        status: "Assigned",
        labelEn: "Assigned by admin",
        labelBn: "অ্যাডমিন কর্তৃক নির্ধারিত",
        detailEn: `${provider.fullName} assigned to this appointment.`,
        detailBn: `${provider.fullName}-কে এই কাজে নির্ধারণ করা হয়েছে।`,
        at: nowIso,
      },
    ],
  };

  let notifications = pushNotif(
    state.notifications,
    {
      audienceRole: "provider",
      targetUserId: provider.id,
      titleEn: "Booking assigned to you",
      titleBn: "নতুন কাজ নির্ধারিত হয়েছে",
      bodyEn: `Admin assigned ${booking.id} (${booking.serviceTitleEn}).`,
      bodyBn: `অ্যাডমিন ${booking.id} (${booking.serviceTitleBn}) নির্ধারণ করেছেন।`,
      href: "/provider/assigned",
      category: "assignment",
    },
    nowIso,
  );
  notifications = pushNotif(
    notifications,
    {
      audienceRole: "customer",
      targetUserId: booking.customerId,
      titleEn: "Provider assigned",
      titleBn: "সেবাদাতা নির্ধারিত হয়েছে",
      bodyEn: `${provider.fullName} has been assigned to ${booking.id}.`,
      bodyBn: `${booking.id}-এ ${provider.fullName}-কে নির্ধারণ করা হয়েছে।`,
      href: "/customer/bookings",
      category: "assignment",
    },
    nowIso,
  );

  return {
    ok: true,
    state: {
      ...state,
      bookings: state.bookings.map((b) => (b.id === bookingId ? updated : b)),
      notifications,
      activities: pushActivity(
        state.activities,
        {
          actorRole: "admin",
          actorName: adminName,
          action: "booking.assigned",
          targetId: booking.id,
          summary: `Assigned ${provider.fullName} to ${booking.id}`,
        },
        nowIso,
      ),
    },
  };
}

export function applyAdminReviewProvider(
  state: DemoMarketplaceState,
  providerId: string,
  decision: "approved" | "rejected",
  reason?: string,
  adminName = "NearFix Administrator",
): DemoActionResult {
  const provider = state.providers.find((p) => p.id === providerId);
  if (!provider) return { ok: false, state, error: "Provider not found." };

  const nowIso = new Date().toISOString();
  const nextProviders = state.providers.map((p) =>
    p.id === providerId
      ? {
          ...p,
          approvalStatus: decision,
          rejectionReason: decision === "rejected" ? reason?.trim() || "Incomplete profile" : null,
        }
      : p,
  );

  return {
    ok: true,
    state: {
      ...state,
      providers: nextProviders,
      notifications: pushNotif(
        state.notifications,
        {
          audienceRole: "provider",
          targetUserId: providerId,
          titleEn:
            decision === "approved"
              ? "Application approved"
              : "Application rejected",
          titleBn:
            decision === "approved"
              ? "আবেদন অনুমোদিত হয়েছে"
              : "আবেদন প্রত্যাখ্যাত হয়েছে",
          bodyEn:
            decision === "approved"
              ? "Your demo provider profile is now active."
              : reason?.trim() || "Please review the feedback and resubmit.",
          bodyBn:
            decision === "approved"
              ? "আপনার ডেমো সেবাদাতা প্রোফাইল এখন সক্রিয়।"
              : reason?.trim() || "মতামত দেখে পুনরায় আবেদন করুন।",
          href: decision === "approved" ? "/provider/dashboard" : "/provider/application-status",
          category: "application",
        },
        nowIso,
      ),
      activities: pushActivity(
        state.activities,
        {
          actorRole: "admin",
          actorName: adminName,
          action: decision === "approved" ? "provider.approved" : "provider.rejected",
          targetId: providerId,
          summary: `${decision === "approved" ? "Approved" : "Rejected"} ${provider.fullName}`,
        },
        nowIso,
      ),
    },
  };
}

export function applyAdminToggleCustomerStatus(
  state: DemoMarketplaceState,
  customerId: string,
  adminName = "NearFix Administrator",
): DemoActionResult {
  const customer = state.customers.find((c) => c.id === customerId);
  if (!customer) return { ok: false, state, error: "Customer not found." };
  const nextStatus = customer.status === "active" ? "suspended" : "active";
  const nowIso = new Date().toISOString();
  return {
    ok: true,
    state: {
      ...state,
      customers: state.customers.map((c) =>
        c.id === customerId ? { ...c, status: nextStatus } : c,
      ),
      activities: pushActivity(
        state.activities,
        {
          actorRole: "admin",
          actorName: adminName,
          action: `customer.${nextStatus}`,
          targetId: customerId,
          summary: `Marked ${customer.fullName} as ${nextStatus}`,
        },
        nowIso,
      ),
    },
  };
}

export function applyAdminUpsertServiceOverride(
  state: DemoMarketplaceState,
  override: Omit<DemoServiceOverride, "updatedAt" | "updatedBy">,
  adminName = "NearFix Administrator",
): DemoActionResult {
  const nowIso = new Date().toISOString();
  const next: DemoServiceOverride = {
    ...override,
    updatedAt: nowIso,
    updatedBy: adminName,
  };
  return {
    ok: true,
    state: {
      ...state,
      serviceOverrides: {
        ...state.serviceOverrides,
        [override.serviceId]: next,
      },
      activities: pushActivity(
        state.activities,
        {
          actorRole: "admin",
          actorName: adminName,
          action: "service.override_saved",
          targetId: override.serviceId,
          summary: `Updated demo catalog override (${override.enabled ? "enabled" : "disabled"})`,
        },
        nowIso,
      ),
    },
  };
}

/* -------------------------------------------------------------------------- */
/* Phase 2 Compatibility & Local Storage Persistence                           */
/* -------------------------------------------------------------------------- */

function convertLegacyBookingToMarketplace(
  b: DemoBookingRecord,
): DemoMarketplaceBooking {
  const matchedSvc = MOCK_SAMPLE_SERVICES.find(
    (s) => s.id === b.serviceId || s.slug === b.serviceSlug,
  );
  return {
    id: b.id,
    customerId: DEMO_CUSTOMER_PRIMARY_ID,
    customerName: b.contactName || "Demo Customer",
    customerPhone: b.contactPhone || "01700000101",
    providerId: null,
    providerName: null,
    declinedByProviderIds: [],
    serviceId: b.serviceId,
    serviceSlug: b.serviceSlug,
    serviceTitleEn: b.serviceTitleEn,
    serviceTitleBn: b.serviceTitleBn,
    categorySlug: (b.categorySlug as ServiceCategorySlug) || matchedSvc?.category || "ac-repair",
    variantSlug: b.variantSlug ?? null,
    variantNameEn: b.variantNameEn ?? null,
    variantNameBn: b.variantNameBn ?? null,
    visitMode: b.visitMode ?? "standard",
    quantity: Math.max(1, b.quantity || 1),
    isQuoteOnly: b.isQuoteOnly,
    estimatedMinBDT: b.estimatedMinBDT,
    estimatedMaxBDT: b.estimatedMaxBDT,
    agreedPriceBDT: null,
    status: b.status,
    areaId: b.areaId,
    areaNameEn: b.areaNameEn,
    areaNameBn: b.areaNameBn,
    customAreaLabel: b.customAreaLabel,
    address: b.address,
    landmark: b.landmark,
    notes: b.notes,
    scheduledDate: b.scheduledDate,
    slotId: b.slotId,
    slotLabelEn: b.slotLabelEn,
    slotLabelBn: b.slotLabelBn,
    estimatedDurationMinutes: b.estimatedDurationMinutes,
    paymentLabelEn: b.paymentLabelEn,
    paymentLabelBn: b.paymentLabelBn,
    createdAt: b.createdAt,
    updatedAt: b.updatedAt,
    cancelReason: b.cancelReason,
    timeline: [
      {
        id: `tl-mig-${b.id}`,
        status: b.status,
        labelEn: "Migrated from local demo booking",
        labelBn: "লোকাল ডেমো বুকিং থেকে সংযুক্ত",
        detailEn: `Preserved existing request ${b.id}.`,
        detailBn: `পূর্বের অনুরোধ ${b.id} সংরক্ষিত রয়েছে।`,
        at: b.createdAt,
      },
    ],
  };
}

export function migratePhase2BookingsIntoState(
  state: DemoMarketplaceState,
  legacyBookings: readonly DemoBookingRecord[],
): DemoMarketplaceState {
  if (!legacyBookings.length) return state;
  const existingIds = new Set(state.bookings.map((b) => b.id));
  const imported = legacyBookings
    .filter((b) => b && b.id && !existingIds.has(b.id))
    .map(convertLegacyBookingToMarketplace);
  if (imported.length === 0) return state;
  return {
    ...state,
    bookings: [...imported, ...state.bookings],
  };
}

export function loadDemoMarketplaceState(): DemoMarketplaceState {
  if (typeof window === "undefined") {
    return buildInitialDemoMarketplaceState();
  }

  let state: DemoMarketplaceState | null = null;
  try {
    const raw = window.localStorage.getItem(DEMO_MARKETPLACE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DemoMarketplaceState>;
      if (
        parsed &&
        parsed.version === 3 &&
        Array.isArray(parsed.bookings) &&
        Array.isArray(parsed.customers) &&
        Array.isArray(parsed.providers)
      ) {
        state = {
          ...buildInitialDemoMarketplaceState(),
          ...parsed,
          version: 3,
          serviceOverrides: parsed.serviceOverrides ?? {},
          favoriteServiceIds: Array.isArray(parsed.favoriteServiceIds)
            ? parsed.favoriteServiceIds
            : [],
          activities: Array.isArray(parsed.activities) ? parsed.activities : [],
          earnings: Array.isArray(parsed.earnings) ? parsed.earnings : [],
          reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
          notifications: Array.isArray(parsed.notifications)
            ? parsed.notifications
            : [],
          addresses: Array.isArray(parsed.addresses) ? parsed.addresses : [],
        };
      }
    }
  } catch {
    state = null;
  }

  if (!state) {
    state = buildInitialDemoMarketplaceState();
  }

  // Safe compatibility migration from Phase 2 booking storage
  try {
    const legacyRaw = window.localStorage.getItem(DEMO_BOOKINGS_STORAGE_KEY);
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw);
      if (Array.isArray(legacyParsed)) {
        state = migratePhase2BookingsIntoState(state, legacyParsed);
      }
    }
  } catch {
    // Ignore corrupted legacy payload
  }

  saveDemoMarketplaceState(state);
  return state;
}

export function saveDemoMarketplaceState(state: DemoMarketplaceState): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(
      DEMO_MARKETPLACE_STORAGE_KEY,
      JSON.stringify(state),
    );
    return true;
  } catch {
    // QuotaExceededError or private browsing restriction
    return false;
  }
}

export function resetNearfixDemoStorage(): DemoMarketplaceState {
  const fresh = buildInitialDemoMarketplaceState();
  if (typeof window !== "undefined") {
    try {
      // STRICTLY remove ONLY NearFix demo keys — NEVER call localStorage.clear()
      window.localStorage.removeItem(DEMO_MARKETPLACE_STORAGE_KEY);
      window.localStorage.removeItem(DEMO_BOOKINGS_STORAGE_KEY);
      window.sessionStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
      window.localStorage.setItem(
        DEMO_MARKETPLACE_STORAGE_KEY,
        JSON.stringify(fresh),
      );
    } catch {
      // ignore
    }
  }
  return fresh;
}

/**
 * Applies admin local demo ServiceOverrides over the authoritative Phase 2 catalog
 * without mutating original catalog source files or historical booking records.
 */
export function getEffectiveCatalogServices(
  baseServices: readonly ServiceItem[],
  overrides: Record<string, DemoServiceOverride>,
): ServiceItem[] {
  const out: ServiceItem[] = [];
  for (const svc of baseServices) {
    const ov = overrides[svc.id];
    if (!ov) {
      out.push(svc);
      continue;
    }
    if (!ov.enabled) continue;
    out.push({
      ...svc,
      title: ov.titleEn ?? svc.title,
      titleBn: ov.titleBn ?? svc.titleBn,
      summary: ov.summaryEn ?? svc.summary,
      summaryBn: ov.summaryBn ?? svc.summaryBn,
      estimatedMinBDT:
        typeof ov.estimatedMinBDT === "number"
          ? ov.estimatedMinBDT
          : svc.estimatedMinBDT,
      estimatedMaxBDT:
        typeof ov.estimatedMaxBDT === "number"
          ? Math.max(ov.estimatedMinBDT ?? svc.estimatedMinBDT, ov.estimatedMaxBDT)
          : svc.estimatedMaxBDT,
      durationMinutes:
        typeof ov.durationMinutes === "number"
          ? ov.durationMinutes
          : svc.durationMinutes,
      featured:
        typeof ov.featured === "boolean" ? ov.featured : svc.featured,
      priceSource: `${svc.priceSource ?? "Catalog estimate"} · Admin demo override`,
    });
  }
  return out;
}
