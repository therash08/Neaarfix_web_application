import type {
  BookingDateOption,
  PaymentPreferenceOption,
  ServicePackageOption,
  SimulatedTimeSlot,
} from "@/types/booking";
import type { ServiceItem, ServicePricingModel } from "@/types/domain";
import {
  formatServicePrice,
  STANDARD_INSPECTION_FEE_BDT,
} from "./service-pricing";

export const BOOKING_STEPS = [
  { number: 1, shortLabel: "Service", title: "Service & scope" },
  { number: 2, shortLabel: "Details", title: "Problem & photos" },
  { number: 3, shortLabel: "Address", title: "Contact & Sylhet address" },
  { number: 4, shortLabel: "Schedule", title: "Date & time slot" },
  { number: 5, shortLabel: "Summary", title: "Review & estimate" },
  { number: 6, shortLabel: "Payment", title: "Payment preference" },
  { number: 7, shortLabel: "Confirmed", title: "Request confirmation" },
] as const;

export const SERVICE_PACKAGES: ServicePackageOption[] = [
  {
    id: "standard",
    name: "Standard service visit",
    tagline: "Standard scope",
    description:
      "Full labor scope listed for this service, including on-site check and clean wrap-up. Inspection is included—not charged separately.",
    priceMultiplier: 1,
    durationDeltaMinutes: 0,
  },
  {
    id: "comprehensive",
    name: "Extended / multi-point care",
    tagline: "Thorough checkup",
    description:
      "Adds extended preventive inspection of adjacent fixtures, switches, or secondary connections during the same Sylhet visit.",
    priceMultiplier: 1.3,
    durationDeltaMinutes: 25,
  },
  {
    id: "inspection",
    name: "Technician inspection & quote only",
    tagline: `৳${STANDARD_INSPECTION_FEE_BDT} inspection`,
    description:
      "Technician diagnoses the issue on site and shares a clear written labor and parts quote before any repair. Never billed twice if included in an approved repair.",
    priceMultiplier: 1,
    fixedMinBDT: STANDARD_INSPECTION_FEE_BDT,
    fixedMaxBDT: STANDARD_INSPECTION_FEE_BDT,
    durationDeltaMinutes: -15,
  },
];

export const PAYMENT_PREFERENCES: PaymentPreferenceOption[] = [
  {
    id: "cash-after",
    title: "Pay after service (Cash)",
    subtitle: "Settle in BDT once the technician finishes the agreed work.",
    note: "No advance payment is collected online.",
    prototypeBadge: "Recommended",
  },
  {
    id: "mfs-after",
    title: "bKash / Nagad after completion",
    subtitle:
      "Pay via mobile financial service after reviewing the completed visit.",
    note: "Merchant details are shared upon visit completion in production.",
    prototypeBadge: "MFS Preference",
  },
  {
    id: "card-preview",
    title: "Debit / Credit Card (Online preview)",
    subtitle:
      "Preview preference for future online card checkout via SSLCommerz.",
    note: "Simulated prototype option — no card details are collected here.",
    prototypeBadge: "Prototype Only",
  },
];

export const PROBLEM_QUICK_NOTES = [
  "Unit runs but performance is noticeably weak",
  "Intermittent fault — happens once or twice a day",
  "Water leaking or dripping during normal use",
  "Unusual noise or vibration when switched on",
  "Routine seasonal servicing before heavy summer use",
];

export const CANCELLATION_POLICY_POINTS = [
  "Free rescheduling or cancellation at any time before technician dispatch.",
  "Let our Sylhet support contact know at least 2 hours before your arrival window if plans change.",
  "Any additional work, materials, or replacement parts require your explicit on-site approval before starting.",
  `The standard ৳${STANDARD_INSPECTION_FEE_BDT} inspection fee is never charged twice when inspection is already included in an approved service charge.`,
];

export interface BookingEstimateResult {
  minBDT: number;
  maxBDT: number;
  durationMinutes: number;
  isQuoteBased: boolean;
  pricingModel: ServicePricingModel;
  displayPrice: string;
  inspectionFeeStatus: string;
}

export function calculateEstimatedRange(
  service: ServiceItem,
  pkg: ServicePackageOption,
  quantity: number,
  locale: "en" | "bn" = "en",
): BookingEstimateResult {
  const safeQty = Math.max(1, Math.min(4, quantity));

  // Inspection-only package: use service's own specialist diagnosis rate if it's already an inspection service,
  // otherwise use the standard ৳300 inspection fee — never billing inspection twice.
  if (pkg.id === "inspection") {
    const minBDT =
      service.pricingModel === "inspection" && service.estimatedMinBDT > 0
        ? service.estimatedMinBDT
        : STANDARD_INSPECTION_FEE_BDT;
    const maxBDT =
      service.pricingModel === "inspection" && service.estimatedMaxBDT > 0
        ? service.estimatedMaxBDT
        : STANDARD_INSPECTION_FEE_BDT;

    return {
      minBDT,
      maxBDT,
      durationMinutes: Math.max(30, Math.min(45, service.durationMinutes)),
      isQuoteBased: false,
      pricingModel: "inspection",
      displayPrice: formatServicePrice(minBDT, maxBDT, "inspection", locale),
      inspectionFeeStatus:
        locale === "bn"
          ? "পরিদর্শন ফি (অনুমোদিত মেরামতে দ্বিগুণ চার্জ নয়)"
          : "Inspection visit fee (not billed twice if folded into repair)",
    };
  }

  // Quote-based services (e.g., Full Home Cleaning, Single Room Repainting)
  if (service.pricingModel === "quote" || service.estimatedMinBDT <= 0) {
    return {
      minBDT: 0,
      maxBDT: 0,
      durationMinutes: Math.max(
        60,
        service.durationMinutes + pkg.durationDeltaMinutes,
      ),
      isQuoteBased: true,
      pricingModel: "quote",
      displayPrice: formatServicePrice(0, 0, "quote", locale),
      inspectionFeeStatus:
        locale === "bn"
          ? "কোটেশন নিশ্চিতকরণের পর নির্ধারিত"
          : "Confirmed in custom written quote",
    };
  }

  // Exact single-unit standard pricing (preserves exact starter prices such as ৳800, ৳1,200, ৳250–৳350)
  if (pkg.id === "standard" && safeQty === 1) {
    return {
      minBDT: service.estimatedMinBDT,
      maxBDT: service.estimatedMaxBDT,
      durationMinutes: service.durationMinutes,
      isQuoteBased: false,
      pricingModel: service.pricingModel,
      displayPrice: formatServicePrice(
        service.estimatedMinBDT,
        service.estimatedMaxBDT,
        service.pricingModel,
        locale,
      ),
      inspectionFeeStatus:
        locale === "bn"
          ? "অন্তর্ভুক্ত — আলাদা ৳৩০০ পরিদর্শন ফি নেই"
          : `Included — no separate ৳${STANDARD_INSPECTION_FEE_BDT} inspection fee`,
    };
  }

  const unitMin =
    Math.round((service.estimatedMinBDT * pkg.priceMultiplier) / 50) * 50;
  const unitMax =
    Math.round((service.estimatedMaxBDT * pkg.priceMultiplier) / 50) * 50;
  const multiFactor = safeQty === 1 ? 1 : 1 + (safeQty - 1) * 0.85;

  const minBDT = Math.round((unitMin * multiFactor) / 50) * 50;
  const maxBDT = Math.round((unitMax * multiFactor) / 50) * 50;
  const effectiveModel: ServicePricingModel =
    minBDT === maxBDT ? "fixed" : service.pricingModel;

  return {
    minBDT,
    maxBDT,
    durationMinutes: Math.max(
      30,
      service.durationMinutes + pkg.durationDeltaMinutes + (safeQty - 1) * 30,
    ),
    isQuoteBased: false,
    pricingModel: effectiveModel,
    displayPrice: formatServicePrice(minBDT, maxBDT, effectiveModel, locale),
    inspectionFeeStatus:
      locale === "bn"
        ? "অন্তর্ভুক্ত — আলাদা ৳৩০০ পরিদর্শন ফি নেই"
        : `Included — no separate ৳${STANDARD_INSPECTION_FEE_BDT} inspection fee`,
  };
}

/**
 * Generates deterministic upcoming dates starting tomorrow
 * so SSR and client hydration remain consistent.
 */
export function generateUpcomingDates(count = 10): BookingDateOption[] {
  const base = new Date();
  base.setHours(12, 0, 0, 0);
  const dates: BookingDateOption[] = [];

  for (let offset = 1; offset <= count; offset += 1) {
    const d = new Date(base);
    d.setDate(base.getDate() + offset);
    const isoDate = d.toISOString().slice(0, 10);
    const isFriday = d.getDay() === 5;

    dates.push({
      isoDate,
      weekdayShort: d.toLocaleDateString("en-US", { weekday: "short" }),
      dayNumber: d.toLocaleDateString("en-US", { day: "2-digit" }),
      monthShort: d.toLocaleDateString("en-US", { month: "short" }),
      fullLabel: d.toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
      }),
      isFriday,
    });
  }

  return dates;
}

/**
 * Deterministic simulated time slot availability per date so customers can
 * experience available, limited, and full slots realistically without an API.
 */
export function getSimulatedSlotsForDate(isoDate: string): SimulatedTimeSlot[] {
  const daySeed = Number(isoDate.slice(-2)) || 1;
  const dateObj = new Date(`${isoDate}T12:00:00`);
  const isFriday = dateObj.getDay() === 5;

  if (isFriday) {
    return [
      {
        id: "morning-8-10",
        label: "Morning",
        windowRange: "8:00 AM – 10:00 AM",
        status: "booked",
      },
      {
        id: "late-morning-10-12",
        label: "Late Morning",
        windowRange: "10:00 AM – 12:00 PM",
        status: "booked",
      },
      {
        id: "afternoon-2-4",
        label: "Afternoon",
        windowRange: "3:00 PM – 5:00 PM",
        status: "limited",
      },
      {
        id: "evening-5-7",
        label: "Evening",
        windowRange: "5:30 PM – 7:30 PM",
        status: "limited",
      },
    ];
  }

  return [
    {
      id: "morning-8-10",
      label: "Morning",
      windowRange: "8:00 AM – 10:00 AM",
      status: daySeed % 3 === 0 ? "limited" : "available",
    },
    {
      id: "late-morning-10-12",
      label: "Late Morning",
      windowRange: "10:00 AM – 12:00 PM",
      status: daySeed % 4 === 1 ? "booked" : "available",
    },
    {
      id: "afternoon-2-4",
      label: "Afternoon",
      windowRange: "2:00 PM – 4:00 PM",
      status: "available",
    },
    {
      id: "evening-5-7",
      label: "Evening",
      windowRange: "5:00 PM – 7:00 PM",
      status: daySeed % 2 === 0 ? "limited" : "available",
    },
  ];
}
