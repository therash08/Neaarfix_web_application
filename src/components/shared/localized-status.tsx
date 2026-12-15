"use client";

import * as React from "react";
import { useLanguage } from "@/components/i18n/language-provider";
import { Badge, type BadgeVariant } from "@/components/ui";
import { getTranslationPair, type TranslationKey } from "@/i18n";

export type CanonicalStatusKey =
  | "pending"
  | "confirmed"
  | "accepted"
  | "rejected"
  | "in-progress"
  | "completed"
  | "cancelled"
  | "paid"
  | "unpaid"
  | "available"
  | "unavailable"
  | "requested"
  | "assigned"
  | "on-the-way"
  | "awaiting-confirmation";

const STATUS_META: Record<
  CanonicalStatusKey,
  { key: TranslationKey; variant: BadgeVariant }
> = {
  pending: { key: "booking.statusPending", variant: "warning" },
  confirmed: { key: "booking.statusConfirmed", variant: "brand" },
  accepted: { key: "booking.statusAccepted", variant: "brand" },
  rejected: { key: "booking.statusRejected", variant: "danger" },
  "in-progress": { key: "booking.statusInProgress", variant: "brand" },
  completed: { key: "booking.statusCompleted", variant: "success" },
  cancelled: { key: "booking.statusCancelled", variant: "neutral" },
  paid: { key: "booking.statusPaid", variant: "success" },
  unpaid: { key: "booking.statusUnpaid", variant: "warning" },
  available: { key: "booking.statusAvailable", variant: "success" },
  unavailable: { key: "booking.statusUnavailable", variant: "neutral" },
  requested: { key: "booking.statusRequested", variant: "warning" },
  assigned: { key: "booking.statusAssigned", variant: "brand" },
  "on-the-way": { key: "booking.statusOnTheWay", variant: "brand" },
  "awaiting-confirmation": {
    key: "booking.statusAwaitingConfirmation",
    variant: "warning",
  },
};

export interface LocalizedStatusProps {
  status: CanonicalStatusKey;
  dot?: boolean;
  showBothInline?: boolean;
  className?: string;
}

/**
 * Translates backend status enums at the presentation layer without altering enum values.
 */
export function LocalizedStatus({
  status,
  dot = true,
  showBothInline = false,
  className,
}: LocalizedStatusProps) {
  const { mode } = useLanguage();
  const meta = STATUS_META[status];
  const pair = getTranslationPair(meta.key);

  return (
    <Badge variant={meta.variant} dot={dot} className={className}>
      {mode === "bn" ? (
        <span lang="bn" className="font-bangla">
          {pair.bn}
        </span>
      ) : mode === "both" && showBothInline ? (
        <span>
          <span lang="en">{pair.en}</span>
          {" · "}
          <span lang="bn" className="font-bangla">
            {pair.bn}
          </span>
        </span>
      ) : (
        <span lang="en">{pair.en}</span>
      )}
    </Badge>
  );
}
