"use client";

import * as React from "react";
import { useLanguage } from "@/components/i18n/language-provider";
import { Badge, type BadgeVariant } from "@/components/ui";
import {
  JOB_STATUS_LABELS,
  JOB_STATUS_LABELS_BN,
} from "@/data/mock-technician";
import type { TechnicianJobStatus } from "@/types/technician";

const STATUS_VARIANTS: Record<TechnicianJobStatus, BadgeVariant> = {
  assigned: "warning",
  accepted: "brand",
  "on-the-way": "secondary",
  "in-progress": "brand",
  "awaiting-confirmation": "warning",
  completed: "success",
};

export function JobStatusBadge({ status }: { status: TechnicianJobStatus }) {
  const { pick } = useLanguage();
  return (
    <Badge variant={STATUS_VARIANTS[status]} dot>
      {pick(JOB_STATUS_LABELS[status], JOB_STATUS_LABELS_BN[status])}
    </Badge>
  );
}
