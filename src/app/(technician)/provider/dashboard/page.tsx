"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CalendarBlank,
  CheckCircle,
  ClipboardText,
  Clock,
  MapPin,
  ShieldWarning,
  Tray,
} from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { DemoProviderLivePanel } from "@/components/demo/demo-provider-live-panel";
import { DeclineRequestDialog } from "@/components/technician/decline-request-dialog";
import { FieldJobCard } from "@/components/technician/field-job-card";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import { Badge, Button, EmptyState, LinkButton, useToast } from "@/components/ui";
import { getAreaById } from "@/data/mock-areas";
import { JOB_STATUS_LABELS, JOB_STATUS_LABELS_BN } from "@/data/mock-technician";
import { formatBDT, formatBDTRange } from "@/lib/format";
import type { TechnicianJobRecord } from "@/types/technician";

export default function ProviderDashboardPage() {
  const { pick } = useLanguage();
  const { toast } = useToast();
  const {
    profile,
    jobs,
    earnings,
    documents,
    schedule,
    notifications,
    pendingRequestCount,
    activeJobCount,
    unreadNotificationCount,
    toggleOnDuty,
  } = useTechnicianPortal();

  const [declineTarget, setDeclineTarget] =
    React.useState<TechnicianJobRecord | null>(null);

  const pendingRequests = jobs.filter((j) => j.status === "assigned");
  const todaysJobs = jobs.filter(
    (j) => j.scheduleBucket === "today" && j.status !== "completed",
  );
  const upcomingAppointments = jobs.filter(
    (j) => j.scheduleBucket === "upcoming" && j.status !== "completed",
  );
  const activeJobs = jobs.filter(
    (j) =>
      j.status === "on-the-way" ||
      j.status === "in-progress" ||
      j.status === "awaiting-confirmation",
  );
  const spotlightJob =
    activeJobs[0] ??
    todaysJobs.find((j) => j.status === "accepted") ??
    todaysJobs[0] ??
    null;

  const totalNetBDT = earnings.reduce(
    (sum, rec) => sum + rec.technicianShareBDT + rec.partsReimbursedBDT,
    0,
  );
  const docsActionCount = documents.filter(
    (d) => d.status !== "verified",
  ).length;
  const activeScheduleDays = schedule.filter((d) => d.enabled).length;
  const recentAlerts = notifications.slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Mobile-First Provider Header & Work Status Control */}
      <header className="flex flex-col justify-between gap-5 border-b border-border-subtle pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
            <span className="font-semibold uppercase tracking-[0.09em] text-role-provider-fg">
              {pick("Provider Workspace · Sylhet", "প্রোভাইডার ওয়ার্কস্পেস · সিলেট")}
            </span>
            <span aria-hidden="true" className="text-fg-muted">
              ·
            </span>
            <span className="font-mono text-fg-muted">{profile.badgeCode}</span>
            <Badge variant={profile.onDuty ? "success" : "neutral"} dot>
              {profile.onDuty
                ? pick("On Duty", "অন ডিউটি")
                : pick("Off Duty", "অফ ডিউটি")}
            </Badge>
          </div>

          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl">
            {profile.name}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(profile.tradeTitle, profile.tradeTitleBn)} ·{" "}
            {pick(profile.dispatchHub, profile.dispatchHubBn)}
          </p>
        </div>

        {/* Large Touch-Target Field Actions */}
        <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap">
          <LinkButton
            href="/provider/active"
            size="lg"
            className="h-11 justify-center"
            leftIcon={<ClipboardText size={16} aria-hidden={true} />}
          >
            {pick("Active Jobs", "চলমান কাজ")} ({activeJobCount})
          </LinkButton>
          <Button
            variant={profile.onDuty ? "outline" : "secondary"}
            size="lg"
            className="h-11 justify-center"
            onClick={() => {
              toggleOnDuty();
              toast({
                title: profile.onDuty
                  ? pick("Marked Off Duty (Demo)", "অফ ডিউটি করা হয়েছে (ডেমো)")
                  : pick(
                      "Marked On Duty for Sylhet (Demo)",
                      "সিলেটের জন্য অন ডিউটি চালু (ডেমো)",
                    ),
                variant: profile.onDuty ? "warning" : "success",
              });
            }}
          >
            {profile.onDuty
              ? pick("Pause new requests", "নতুন অনুরোধ বিরতি")
              : pick("Go On Duty", "অন ডিউটি চালু করুন")}
          </Button>
        </div>
      </header>

      <DemoProviderLivePanel />

      {/* Colourful 4-Metric Field Summary Strip */}
      <section
        aria-label={pick("Work status summary", "কাজের সারসংক্ষেপ")}
        className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
      >
        {[
          {
            label: pick("Today's jobs", "আজকের কাজ"),
            value: String(todaysJobs.length),
            note: pick(
              `${activeJobCount} active right now`,
              `${activeJobCount}টি এখন চলমান`,
            ),
            href: "/provider/active",
            barClass: "bg-accent-emerald",
            bgClass: "border-accent-emerald-border/80 bg-accent-emerald-bg/55",
            valueClass: "text-accent-emerald-fg",
          },
          {
            label: pick("Job requests", "নতুন অনুরোধ"),
            value: String(pendingRequestCount),
            note: pick("Accept or decline", "গ্রহণ বা বাতিল করুন"),
            href: "/provider/requests",
            barClass: "bg-accent-amber",
            bgClass: "border-accent-amber-border/80 bg-accent-amber-bg/55",
            valueClass: "text-accent-amber-fg",
          },
          {
            label: pick("Upcoming visits", "আসন্ন অ্যাপয়েন্টমেন্ট"),
            value: String(upcomingAppointments.length),
            note: pick("Scheduled ahead", "আগামী দিনের সময়সূচি"),
            href: "/provider/assigned",
            barClass: "bg-accent-sky",
            bgClass: "border-accent-sky-border/80 bg-accent-sky-bg/55",
            valueClass: "text-accent-sky-fg",
          },
          {
            label: pick("Demo net earnings", "ডেমো মোট আয়"),
            value: formatBDT(totalNetBDT),
            note: pick("Sample payout summary", "নমুনা আয় হিসাব"),
            href: "/provider/earnings",
            barClass: "bg-accent-lavender",
            bgClass: "border-accent-lavender-border/80 bg-accent-lavender-bg/55",
            valueClass: "text-accent-lavender-fg",
          },
        ].map(({ label, value, note, href, barClass, bgClass, valueClass }) => (
          <Link
            key={label}
            href={href}
            className={`group overflow-hidden rounded-[14px] border shadow-[var(--shadow-xs)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-sm)] ${bgClass}`}
          >
            <div className={`h-1 w-full ${barClass}`} aria-hidden="true" />
            <div className="p-4 sm:p-5">
              <span className="text-xs font-semibold text-fg-secondary">
                {label}
              </span>
              <p className={`mt-1.5 font-mono text-2xl font-bold tabular-nums ${valueClass}`}>
                {value}
              </p>
              <p className="mt-0.5 text-[11px] text-fg-muted">{note}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* Verification Attention Strip (Quiet Left Border) */}
      {docsActionCount > 0 ? (
        <div className="flex flex-col justify-between gap-3 border-l-2 border-warning-solid bg-warning-bg/70 px-4 py-3.5 text-xs text-warning-fg sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5">
            <ShieldWarning
              size={18}
              className="mt-0.5 shrink-0"
              aria-hidden={true}
            />
            <div>
              <p className="font-semibold">
                {docsActionCount}{" "}
                {pick(
                  docsActionCount === 1
                    ? "verification document needs attention or desk review"
                    : "verification documents need attention or desk review",
                  "টি ভেরিফিকেশন ডকুমেন্ট পর্যালোচনা বা আপডেটের অপেক্ষায় আছে",
                )}
              </p>
              <p className="mt-0.5 opacity-90">
                {pick(
                  "Review your NID, trade certificate, and tool kit preview.",
                  "এনআইডি, ট্রেড সনদ ও টুল কিট প্রিভিউ যাচাই করুন।",
                )}
              </p>
            </div>
          </div>
          <LinkButton
            href="/provider/verification"
            className="h-10 shrink-0"
            variant="outline"
            size="sm"
          >
            {pick("Open Verification", "ভেরিফিকেশন দেখুন")}
          </LinkButton>
        </div>
      ) : null}

      {/* Main Field Split: Today's Active Spotlight + Incoming Job Requests */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <section aria-labelledby="spotlight-heading" className="space-y-3.5">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <h2
                id="spotlight-heading"
                className="font-display text-2xl font-medium text-fg-primary"
              >
                {pick("Today's priority job", "আজকের অগ্রাধিকার কাজ")}
              </h2>
              <p className="text-xs text-fg-secondary">
                {pick(
                  "Tap to advance work status or submit an on-site quotation.",
                  "কাজের ধাপ এগিয়ে নিতে বা অতিরিক্ত কোটেশন যোগ করতে ট্যাপ করুন।",
                )}
              </p>
            </div>
            <Link
              href="/provider/active"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-ink hover:underline"
            >
              <span>{pick("All active", "সব চলমান")}</span>
              <ArrowRight size={13} aria-hidden={true} />
            </Link>
          </div>

          {spotlightJob ? (
            <FieldJobCard job={spotlightJob} />
          ) : (
            <EmptyState
              icon={<CheckCircle size={22} aria-hidden={true} />}
              title={pick(
                "No active field job right now",
                "এই মুহূর্তে কোনো চলমান কাজ নেই",
              )}
              description={pick(
                "Accept a new request or review your upcoming Sylhet appointments.",
                "নতুন অনুরোধ গ্রহণ করুন অথবা আসন্ন অ্যাপয়েন্টমেন্ট দেখুন।",
              )}
              action={
                <LinkButton href="/provider/requests" size="sm">
                  {pick("View job requests", "কাজের অনুরোধ দেখুন")}
                </LinkButton>
              }
            />
          )}
        </section>

        <section aria-labelledby="requests-heading" className="space-y-3.5">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <h2
                id="requests-heading"
                className="font-display text-2xl font-medium text-fg-primary"
              >
                {pick("Incoming job requests", "নতুন কাজের অনুরোধ")} (
                {pendingRequests.length})
              </h2>
              <p className="text-xs text-fg-secondary">
                {pick(
                  "Exact flat number remains masked until you accept the visit.",
                  "কাজ গ্রহণ না করা পর্যন্ত গ্রাহকের পূর্ণ ঠিকানা গোপন থাকে।",
                )}
              </p>
            </div>
            <Link
              href="/provider/requests"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-ink hover:underline"
            >
              <span>{pick("Full queue", "সব অনুরোধ")}</span>
              <ArrowRight size={13} aria-hidden={true} />
            </Link>
          </div>

          {pendingRequests.length > 0 ? (
            <FieldJobCard
              job={pendingRequests[0]}
              onDecline={(target) => setDeclineTarget(target)}
            />
          ) : (
            <EmptyState
              icon={<Tray size={22} aria-hidden={true} />}
              title={pick(
                "All requests responded to",
                "সব কাজের অনুরোধের উত্তর দেওয়া হয়েছে",
              )}
              description={pick(
                "New Sylhet customer assignments appear here when you are On Duty.",
                "আপনি অন ডিউটি থাকলে সিলেটের নতুন অনুরোধ এখানে দেখা যাবে।",
              )}
            />
          )}
        </section>
      </div>

      {/* Upcoming Appointments Strip */}
      <section
        aria-labelledby="upcoming-appointments-heading"
        className="border-t border-border-subtle pt-8"
      >
        <div className="flex items-baseline justify-between gap-2 pb-4">
          <div>
            <h2
              id="upcoming-appointments-heading"
              className="font-display text-2xl font-medium text-fg-primary"
            >
              {pick("Upcoming appointments", "আসন্ন অ্যাপয়েন্টমেন্টসমূহ")}
            </h2>
            <p className="text-xs text-fg-secondary">
              {pick(
                "Scheduled Sylhet visits beyond today's active queue.",
                "আজকের পরের নির্ধারিত সিলেট ভিজিটগুলো।",
              )}
            </p>
          </div>
          <Link
            href="/provider/schedule"
            className="text-xs font-semibold text-brand-ink hover:underline"
          >
            {pick("Work schedule", "কাজের সময়সূচি")}
          </Link>
        </div>

        {upcomingAppointments.length > 0 ? (
          <div className="divide-y divide-border-subtle rounded-[var(--radius-lg)] bg-surface">
            {upcomingAppointments.map((job) => (
              <div
                key={job.id}
                className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/provider/jobs/${job.id}`}
                      className="text-sm font-semibold text-fg-primary hover:text-brand-ink"
                    >
                      {pick(job.serviceTitle, job.serviceTitleBn)}
                    </Link>
                    <span className="font-mono text-[11px] text-fg-muted">
                      {job.bookingRef}
                    </span>
                    <Badge variant="neutral">
                      {pick(
                        JOB_STATUS_LABELS[job.status],
                        JOB_STATUS_LABELS_BN[job.status],
                      )}
                    </Badge>
                  </div>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-fg-secondary">
                    <span className="inline-flex items-center gap-1">
                      <CalendarBlank size={13} aria-hidden={true} />
                      {job.dateLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                      <Clock size={12} aria-hidden={true} />
                      {job.timeWindow}
                    </span>
                    <span>· {job.areaName}, Sylhet</span>
                  </p>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                  <span className="font-mono text-sm font-semibold tabular-nums text-fg-primary">
                    {formatBDTRange(
                      job.baseEstimateMinBDT,
                      job.baseEstimateMaxBDT,
                    )}
                  </span>
                  <LinkButton
                    href={`/provider/jobs/${job.id}`}
                    variant="outline"
                    size="sm"
                    className="h-9"
                  >
                    {pick("Open job", "বিস্তারিত")}
                  </LinkButton>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-[var(--radius-lg)] bg-surface px-5 py-6 text-sm text-fg-secondary">
            {pick(
              "No future appointments scheduled beyond today yet.",
              "আজকের পরের কোনো নির্ধারিত অ্যাপয়েন্টমেন্ট নেই।",
            )}
          </p>
        )}
      </section>

      {/* Bottom Open Split: Availability & Sylhet Zones + Recent Activity */}
      <div className="grid grid-cols-1 gap-8 border-t border-border-subtle pt-8 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.07em] text-fg-primary">
              <MapPin
                size={16}
                className="text-role-provider-fg"
                aria-hidden={true}
              />
              {pick("Availability & Sylhet zones", "উপস্থিতি ও সিলেট এলাকা")}
            </h2>
            <Link
              href="/provider/availability"
              className="text-xs font-semibold text-brand-ink hover:underline"
            >
              {pick("Adjust availability", "সমন্বয় করুন")}
            </Link>
          </div>

          <div className="rounded-[var(--radius-lg)] bg-surface p-5">
            <dl className="grid grid-cols-2 gap-4 border-b border-border-subtle pb-4 text-xs">
              <div>
                <dt className="text-fg-muted">
                  {pick("Duty status", "ডিউটি অবস্থা")}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-fg-primary">
                  {profile.onDuty
                    ? pick("Available for Sylhet dispatch", "সার্ভিসের জন্য প্রস্তুত")
                    : pick("Paused / Off duty", "সাময়িক বিরতি")}
                </dd>
              </div>
              <div>
                <dt className="text-fg-muted">
                  {pick("Weekly capacity", "সাপ্তাহিক সক্ষমতা")}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-fg-primary">
                  {activeScheduleDays} {pick("days", "দিন")} ·{" "}
                  {pick("Max", "সর্বোচ্চ")} {profile.maxDailyJobs}/
                  {pick("day", "দিন")}
                </dd>
              </div>
            </dl>

            <div className="mt-4">
              <p className="text-xs font-medium text-fg-muted">
                {pick("Active Sylhet sample neighborhoods", "সক্রিয় সিলেটের এলাকা")}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {profile.activeZones.map((zoneId) => {
                  const area = getAreaById(zoneId);
                  return (
                    <span
                      key={zoneId}
                      className="rounded-[var(--radius-sm)] bg-subtle px-2.5 py-1 text-xs font-medium text-fg-primary"
                    >
                      {pick(area.name, area.nameBn)}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-border-subtle pt-4">
              <LinkButton href="/provider/areas" variant="outline" size="sm">
                {pick("Service Areas", "এলাকা")}
              </LinkButton>
              <LinkButton href="/provider/services" variant="ghost" size="sm">
                {pick("My Services", "আমার সার্ভিস")} (
                {profile.offeredServiceIds.length})
              </LinkButton>
              <LinkButton href="/provider/pricing" variant="ghost" size="sm">
                {pick("Pricing", "মূল্য তালিকা")}
              </LinkButton>
            </div>
          </div>
        </section>

        <section className="space-y-4 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.07em] text-fg-primary">
              <Bell size={15} className="text-brand-ink" aria-hidden={true} />
              {pick("Recent activity & alerts", "সাম্প্রতিক কার্যক্রম ও বিজ্ঞপ্তি")}
              {unreadNotificationCount > 0 ? (
                <span className="font-mono text-xs text-brand-ink">
                  ({unreadNotificationCount})
                </span>
              ) : null}
            </h2>
            <Link
              href="/provider/notifications"
              className="text-xs font-semibold text-brand-ink hover:underline"
            >
              {pick("View all", "সব দেখুন")}
            </Link>
          </div>

          <ul className="divide-y divide-border-subtle rounded-[var(--radius-lg)] bg-surface">
            {recentAlerts.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href ?? "/provider/notifications"}
                  className="block px-5 py-3.5 transition-colors hover:bg-subtle/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-fg-primary">
                      {!item.read ? (
                        <span
                          aria-hidden="true"
                          className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-warning-solid align-middle"
                        />
                      ) : null}
                      {pick(item.title, item.titleBn)}
                    </p>
                    <span className="shrink-0 font-mono text-[11px] text-fg-muted">
                      {pick(item.timestampLabel, item.timestampLabelBn)}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-fg-secondary">
                    {pick(item.message, item.messageBn)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <DeclineRequestDialog
        job={declineTarget}
        onOpenChange={(open) => {
          if (!open) setDeclineTarget(null);
        }}
      />
    </div>
  );
}
