"use client";

import * as React from "react";
import { ShieldCheck, Tray } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { DeclineRequestDialog } from "@/components/technician/decline-request-dialog";
import { FieldJobCard } from "@/components/technician/field-job-card";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import {
  Badge,
  Button,
  EmptyState,
  LinkButton,
  SkeletonCard,
} from "@/components/ui";
import type { TechnicianJobRecord } from "@/types/technician";

export default function ProviderRequestsPage() {
  const { pick } = useLanguage();
  const { jobs } = useTechnicianPortal();
  const [declineTarget, setDeclineTarget] =
    React.useState<TechnicianJobRecord | null>(null);
  const [previewLoading, setPreviewLoading] = React.useState(false);

  const requests = jobs.filter((job) => job.status === "assigned");

  const triggerLoadingPreview = () => {
    setPreviewLoading(true);
    window.setTimeout(() => setPreviewLoading(false), 650);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant="warning">
            {requests.length} {pick("awaiting response", "টি অনুরোধ বাকি")}
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary">
            {pick("Job Requests", "কাজের অনুরোধ")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Review Sylhet job details, customer area, and sample estimate before accepting or declining.",
              "কাজ গ্রহণ বা বাতিল করার আগে সিলেটের এলাকা, সমস্যা ও আনুমানিক শ্রমমূল্য দেখুন।",
            )}
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={triggerLoadingPreview}
          disabled={previewLoading}
        >
          {previewLoading
            ? pick("Refreshing queue...", "তালিকা রিফ্রেশ হচ্ছে...")
            : pick("Refresh queue (Demo)", "রিফ্রেশ করুন (ডেমো)")}
        </Button>
      </div>

      {/* Privacy Mask Notice */}
      <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/60 p-4 text-xs leading-relaxed text-fg-secondary">
        <ShieldCheck
          size={18}
          className="mt-0.5 shrink-0 text-role-provider-fg"
          aria-hidden={true}
        />
        <p>
          {pick(
            "Customer privacy protection: Exact house/apartment numbers and phone contact stay masked until you accept the assignment. Decline early if a Sylhet time window does not fit.",
            "গ্রাহকের গোপনীয়তা সুরক্ষা: কাজ গ্রহণ না করা পর্যন্ত সঠিক বাসা/ফ্ল্যাট নম্বর ও ফোন নম্বর গোপন থাকে। সময় না মিললে আগেভাগেই বাতিল করুন।",
          )}
        </p>
      </div>

      {previewLoading ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : requests.length > 0 ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {requests.map((job) => (
            <FieldJobCard
              key={job.id}
              job={job}
              onDecline={(target) => setDeclineTarget(target)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Tray size={22} aria-hidden={true} />}
          title={pick(
            "No pending Sylhet job requests",
            "নতুন কোনো কাজের অনুরোধ বাকি নেই",
          )}
          description={pick(
            "All assigned requests have been responded to. Head to Assigned Jobs or Active Jobs to continue.",
            "সব অনুরোধের উত্তর দেওয়া হয়েছে। নির্ধারিত বা চলমান কাজের তালিকায় যান।",
          )}
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <LinkButton href="/provider/assigned" size="sm">
                {pick("View Assigned Jobs", "নির্ধারিত কাজ দেখুন")}
              </LinkButton>
              <LinkButton href="/provider/active" variant="outline" size="sm">
                {pick("View Active Jobs", "চলমান কাজ দেখুন")}
              </LinkButton>
            </div>
          }
        />
      )}

      <DeclineRequestDialog
        job={declineTarget}
        onOpenChange={(open) => {
          if (!open) setDeclineTarget(null);
        }}
      />
    </div>
  );
}
