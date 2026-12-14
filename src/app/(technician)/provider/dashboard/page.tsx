"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CalendarCheck,
  CheckCircle,
  ClipboardText,
  CurrencyDollarSimple,
  MapPin,
  ShieldWarning,
  Tray,
} from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { DeclineRequestDialog } from "@/components/technician/decline-request-dialog";
import { FieldJobCard } from "@/components/technician/field-job-card";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import { Badge, Button, Card, EmptyState, LinkButton, useToast } from "@/components/ui";
import { getAreaById } from "@/data/mock-areas";
import { formatBDT } from "@/lib/format";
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
    assignedQueueCount,
    activeJobCount,
    unreadNotificationCount,
    toggleOnDuty,
  } = useTechnicianPortal();

  const [declineTarget, setDeclineTarget] =
    React.useState<TechnicianJobRecord | null>(null);

  const pendingRequests = jobs.filter((j) => j.status === "assigned");
  const activeJobs = jobs.filter(
    (j) =>
      j.status === "on-the-way" ||
      j.status === "in-progress" ||
      j.status === "awaiting-confirmation",
  );
  const spotlightJob =
    activeJobs[0] ?? jobs.find((j) => j.status === "accepted") ?? null;

  const totalNetBDT = earnings.reduce(
    (sum, rec) => sum + rec.technicianShareBDT + rec.partsReimbursedBDT,
    0,
  );
  const docsActionCount = documents.filter(
    (d) => d.status !== "verified",
  ).length;
  const activeScheduleDays = schedule.filter((d) => d.enabled).length;
  const recentAlerts = notifications.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Provider Welcome & Duty Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-role-provider-border bg-role-provider-bg px-2.5 py-0.5 text-xs font-semibold text-role-provider-fg">
              {pick("Sylhet Provider Portal", "সিলেট প্রোভাইডার পোর্টাল")}
            </span>
            <span className="font-mono text-xs font-medium text-fg-muted">
              {profile.badgeCode}
            </span>
            <Badge variant={profile.onDuty ? "success" : "neutral"} dot>
              {profile.onDuty
                ? pick("On Duty (Sylhet)", "অন ডিউটি (সিলেট)")
                : pick("Off Duty", "অফ ডিউটি")}
            </Badge>
          </div>
          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl">
            {pick("Field Overview", "কাজের ওভারভিউ")} — {profile.name}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(profile.tradeTitle, profile.tradeTitleBn)} ·{" "}
            {pick(profile.dispatchHub, profile.dispatchHubBn)}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <LinkButton
            href="/provider/active"
            size="lg"
            className="h-11"
            leftIcon={<ClipboardText size={16} aria-hidden={true} />}
          >
            {pick("Active Jobs", "চলমান কাজ")} ({activeJobCount})
          </LinkButton>
          <Button
            variant={profile.onDuty ? "outline" : "secondary"}
            size="lg"
            className="h-11"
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
              ? pick("Pause new requests", "অনুরোধ বিরতি দিন")
              : pick("Go On Duty", "অন ডিউটি চালু করুন")}
          </Button>
        </div>
      </div>

      {/* 4 High-Clarity KPI Cards */}
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/provider/requests" className="block">
          <Card variant="interactive" className="p-4">
            <div className="flex items-center justify-between text-xs text-fg-muted">
              <span>{pick("New Requests", "নতুন অনুরোধ")}</span>
              <Tray size={16} className="text-warning-fg" aria-hidden={true} />
            </div>
            <p className="mt-2 font-display text-2xl font-medium tabular-nums text-fg-primary">
              {pendingRequestCount}
            </p>
            <p className="mt-0.5 text-xs text-fg-muted">
              {pick("Accept or decline", "গ্রহণ বা বাতিল করুন")}
            </p>
          </Card>
        </Link>

        <Link href="/provider/assigned" className="block">
          <Card variant="interactive" className="p-4">
            <div className="flex items-center justify-between text-xs text-fg-muted">
              <span>{pick("Assigned Queue", "নির্ধারিত তালিকা")}</span>
              <CalendarCheck
                size={16}
                className="text-brand"
                aria-hidden={true}
              />
            </div>
            <p className="mt-2 font-display text-2xl font-medium tabular-nums text-fg-primary">
              {assignedQueueCount}
            </p>
            <p className="mt-0.5 text-xs text-fg-muted">
              {pick("Accepted & scheduled", "গৃহীত ও নির্ধারিত")}
            </p>
          </Card>
        </Link>

        <Link href="/provider/active" className="block">
          <Card variant="interactive" className="p-4">
            <div className="flex items-center justify-between text-xs text-fg-muted">
              <span>{pick("Active Now", "এখন চলমান")}</span>
              <ClipboardText
                size={16}
                className="text-role-provider-fg"
                aria-hidden={true}
              />
            </div>
            <p className="mt-2 font-display text-2xl font-medium tabular-nums text-fg-primary">
              {activeJobCount}
            </p>
            <p className="mt-0.5 text-xs text-fg-muted">
              {pick("On way / on site", "পথে / সাইটে কাজ")}
            </p>
          </Card>
        </Link>

        <Link href="/provider/earnings" className="block">
          <Card variant="interactive" className="p-4">
            <div className="flex items-center justify-between text-xs text-fg-muted">
              <span>{pick("Demo Net Earnings", "ডেমো মোট আয়")}</span>
              <CurrencyDollarSimple
                size={16}
                className="text-success-fg"
                aria-hidden={true}
              />
            </div>
            <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-fg-primary">
              {formatBDT(totalNetBDT)}
            </p>
            <p className="mt-0.5 text-xs text-fg-muted">
              {pick("Sample BDT payout total", "নমুনা পেমেন্ট হিসাব")}
            </p>
          </Card>
        </Link>
      </div>

      {/* Verification Reminder if Needed */}
      {docsActionCount > 0 ? (
        <div className="flex flex-col justify-between gap-3 rounded-[var(--radius-lg)] border border-warning-border bg-warning-bg px-4 py-3.5 text-xs text-warning-fg sm:flex-row sm:items-center">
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
                  "verification item needs attention or Sylhet desk review",
                  "টি ভেরিফিকেশন ডকুমেন্ট পর্যালোচনা বা আপডেটের অপেক্ষায় আছে",
                )}
              </p>
              <p className="mt-0.5 opacity-90">
                {pick(
                  "Review your NID, trade certificate, and safety tool preview (demo UI).",
                  "এনআইডি, ট্রেড সনদ ও টুল কিট প্রিভিউ যাচাই করুন (ডেমো ইউআই)।",
                )}
              </p>
            </div>
          </div>
          <LinkButton
            href="/provider/verification"
            className="shrink-0"
            variant="outline"
            size="sm"
          >
            {pick("Open Verification", "ভেরিফিকেশন দেখুন")}
          </LinkButton>
        </div>
      ) : null}

      {/* Main Split: Active Spotlight + Pending Requests */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="spotlight-heading" className="space-y-3">
          <div className="flex items-center justify-between">
            <h2
              id="spotlight-heading"
              className="font-display text-xl font-medium text-fg-primary"
            >
              {pick("Active Job Spotlight", "চলমান কাজের অগ্রাধিকার")}
            </h2>
            <Link
              href="/provider/active"
              className="inline-flex items-center gap-1 text-xs font-medium text-brand-ink hover:underline"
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
                "Accept a new request or check your assigned schedule for upcoming Sylhet visits.",
                "নতুন অনুরোধ গ্রহণ করুন অথবা নির্ধারিত কাজের তালিকা দেখুন।",
              )}
              action={
                <LinkButton href="/provider/requests" size="sm">
                  {pick("View job requests", "কাজের অনুরোধ দেখুন")}
                </LinkButton>
              }
            />
          )}
        </section>

        <section aria-labelledby="requests-heading" className="space-y-3">
          <div className="flex items-center justify-between">
            <h2
              id="requests-heading"
              className="font-display text-xl font-medium text-fg-primary"
            >
              {pick("Awaiting Response", "নতুন কাজের অনুরোধ")} (
              {pendingRequests.length})
            </h2>
            <Link
              href="/provider/requests"
              className="inline-flex items-center gap-1 text-xs font-medium text-brand-ink hover:underline"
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

      {/* Bottom Operational Strips: Areas/Schedule + Recent Notifications */}
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <MapPin
                size={20}
                className="mt-0.5 shrink-0 text-role-provider-fg"
                aria-hidden={true}
              />
              <div>
                <h2 className="text-sm font-semibold text-fg-primary">
                  {pick(
                    "Active Sylhet Coverage & Schedule",
                    "সক্রিয় সিলেট এলাকা ও সময়সূচি",
                  )}
                </h2>
                <p className="mt-1 text-xs text-fg-secondary">
                  {activeScheduleDays} {pick("days active", "দিন সক্রিয়")} ·{" "}
                  {pick("Max", "সর্বোচ্চ")} {profile.maxDailyJobs}{" "}
                  {pick("jobs/day", "কাজ/দিন")}
                </p>
              </div>
            </div>
            <LinkButton href="/provider/areas" variant="outline" size="sm">
              {pick("Edit areas", "এলাকা পরিবর্তন")}
            </LinkButton>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {profile.activeZones.map((zoneId) => {
              const area = getAreaById(zoneId);
              return (
                <Badge key={zoneId} variant="neutral">
                  {pick(area.name, area.nameBn)}
                </Badge>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-border-subtle pt-3">
            <LinkButton href="/provider/schedule" variant="ghost" size="sm">
              {pick("Weekly Schedule", "সাপ্তাহিক সময়সূচি")}
            </LinkButton>
            <LinkButton href="/provider/services" variant="ghost" size="sm">
              {pick("My Services", "আমার সার্ভিস")} (
              {profile.offeredServiceIds.length})
            </LinkButton>
            <LinkButton href="/provider/pricing" variant="ghost" size="sm">
              {pick("Sample Pricing", "মূল্য তালিকা")}
            </LinkButton>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Bell size={18} className="text-brand" aria-hidden={true} />
              <h2 className="text-sm font-semibold text-fg-primary">
                {pick("Recent Dispatch Alerts", "সাম্প্রতিক নোটিফিকেশন")}
              </h2>
              {unreadNotificationCount > 0 ? (
                <Badge variant="warning">{unreadNotificationCount}</Badge>
              ) : null}
            </div>
            <Link
              href="/provider/notifications"
              className="text-xs font-medium text-brand-ink hover:underline"
            >
              {pick("View all", "সব দেখুন")}
            </Link>
          </div>

          <ul className="mt-3 divide-y divide-border-subtle">
            {recentAlerts.map((item) => (
              <li key={item.id} className="py-2.5 first:pt-0 last:pb-0">
                <Link
                  href={item.href ?? "/provider/notifications"}
                  className="block rounded-[var(--radius-sm)] transition-colors hover:bg-subtle/60"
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
                  <p className="mt-0.5 line-clamp-1 text-xs text-fg-secondary">
                    {pick(item.message, item.messageBn)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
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
