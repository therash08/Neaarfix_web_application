import * as React from "react";
import { Badge, type BadgeVariant } from "@/components/ui";
import type { BookingStatus } from "@/types/domain";

const STATUS_META: Record<
  BookingStatus,
  { label: string; variant: BadgeVariant }
> = {
  requested: { label: "Requested", variant: "warning" },
  assigned: { label: "Technician Assigned", variant: "brand" },
  "in-progress": { label: "In Progress", variant: "secondary" },
  completed: { label: "Completed", variant: "success" },
  cancelled: { label: "Cancelled", variant: "danger" },
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const meta = STATUS_META[status];
  return (
    <Badge variant={meta.variant} dot>
      {meta.label}
    </Badge>
  );
}
