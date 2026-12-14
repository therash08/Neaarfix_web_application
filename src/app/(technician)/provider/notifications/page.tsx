"use client";

import * as React from "react";
import Link from "next/link";
import { Bell, Check } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/components/i18n/language-provider";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui";

type NotifTab = "all" | "unread" | "dispatch" | "payout";

export default function ProviderNotificationsPage() {
  const { pick } = useLanguage();
  const {
    notifications,
    unreadNotificationCount,
    toggleNotificationRead,
    markAllNotificationsRead,
  } = useTechnicianPortal();
  const [tab, setTab] = React.useState<NotifTab>("all");

  const filtered = notifications.filter((item) => {
    if (tab === "unread") return !item.read;
    if (tab === "dispatch") return item.category === "dispatch";
    if (tab === "payout") return item.category === "payout";
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant={unreadNotificationCount > 0 ? "warning" : "neutral"}>
            {unreadNotificationCount}{" "}
            {pick("unread alerts", "টি অপঠিত নোটিফিকেশন")}
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary">
            {pick("Notifications", "নোটিফিকেশন")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Simulated Sylhet job dispatch, quote approval, verification, and payout alerts.",
              "সিলেট জব বরাদ্দ, কোট অনুমোদন ও ডেমো পেমেন্ট সংক্রান্ত বিজ্ঞপ্তি।",
            )}
          </p>
        </div>

        <Button
          variant="outline"
          size="md"
          leftIcon={<Check size={15} aria-hidden={true} />}
          disabled={unreadNotificationCount === 0}
          onClick={markAllNotificationsRead}
        >
          {pick("Mark all read", "সব পঠিত করুন")}
        </Button>
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as NotifTab)}>
        <TabsList variant="segmented" className="w-full overflow-x-auto sm:w-auto">
          <TabsTrigger value="all" variant="segmented">
            {pick("All", "সব")} ({notifications.length})
          </TabsTrigger>
          <TabsTrigger value="unread" variant="segmented">
            {pick("Unread", "অপঠিত")} ({unreadNotificationCount})
          </TabsTrigger>
          <TabsTrigger value="dispatch" variant="segmented">
            {pick("Dispatch", "কাজ সংক্রান্ত")}
          </TabsTrigger>
          <TabsTrigger value="payout" variant="segmented">
            {pick("Payouts", "আয়")}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map((item) => (
            <Card
              key={item.id}
              className={cn(
                "p-4 transition-colors",
                !item.read
                  ? "border-warning-border bg-warning-bg/25"
                  : "border-border-default bg-surface",
              )}
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {!item.read ? (
                      <Badge variant="warning">
                        {pick("New", "নতুন")}
                      </Badge>
                    ) : null}
                    <span className="font-mono text-[11px] text-fg-muted">
                      {pick(item.timestampLabel, item.timestampLabelBn)}
                    </span>
                  </div>
                  <h2 className="text-sm font-semibold text-fg-primary">
                    {pick(item.title, item.titleBn)}
                  </h2>
                  <p className="text-xs leading-relaxed text-fg-secondary">
                    {pick(item.message, item.messageBn)}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="rounded-[var(--radius-sm)] border border-border-default bg-surface px-3 py-1.5 text-xs font-medium text-brand-ink hover:bg-subtle"
                    >
                      {pick("Open", "খুলুন")}
                    </Link>
                  ) : null}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleNotificationRead(item.id)}
                  >
                    {item.read
                      ? pick("Mark unread", "অপঠিত")
                      : pick("Mark read", "পঠিত")}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Bell size={22} aria-hidden={true} />}
          title={pick("No alerts in this view", "এই তালিকায় কোনো বিজ্ঞপ্তি নেই")}
          description={pick(
            "Status changes and new Sylhet dispatch items appear here.",
            "কাজের অগ্রগতি ও নতুন বরাদ্দের খবর এখানে দেখা যাবে।",
          )}
        />
      )}
    </div>
  );
}
