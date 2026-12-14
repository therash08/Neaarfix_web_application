import type {
  BookingDateOption,
  PaymentPreferenceOption,
  ServicePackageOption,
  SimulatedTimeSlot,
} from "@/types/booking";
import type { ServiceItem } from "@/types/domain";

export const BOOKING_STEPS = [
  { number: 1, shortLabel: "Service", title: "Service & package" },
  { number: 2, shortLabel: "Details", title: "Problem & photos" },
  { number: 3, shortLabel: "Address", title: "Contact & address" },
  { number: 4, shortLabel: "Schedule", title: "Date & time slot" },
  { number: 5, shortLabel: "Summary", title: "Review & estimate" },
  { number: 6, shortLabel: "Payment", title: "Payment preference" },
  { number: 7, shortLabel: "Confirmed", title: "Request confirmation" },
] as const;

export const SERVICE_PACKAGES: ServicePackageOption[] = [
  {
    id: "standard",
    name: "Standard service visit",
    tagline: "Most common",
    description:
      "Full standard labor scope listed for this service, including inspection and post-work clean-up.",
    priceMultiplier: 1,
    durationDeltaMinutes: 0,
  },
  {
    id: "comprehensive",
    name: "Extended / multi-point care",
    tagline: "Thorough checkup",
    description:
      "Includes extended preventive inspection of adjacent connections, fittings, or secondary units during the same visit.",
    priceMultiplier: 1.35,
    durationDeltaMinutes: 30,
  },
  {
    id: "inspection",
    name: "Inspection & quote visit only",
    tagline: "Diagnose first",
    description:
      "Technician assesses the issue on site and provides a clear written labor and parts scope before any major work.",
    priceMultiplier: 1,
    fixedMinBDT: 500,
    fixedMaxBDT: 700,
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
  "Let our coordination desk know at least 2 hours before your arrival window if plans change.",
  "If an on-site inspection reveals scope beyond your budget, you may decline repair work after the visit.",
];

export function calculateEstimatedRange(
  service: ServiceItem,
  pkg: ServicePackageOption,
  quantity: number,
): { minBDT: number; maxBDT: number; durationMinutes: number } {
  const safeQty = Math.max(1, Math.min(4, quantity));

  if (pkg.fixedMinBDT !== undefined && pkg.fixedMaxBDT !== undefined) {
    return {
      minBDT: pkg.fixedMinBDT,
      maxBDT: pkg.fixedMaxBDT,
      durationMinutes: Math.max(30, service.durationMinutes + pkg.durationDeltaMinutes),
    };
  }

  const unitMin = Math.round((service.estimatedMinBDT * pkg.priceMultiplier) / 50) * 50;
  const unitMax = Math.round((service.estimatedMaxBDT * pkg.priceMultiplier) / 50) * 50;
  const multiFactor = safeQty === 1 ? 1 : 1 + (safeQty - 1) * 0.85;

  return {
    minBDT: Math.round((unitMin * multiFactor) / 50) * 50,
    maxBDT: Math.round((unitMax * multiFactor) / 50) * 50,
    durationMinutes: Math.max(
      30,
      service.durationMinutes + pkg.durationDeltaMinutes + (safeQty - 1) * 35,
    ),
  };
}

/**
 * Generates deterministic upcoming dates starting tomorrow (relative to a stable reference date)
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
