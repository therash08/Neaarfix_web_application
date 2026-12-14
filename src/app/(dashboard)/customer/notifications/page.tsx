"use client";

import * as React from "react";
import {
  ArrowRight,
  Bell,
  CalendarBlank,
  Checks,
  Lifebuoy,
  Receipt,
  Wrench,
} from "@phosphor-icons/react";
import { useCustomerPortal } from "@/components/dashboard/customer-portal-context";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  LinkButton,
  Tabs,
  TabsList,
  TabsTrigger,
  useToast,
} from "@/components/ui";
import type { CustomerNotificationRecord } from "@/types/dashboard";

const CATEGORY_ICON: Record<
  CustomerNotificationRecord["category"],
  React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>
> = {
  dispatch: Wrench,
  schedule: CalendarBlank,
  billing: Receipt,
  support: Lifebuoy,
};

export default function CustomerNotificationsPage() {
  const { pick } = useLanguage();
  const {
    notifications,
    unreadCount,
    toggleNotificationRead,
    markAllNotificationsRead,
  } = useCustomerPortal();
  const { toast } = useToast();
  const [filter, setFilter] = React.useState<"all" | "unread">("all");

  const visible = React.useMemo(
    () =>
      filter === "unread"
        ? notifications.filter((n) => n.unread)
        : notifications,
    [notifications, filter],
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-3xl font-medium text-fg-primary">
              {pick("Notifications", "বিজ্ঞপ্তি")}
            </h1>
            {unreadCount > 0 ? (
              <Badge variant="brand">
                {pick(`${unreadCount} unread`, `${unreadCount}টি অপঠিত`)}
              </Badge>
            ) : null}
          </div>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Assignment alerts, schedule updates, demo receipts, and support replies for your Sylhet visits.",
              "সিলেটের ভিজিট সংক্রান্ত টেকনিশিয়ান অ্যাসাইনমেন্ট, সময়সূচি ও সাপোর্ট আপডেট।",
            )}
          </p>
        </div>

        {unreadCount > 0 ? (
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Checks size={15} aria-hidden={true} />}
            onClick={() => {
              markAllNotificationsRead();
              toast({
                title: pick(
                  "All notifications marked as read",
                  "সব বিজ্ঞপ্তি পঠিত হিসেবে চিহ্নিত হয়েছে",
                ),
                variant: "info",
              });
            }}
          >
            {pick("Mark all as read", "সবগুলো পঠিত করুন")}
          </Button>
        ) : null}
      </header>

      <Tabs
        value={filter}
        onValueChange={(v) => setFilter(v as "all" | "unread")}
      >
        <TabsList variant="underline">
          <TabsTrigger value="all" variant="underline">
            {pick(`All (${notifications.length})`, `সব (${notifications.length})`)}
          </TabsTrigger>
          <TabsTrigger value="unread" variant="underline">
            {pick(`Unread (${unreadCount})`, `অপঠিত (${unreadCount})`)}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {visible.length === 0 ? (
        <EmptyState
          icon={<Bell size={22} aria-hidden={true} />}
          title={pick("You are all caught up", "কোনো অপঠিত বিজ্ঞপ্তি নেই")}
          description={pick(
            "No unread notifications right now. Coordination alerts and schedule updates appear here automatically.",
            "এই মুহূর্তে নতুন কোনো অপঠিত বিজ্ঞপ্তি নেই।",
          )}
          action={
            filter === "unread" ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFilter("all")}
              >
                {pick("Show all notifications", "সব বিজ্ঞপ্তি দেখুন")}
              </Button>
            ) : undefined
          }
        />
      ) : (
        <Card className="divide-y divide-border-subtle overflow-hidden">
          {visible.map((item) => {
            const Icon = CATEGORY_ICON[item.category];
            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start ${
                  item.unread ? "bg-brand-subtle/25" : "bg-surface"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-border-subtle bg-subtle text-brand-ink">
                    <Icon size={17} aria-hidden={true} />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-fg-primary">
                        {item.title}
                      </p>
                      {item.unread ? (
                        <Badge variant="brand">{pick("New", "নতুন")}</Badge>
                      ) : null}
                    </div>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-fg-secondary">
                      {item.message}
                    </p>
                    <p className="mt-1.5 text-xs text-fg-muted">
                      {item.timeAgo}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 pl-12 sm:pl-0">
                  {item.href ? (
                    <LinkButton
                      href={item.href}
                      variant="outline"
                      size="sm"
                      rightIcon={<ArrowRight size={13} aria-hidden={true} />}
                    >
                      {pick("Open", "খুলুন")}
                    </LinkButton>
                  ) : null}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleNotificationRead(item.id)}
                  >
                    {item.unread
                      ? pick("Mark read", "পঠিত")
                      : pick("Mark unread", "অপঠিত")}
                  </Button>
                </div>
              </div>
            );
          })}
        </Card>
      )}
    </div>
  );
}
