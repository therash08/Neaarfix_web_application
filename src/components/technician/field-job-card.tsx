"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarBlank,
  Clock,
  MapPin,
  ShieldCheck,
  User,
  XCircle,
} from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { Button, Card, LinkButton, useToast } from "@/components/ui";
import {
  JOB_STATUS_LABELS,
  JOB_STATUS_LABELS_BN,
  NEXT_STATUS_CTA,
  NEXT_STATUS_CTA_BN,
} from "@/data/mock-technician";
import { formatBDT, formatBDTRange } from "@/lib/format";
import type { TechnicianJobRecord } from "@/types/technician";
import { JobStatusBadge } from "./job-status-badge";
import { useTechnicianPortal } from "./technician-portal-context";

export interface FieldJobCardProps {
  job: TechnicianJobRecord;
  showQuickAdvance?: boolean;
  onDecline?: (job: TechnicianJobRecord) => void;
}

/**
 * High-contrast, outdoor-readable job card with large touch targets
 * and privacy-preserving customer details for Sylhet providers.
 */
export function FieldJobCard({
  job,
  showQuickAdvance = true,
  onDecline,
}: FieldJobCardProps) {
  const { pick } = useLanguage();
  const { advanceJobStatus } = useTechnicianPortal();
  const { toast } = useToast();

  const nextActionLabel = pick(
    NEXT_STATUS_CTA[job.status] ?? "",
    NEXT_STATUS_CTA_BN[job.status] ?? "",
  );
  const hasNextAction = NEXT_STATUS_CTA[job.status] !== null;
  const isAddressRevealed =
    job.status !== "assigned" && job.status !== "completed";

  const handleQuickAdvance = () => {
    const next = advanceJobStatus(job.id);
    if (next) {
      toast({
        title: `${job.bookingRef} → ${pick(JOB_STATUS_LABELS[next], JOB_STATUS_LABELS_BN[next])}`,
        description: pick(
          "Simulated field status updated.",
          "সিমুলেটেড কাজের অবস্থা আপডেট হয়েছে।",
        ),
        variant: "success",
      });
    }
  };

  return (
    <Card variant="interactive" className="min-w-0 border-border-default p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-medium text-fg-muted">
          {job.bookingRef}
        </span>
        <JobStatusBadge status={job.status} />
      </div>

      <h3 className="mt-2.5 text-lg font-semibold leading-snug text-fg-primary">
        <Link
          href={`/provider/jobs/${job.id}`}
          className="hover:text-brand-ink hover:underline"
        >
          {pick(job.serviceTitle, job.serviceTitleBn)}
        </Link>
      </h3>
      <p className="mt-0.5 text-xs text-fg-muted">
        {job.packageName}
        {job.quantity > 1 ? ` · ×${job.quantity}` : ""}
      </p>

      <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary">
        {job.problemDescription}
      </p>

      <dl className="mt-4 grid grid-cols-1 gap-2.5 border-t border-border-subtle pt-3.5 text-xs sm:grid-cols-2">
        <div className="flex items-start gap-2">
          <Clock
            size={15}
            className="mt-0.5 shrink-0 text-brand"
            aria-hidden={true}
          />
          <div>
            <dt className="text-fg-muted">
              {pick("Appointment", "সময়সূচি")}
            </dt>
            <dd className="font-semibold text-fg-primary">{job.dateLabel}</dd>
            <dd className="font-mono text-fg-secondary">{job.timeWindow}</dd>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <MapPin
            size={15}
            className="mt-0.5 shrink-0 text-role-provider-fg"
            aria-hidden={true}
          />
          <div>
            <dt className="text-fg-muted">
              {pick("Sylhet Area", "সিলেট এলাকা")}
            </dt>
            <dd className="font-semibold text-fg-primary">
              {job.areaName} ({job.postalCode})
            </dd>
            <dd className="text-fg-secondary">
              {isAddressRevealed
                ? job.streetAndFlat
                : job.status === "completed"
                  ? pick(
                      "Masked after job completion",
                      "কাজ শেষের পর ঠিকানা গোপন রাখা হয়েছে",
                    )
                  : pick(
                      "Exact flat shared after acceptance",
                      "কাজ গ্রহণের পর সম্পূর্ণ ঠিকানা দেখা যাবে",
                    )}
            </dd>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <User size={15} className="shrink-0 text-fg-muted" aria-hidden={true} />
          <span className="inline-flex items-center gap-1.5 text-fg-secondary">
            {pick("Customer:", "গ্রাহক:")}{" "}
            <strong className="font-medium text-fg-primary">
              {job.customerShortName}
            </strong>
            <ShieldCheck
              size={13}
              className="text-fg-muted"
              aria-hidden={true}
            />
          </span>
        </div>

        <div className="flex items-center gap-2">
          <CalendarBlank
            size={15}
            className="shrink-0 text-fg-muted"
            aria-hidden={true}
          />
          <span className="text-fg-secondary">
            {job.settledLaborBDT !== undefined
              ? pick("Settled: ", "চূড়ান্ত শ্রমমূল্য: ")
              : pick("Est. labor: ", "আনুমানিক শ্রমমূল্য: ")}
            <strong className="font-mono font-semibold tabular-nums text-fg-primary">
              {job.settledLaborBDT !== undefined
                ? formatBDT(job.settledLaborBDT)
                : formatBDTRange(
                    job.baseEstimateMinBDT,
                    job.baseEstimateMaxBDT,
                  )}
            </strong>
          </span>
        </div>
      </dl>

      {/* Large Touch-Target Field Controls */}
      <div className="mt-5 flex flex-col gap-2.5 border-t border-border-subtle pt-4 sm:flex-row sm:flex-wrap">
        {showQuickAdvance && hasNextAction ? (
          <Button
            size="lg"
            className="h-12 min-w-[150px] flex-1 text-sm font-semibold"
            onClick={handleQuickAdvance}
          >
            {nextActionLabel}
          </Button>
        ) : null}

        {onDecline && job.status === "assigned" ? (
          <Button
            variant="outline"
            size="lg"
            className="h-12 w-full shrink-0 sm:w-auto"
            leftIcon={<XCircle size={16} aria-hidden={true} />}
            onClick={() => onDecline(job)}
          >
            {pick("Decline", "বাতিল")}
          </Button>
        ) : null}

        <LinkButton
          href={`/provider/jobs/${job.id}`}
          variant={showQuickAdvance && hasNextAction ? "outline" : "primary"}
          size="lg"
          className={
            showQuickAdvance && hasNextAction
              ? "h-12 w-full shrink-0 sm:w-auto"
              : "h-12 w-full"
          }
          rightIcon={<ArrowRight size={15} aria-hidden={true} />}
        >
          {pick("Job details", "বিস্তারিত")}
        </LinkButton>
      </div>
    </Card>
  );
}
