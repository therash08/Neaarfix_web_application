import type { LanguageMode } from "@/i18n/types";

/**
 * Formatting helpers for Bangladesh market (BDT currency, en-BD / bn-BD locales, Asia/Dhaka).
 * Preserves numeric source values — formats strictly at the presentation layer.
 */

const BENGALI_DIGIT_MAP: Record<string, string> = {
  "০": "0",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "৭": "7",
  "৮": "8",
  "৯": "9",
};

/** Converts Bengali numeric digits (০-৯) to standard ASCII digits (0-9) before validation. */
export function normalizeDigits(input: string): string {
  return input.replace(/[০-৯]/g, (ch) => BENGALI_DIGIT_MAP[ch] ?? ch);
}

function resolveNumberLocale(mode: "en" | "bn" | LanguageMode = "en"): string {
  return mode === "bn" ? "bn-BD" : "en-BD";
}

export function formatLocalizedNumber(
  value: number,
  mode: "en" | "bn" | LanguageMode = "en",
): string {
  return new Intl.NumberFormat(resolveNumberLocale(mode), {
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatBDT(
  amount: number,
  mode: "en" | "bn" | LanguageMode = "en",
): string {
  return `৳${formatLocalizedNumber(amount, mode)}`;
}

export function formatBDTRange(
  min: number,
  max: number,
  mode: "en" | "bn" | LanguageMode = "en",
): string {
  if (min <= 0 && max <= 0) {
    return mode === "bn" ? "কোটেশন অনুরোধ করুন" : "Request a quote";
  }
  if (min === max) return formatBDT(min, mode);
  return `${formatBDT(min, mode)}–${formatBDT(max, mode)}`;
}

export function formatDurationMinutes(
  minutes: number,
  mode: "en" | "bn" | LanguageMode = "en",
): string {
  const isBn = mode === "bn";
  if (minutes < 60) {
    return isBn
      ? `${formatLocalizedNumber(minutes, "bn")} মিনিট`
      : `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  if (isBn) {
    return remainder === 0
      ? `${formatLocalizedNumber(hours, "bn")} ঘণ্টা`
      : `${formatLocalizedNumber(hours, "bn")} ঘণ্টা ${formatLocalizedNumber(remainder, "bn")} মিনিট`;
  }
  return remainder === 0 ? `${hours} hr` : `${hours} hr ${remainder} min`;
}

export function formatLocalizedDate(
  input: Date | string,
  mode: LanguageMode = "en",
): string {
  const date = typeof input === "string" ? new Date(input) : input;
  if (Number.isNaN(date.getTime())) return String(input);

  return new Intl.DateTimeFormat(resolveNumberLocale(mode), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(date);
}

export function formatLocalizedTime(
  input: Date | string,
  mode: LanguageMode = "en",
): string {
  const date = typeof input === "string" ? new Date(input) : input;
  if (Number.isNaN(date.getTime())) return String(input);

  return new Intl.DateTimeFormat(resolveNumberLocale(mode), {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Dhaka",
  }).format(date);
}
