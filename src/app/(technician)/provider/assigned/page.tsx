"use client";

import * as React from "react";
import { CalendarCheck } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { FieldJobCard } from "@/components/technician/field-job-card";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import {
  Badge,
  EmptyState,
  LinkButton,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui";

type AssignedFilter = "all" | "today" | "upcoming";

export default function ProviderAssignedJobsPage() {
  const { pick } = useLanguage();
  const { jobs } = useTechnicianPortal();
  const [filter, setFilter] = React.useState<AssignedFilter>("all");

  const acceptedJobs = jobs.filter((job) => job.status === "accepted");
  const filtered = acceptedJobs.filter((job) => {
    if (filter === "all") return true;
    return job.scheduleBucket === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant="brand">
            {acceptedJobs.length} {pick("accepted jobs", "টি গৃহীত কাজ")}
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary">
            {pick("Assigned Jobs", "নির্ধারিত কাজ")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Accepted Sylhet appointments ready for transit. Tap 'Mark on the way' when departing.",
              "আপনার গৃহীত ও নির্ধারিত সিলেটের কাজগুলো। রওনা হলে 'রওনা হয়েছি' বাটনে চাপ দিন।",
            )}
          </p>
        </div>

        <Tabs
          value={filter}
          onValueChange={(value) => setFilter(value as AssignedFilter)}
        >
          <TabsList variant="segmented">
            <TabsTrigger value="all" variant="segmented">
              {pick("All", "সব")} ({acceptedJobs.length})
            </TabsTrigger>
            <TabsTrigger value="today" variant="segmented">
              {pick("Today", "আজ")}
            </TabsTrigger>
            <TabsTrigger value="upcoming" variant="segmented">
              {pick("Upcoming", "আসন্ন")}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {filtered.map((job) => (
            <FieldJobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<CalendarCheck size={22} aria-hidden={true} />}
          title={pick(
            "No jobs in this assigned view",
            "এই তালিকায় কোনো নির্ধারিত কাজ নেই",
          )}
          description={pick(
            "Accept pending requests from Job Requests or adjust your weekly Sylhet schedule.",
            "কাজের অনুরোধ থেকে নতুন কাজ গ্রহণ করুন অথবা সাপ্তাহিক সময়সূচি দেখুন।",
          )}
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <LinkButton href="/provider/requests" size="sm">
                {pick("Review requests", "অনুরোধ দেখুন")}
              </LinkButton>
              <LinkButton href="/provider/schedule" variant="outline" size="sm">
                {pick("Work schedule", "সময়সূচি")}
              </LinkButton>
            </div>
          }
        />
      )}
    </div>
  );
}
