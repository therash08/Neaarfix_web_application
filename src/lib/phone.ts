/**
 * Bangladesh mobile number formatting and validation utilities.
 * Supports standard 11-digit BD mobile numbers starting with 01[3-9]
 * (and optional +880 / 880 prefixes).
 */

import { normalizeDigits } from "@/lib/format";

/** Extracts up to 10 local subscriber digits after the leading 0 (e.g., "1711234567"). Supports Bengali digits (০-৯). */
export function normalizeBDLocalDigits(raw: string): string {
  let digits = normalizeDigits(raw).replace(/\D/g, "");
  if (digits.startsWith("880")) {
    digits = digits.slice(3);
  }
  if (digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

/** Formats local subscriber digits as "1711-234567" for use alongside a +880 prefix. */
export function formatBDSubscriberInput(raw: string): string {
  const local = normalizeBDLocalDigits(raw);
  if (local.length <= 4) return local;
  return `${local.slice(0, 4)}-${local.slice(4)}`;
}

/** Validates a standard Bangladesh mobile number (013–019 + 8 digits). */
export function isValidBDPhone(raw: string): boolean {
  const local = normalizeBDLocalDigits(raw);
  return /^1[3-9]\d{8}$/.test(local);
}

/** Formats as "+880 1711-234567" for confirmation/OTP display. */
export function formatBDPhoneDisplay(raw: string): string {
  const local = normalizeBDLocalDigits(raw);
  if (local.length === 0) return "+880 17XX-XXXXXX";
  const formatted = formatBDSubscriberInput(local);
  return `+880 ${formatted}`;
}

/** Masks middle digits for privacy display (e.g., "+880 1711-***567"). */
export function maskBDPhone(raw: string): string {
  const local = normalizeBDLocalDigits(raw);
  if (local.length < 7) return formatBDPhoneDisplay(raw);
  return `+880 ${local.slice(0, 4)}-***${local.slice(-3)}`;
}
