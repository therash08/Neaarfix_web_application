"use client";

import * as React from "react";
import { ClipboardText } from "@phosphor-icons/react";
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
import type { TechnicianJobStatus } from "@/types/technician";

type ActiveStageFilter =
  | "all"
  | "on-the-way"
  | "in-progress"
  | "awaiting-confirmation";

const ACTIVE_STATUSES: TechnicianJobStatus[] = [
  "on-the-way",
  "in-progress",
  "awaiting-confirmation",
];

export default function ProviderActiveJobsPage() {
  const { pick } = useLanguage();
  const { jobs } = useTechnicianPortal();
  const [stageFilter, setStageFilter] =
    React.useState<ActiveStageFilter>("all");

  const activeJobs = jobs.filter((job) => ACTIVE_STATUSES.includes(job.status));
  const filtered = activeJobs.filter((job) =>
    stageFilter === "all" ? true : job.status === stageFilter,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant="brand">
            {activeJobs.length} {pick("live field jobs", "টি চলমান কাজ")}
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary">
            {pick("Active Jobs", "চলমান কাজ")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Jobs currently on the way, in progress on site, or awaiting customer confirmation in Sylhet.",
              "পথে থাকা, সাইটে চলমান বা গ্রাহকের নিশ্চিতকরণের অপেক্ষায় থাকা কাজগুলো এখানে দেখুন।",
            )}
          </p>
        </div>

        <LinkButton href="/provider/assigned" variant="outline" size="sm">
          {pick("Assigned queue", "নির্ধারিত তালিকা")}
        </LinkButton>
      </div>

      <Tabs
        value={stageFilter}
        onValueChange={(value) => setStageFilter(value as ActiveStageFilter)}
      >
        <TabsList variant="segmented" className="w-full overflow-x-auto sm:w-auto">
          <TabsTrigger value="all" variant="segmented">
            {pick("All active", "সব চলমান")} ({activeJobs.length})
          </TabsTrigger>
          <TabsTrigger value="on-the-way" variant="segmented">
            {pick("On the way", "পথে আছেন")}
          </TabsTrigger>
          <TabsTrigger value="in-progress" variant="segmented">
            {pick("In progress", "কাজ চলছে")}
          </TabsTrigger>
          <TabsTrigger value="awaiting-confirmation" variant="segmented">
            {pick("Awaiting sign-off", "নিশ্চিতকরণ বাকি")}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {filtered.length > 0 ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {filtered.map((job) => (
            <FieldJobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<ClipboardText size={22} aria-hidden={true} />}
          title={pick(
            "No active jobs in this stage",
            "এই ধাপে কোনো চলমান কাজ নেই",
          )}
          description={pick(
            "Start transit on an accepted job in Assigned Jobs or review new Sylhet requests.",
            "নির্ধারিত কাজের তালিকা থেকে রওনা শুরু করুন অথবা নতুন অনুরোধ দেখুন।",
          )}
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <LinkButton href="/provider/assigned" size="sm">
                {pick("Go to Assigned Jobs", "নির্ধারিত কাজে যান")}
              </LinkButton>
              <LinkButton href="/provider/requests" variant="outline" size="sm">
                {pick("Job Requests", "কাজের অনুরোধ")}
              </LinkButton>
            </div>
          }
        />
      )}
    </div>
  );
}
