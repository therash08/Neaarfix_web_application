/**
 * Formatting helpers for Bangladesh market (BDT currency & Sylhet/BD locale).
 */

export function formatBDT(amount: number): string {
  const formatted = new Intl.NumberFormat("en-BD", {
    maximumFractionDigits: 0,
  }).format(amount);
  return `৳${formatted}`;
}

export function formatBDTRange(min: number, max: number): string {
  if (min <= 0 && max <= 0) return "Request a quote";
  if (min === max) return formatBDT(min);
  return `${formatBDT(min)}–${formatBDT(max)}`;
}

export function formatDurationMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder === 0 ? `${hours} hr` : `${hours} hr ${remainder} min`;
}
