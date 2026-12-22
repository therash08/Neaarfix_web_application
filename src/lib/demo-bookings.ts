import { formatLocalizedNumber } from "@/lib/format";

/**
 * Phase 2 Guest Demo Booking utilities:
 * - Asia/Dhaka future date & non-expired time-slot generator.
 * - Unique local demo booking ID generator (NF-DEMO-XXXXX).
 * - Non-sensitive localStorage CRUD for demo bookings (key: nearfix-demo-bookings-v2).
 *
 * IMPORTANT: Never store passwords, card numbers, OTPs, or real authentication tokens here.
 */

export const DEMO_BOOKINGS_STORAGE_KEY = "nearfix-demo-bookings-v2";

export type DemoBookingStatus =
  | "Requested"
  | "Quote Requested"
  | "Confirmed"
  | "In Progress"
  | "Completed"
  | "Cancelled";

export interface DemoBookingRecord {
  id: string;
  status: DemoBookingStatus;
  serviceId: string;
  serviceSlug: string;
  serviceTitleEn: string;
  serviceTitleBn: string;
  categorySlug: string;
  variantSlug?: string | null;
  variantNameEn?: string | null;
  variantNameBn?: string | null;
  visitMode: "standard" | "inspection";
  quantity: number;
  isQuoteOnly: boolean;
  estimatedMinBDT: number | null;
  estimatedMaxBDT: number | null;
  inspectionFeeIncluded: boolean;
  estimatedDurationMinutes: number;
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
  contactName: string;
  contactPhone: string;
  paymentLabelEn: string;
  paymentLabelBn: string;
  createdAt: string;
  updatedAt: string;
  cancelReason?: string;
}

export interface DhakaDateOption {
  dateStr: string; // YYYY-MM-DD
  labelEn: string;
  labelBn: string;
  subLabelEn: string;
  subLabelBn: string;
  isToday: boolean;
  isTomorrow: boolean;
}

export interface DhakaTimeSlotOption {
  id: string;
  startHour: number;
  endHour: number;
  labelEn: string;
  labelBn: string;
  available: boolean;
  unavailableReasonEn?: string;
  unavailableReasonBn?: string;
}

const BASE_TIME_SLOTS: ReadonlyArray<{
  id: string;
  startHour: number;
  endHour: number;
  labelEn: string;
  labelBn: string;
}> = [
  { id: "slot-09-11", startHour: 9, endHour: 11, labelEn: "9:00 AM – 11:00 AM", labelBn: "সকাল ৯:০০ – ১১:০০" },
  { id: "slot-11-13", startHour: 11, endHour: 13, labelEn: "11:00 AM – 1:00 PM", labelBn: "সকাল ১১:০০ – দুপুর ১:০০" },
  { id: "slot-14-16", startHour: 14, endHour: 16, labelEn: "2:00 PM – 4:00 PM", labelBn: "দুপুর ২:০০ – বিকাল ৪:০০" },
  { id: "slot-16-18", startHour: 16, endHour: 18, labelEn: "4:00 PM – 6:00 PM", labelBn: "বিকাল ৪:০০ – সন্ধ্যা ৬:০০" },
  { id: "slot-18-20", startHour: 18, endHour: 20, labelEn: "6:00 PM – 8:00 PM", labelBn: "সন্ধ্যা ৬:০০ – রাত ৮:০০" },
];

export function getDhakaNowParts(now: Date = new Date()): {
  dateStr: string;
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
} {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = formatter.formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "0";
  const year = Number(get("year"));
  const month = Number(get("month"));
  const day = Number(get("day"));
  const rawHour = Number(get("hour"));
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(get("minute"));
  const dateStr = `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return { dateStr, year, month, day, hour, minute };
}

function addDaysToDateStr(dateStr: string, daysToAdd: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d + daysToAdd, 12, 0, 0));
  const yy = utc.getUTCFullYear();
  const mm = String(utc.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(utc.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

export function generateUpcomingDhakaDates(
  days = 7,
  now: Date = new Date(),
): DhakaDateOption[] {
  const today = getDhakaNowParts(now);
  const options: DhakaDateOption[] = [];

  for (let i = 0; i < days; i++) {
    const dateStr = addDaysToDateStr(today.dateStr, i);
    const [y, m, d] = dateStr.split("-").map(Number);
    const utcNoon = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));

    const weekdayEn = new Intl.DateTimeFormat("en-BD", {
      timeZone: "Asia/Dhaka",
      weekday: "short",
    }).format(utcNoon);
    const monthDayEn = new Intl.DateTimeFormat("en-BD", {
      timeZone: "Asia/Dhaka",
      month: "short",
      day: "numeric",
    }).format(utcNoon);
    const weekdayBn = new Intl.DateTimeFormat("bn-BD", {
      timeZone: "Asia/Dhaka",
      weekday: "short",
    }).format(utcNoon);
    const monthDayBn = new Intl.DateTimeFormat("bn-BD", {
      timeZone: "Asia/Dhaka",
      month: "short",
      day: "numeric",
    }).format(utcNoon);

    options.push({
      dateStr,
      labelEn: i === 0 ? "Today" : i === 1 ? "Tomorrow" : weekdayEn,
      labelBn: i === 0 ? "আজ" : i === 1 ? "আগামীকাল" : weekdayBn,
      subLabelEn: monthDayEn,
      subLabelBn: monthDayBn,
      isToday: i === 0,
      isTomorrow: i === 1,
    });
  }

  return options;
}

/**
 * Returns simulated booking time slots for a YYYY-MM-DD date in Asia/Dhaka.
 * - Any past date returns all slots unavailable.
 * - Today's date marks any slot starting within the next 60 minutes (or earlier) as unavailable.
 */
export function getAvailableDhakaTimeSlots(
  dateStr: string,
  now: Date = new Date(),
): DhakaTimeSlotOption[] {
  const dhaka = getDhakaNowParts(now);
  const nowMinutes = dhaka.hour * 60 + dhaka.minute;

  if (dateStr < dhaka.dateStr) {
    return BASE_TIME_SLOTS.map((slot) => ({
      ...slot,
      available: false,
      unavailableReasonEn: "Past date",
      unavailableReasonBn: "অতীতের তারিখ",
    }));
  }

  const isToday = dateStr === dhaka.dateStr;

  return BASE_TIME_SLOTS.map((slot) => {
    if (!isToday) {
      return { ...slot, available: true };
    }
    const slotStartMinutes = slot.startHour * 60;
    const isExpired = slotStartMinutes - nowMinutes < 60;
    return isExpired
      ? {
          ...slot,
          available: false,
          unavailableReasonEn: "Slot passed",
          unavailableReasonBn: "সময় শেষ",
        }
      : { ...slot, available: true };
  });
}

export function getFirstValidDhakaDateAndSlot(now: Date = new Date()): {
  dateStr: string;
  slot: DhakaTimeSlotOption;
} {
  const dates = generateUpcomingDhakaDates(7, now);
  for (const d of dates) {
    const slots = getAvailableDhakaTimeSlots(d.dateStr, now);
    const firstOpen = slots.find((s) => s.available);
    if (firstOpen) return { dateStr: d.dateStr, slot: firstOpen };
  }
  const fallbackDate = dates[1] ?? dates[0];
  const fallbackSlots = getAvailableDhakaTimeSlots(fallbackDate.dateStr, now);
  return { dateStr: fallbackDate.dateStr, slot: fallbackSlots[0] };
}

export function generateDemoBookingId(existingIds: readonly string[] = []): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const taken = new Set(existingIds);
  for (let attempt = 0; attempt < 25; attempt++) {
    let code = "";
    for (let i = 0; i < 5; i++) {
      code += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    const candidate = `NF-DEMO-${code}`;
    if (!taken.has(candidate)) return candidate;
  }
  const fallback = String(Date.now()).slice(-5);
  return `NF-DEMO-${fallback}`;
}

export function formatScheduledDateLabel(
  dateStr: string,
  locale: "en" | "bn" = "en",
): string {
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return dateStr;
  const [y, m, d] = parts;
  const utc = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-BD", {
    timeZone: "Asia/Dhaka",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(utc);
}

export function formatStatusCount(
  count: number,
  locale: "en" | "bn" = "en",
): string {
  return formatLocalizedNumber(count, locale);
}

export function getStatusLabel(
  status: DemoBookingStatus,
  locale: "en" | "bn" = "en",
): string {
  const map: Record<DemoBookingStatus, { en: string; bn: string }> = {
    Requested: { en: "Requested", bn: "অনুরোধ করা হয়েছে" },
    "Quote Requested": { en: "Quote Requested", bn: "কোটেশন চাওয়া হয়েছে" },
    Confirmed: { en: "Confirmed", bn: "নিশ্চিত" },
    "In Progress": { en: "In Progress", bn: "চলমান" },
    Completed: { en: "Completed", bn: "সম্পন্ন" },
    Cancelled: { en: "Cancelled", bn: "বাতিল" },
  };
  return locale === "bn" ? map[status].bn : map[status].en;
}

export function loadDemoBookings(): DemoBookingRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(DEMO_BOOKINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is DemoBookingRecord =>
        Boolean(item) &&
        typeof item.id === "string" &&
        typeof item.serviceSlug === "string" &&
        typeof item.status === "string",
    );
  } catch {
    return [];
  }
}

function persistDemoBookings(records: DemoBookingRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      DEMO_BOOKINGS_STORAGE_KEY,
      JSON.stringify(records),
    );
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export type CreateDemoBookingInput = Omit<
  DemoBookingRecord,
  "id" | "status" | "createdAt" | "updatedAt"
>;

export function createDemoBooking(
  input: CreateDemoBookingInput,
  existingList?: DemoBookingRecord[],
): DemoBookingRecord {
  const current = existingList ?? loadDemoBookings();
  const nowIso = new Date().toISOString();
  const record: DemoBookingRecord = {
    ...input,
    id: generateDemoBookingId(current.map((r) => r.id)),
    status: input.isQuoteOnly ? "Quote Requested" : "Requested",
    createdAt: nowIso,
    updatedAt: nowIso,
  };
  persistDemoBookings([record, ...current]);
  return record;
}

export function rescheduleDemoBooking(
  id: string,
  newDateStr: string,
  newSlot: Pick<DhakaTimeSlotOption, "id" | "labelEn" | "labelBn">,
): DemoBookingRecord[] {
  const current = loadDemoBookings();
  const nowIso = new Date().toISOString();
  const next = current.map((item) =>
    item.id === id
      ? {
          ...item,
          scheduledDate: newDateStr,
          slotId: newSlot.id,
          slotLabelEn: newSlot.labelEn,
          slotLabelBn: newSlot.labelBn,
          updatedAt: nowIso,
        }
      : item,
  );
  persistDemoBookings(next);
  return next;
}

export function cancelDemoBooking(
  id: string,
  reason?: string,
): DemoBookingRecord[] {
  const current = loadDemoBookings();
  const nowIso = new Date().toISOString();
  const next = current.map((item) =>
    item.id === id
      ? {
          ...item,
          status: "Cancelled" as const,
          cancelReason: reason?.trim() || undefined,
          updatedAt: nowIso,
        }
      : item,
  );
  persistDemoBookings(next);
  return next;
}

export function clearDemoBookings(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(DEMO_BOOKINGS_STORAGE_KEY);
  } catch {
    // ignore
  }
}
