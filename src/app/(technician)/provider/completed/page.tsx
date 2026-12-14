"use client";

import * as React from "react";
import { CheckCircle } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { FieldJobCard } from "@/components/technician/field-job-card";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import { Badge, EmptyState, LinkButton, SearchField } from "@/components/ui";

export default function ProviderCompletedJobsPage() {
  const { pick } = useLanguage();
  const { jobs } = useTechnicianPortal();
  const [query, setQuery] = React.useState("");

  const completedJobs = jobs.filter((job) => job.status === "completed");
  const filtered = completedJobs.filter((job) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      job.bookingRef.toLowerCase().includes(q) ||
      job.serviceTitle.toLowerCase().includes(q) ||
      job.serviceTitleBn.toLowerCase().includes(q) ||
      job.areaName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant="success">
            {completedJobs.length} {pick("completed", "টি সম্পন্ন")}
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary">
            {pick("Completed Jobs", "সম্পন্ন কাজ")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Archive of finished Sylhet visits. Full customer flat details are masked automatically after completion.",
              "সম্পন্ন হওয়া সিলেটের কাজগুলোর তালিকা। গ্রাহকের সুরক্ষার জন্য বাসার পূর্ণ ঠিকানা গোপন রাখা হয়।",
            )}
          </p>
        </div>

        <SearchField
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery("")}
          placeholder={pick(
            "Search ref, service, or Sylhet area...",
            "রেফারেন্স, সার্ভিস বা এলাকা খুঁজুন...",
          )}
          className="w-full sm:w-72"
          aria-label={pick("Search completed jobs", "সম্পন্ন কাজ খুঁজুন")}
        />
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {filtered.map((job) => (
            <FieldJobCard key={job.id} job={job} showQuickAdvance={false} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<CheckCircle size={22} aria-hidden={true} />}
          title={
            query
              ? pick(
                  "No completed jobs match your search",
                  "খোঁজার সাথে কোনো সম্পন্ন কাজ মেলেনি",
                )
              : pick("No completed jobs yet", "এখনো কোনো কাজ সম্পন্ন হয়নি")
          }
          description={pick(
            "Completed visits with settled BDT totals will appear here.",
            "কাজ সম্পন্ন হলে চূড়ান্ত হিসাবসহ এখানে দেখা যাবে।",
          )}
          action={
            <LinkButton href="/provider/active" size="sm">
              {pick("View Active Jobs", "চলমান কাজ দেখুন")}
            </LinkButton>
          }
        />
      )}
    </div>
  );
}
