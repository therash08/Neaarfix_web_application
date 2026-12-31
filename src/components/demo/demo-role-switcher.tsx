"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  Bell,
  CheckCheck,
  ShieldCheck,
  UserRound,
  Wrench,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useDemoMarketplace } from "@/components/demo/demo-marketplace-provider";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import type { DemoAudienceRole } from "@/lib/demo-marketplace";
import { formatLocalizedNumber } from "@/lib/format";

/**
 * Compact subtle Demo Mode badge + one-click role switcher for isolated frontend testing.
 */
export function DemoRoleSwitcher({
  currentRole,
}: {
  currentRole: DemoAudienceRole;
}) {
  const { capabilities, switchDemoRole } = useAuth();
  const { mode, pick } = useLanguage();
  const [busy, setBusy] = React.useState(false);

  if (!capabilities.demoMode) return null;

  const handleSwitch = async (target: "customer" | "provider" | "admin") => {
    if (busy || target === currentRole) return;
    setBusy(true);
    try {
      await switchDemoRole(target);
    } finally {
      setBusy(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          disabled={busy}
          className={cn(
            "inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-brand-border bg-pastel-blue/60 px-2.5 text-[11px] font-semibold text-brand-button transition-colors hover:bg-pastel-blue dark:bg-brand-wash/40 dark:text-brand-ink",
            mode === "bn" && "font-bangla",
          )}
        >
          <ArrowLeftRight className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">
            {pick("Demo Mode · Switch Role", "ডেমো মোড · ভূমিকা বদলান")}
          </span>
          <span className="sm:hidden">{pick("Demo", "ডেমো")}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="text-[11px] font-semibold uppercase tracking-wide text-fg-muted">
          {pick("Switch Demo Role (Local)", "ডেমো ভূমিকা পরিবর্তন")}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          disabled={currentRole === "customer"}
          onClick={() => void handleSwitch("customer")}
          className="flex cursor-pointer items-center gap-2"
        >
          <UserRound className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          <span>{pick("Customer Demo", "গ্রাহক ডেমো")}</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          disabled={currentRole === "provider"}
          onClick={() => void handleSwitch("provider")}
          className="flex cursor-pointer items-center gap-2"
        >
          <Wrench className="h-3.5 w-3.5 text-brand-indigo dark:text-brand-periwinkle" aria-hidden="true" />
          <span>{pick("Provider Demo (Approved)", "সেবাদাতা ডেমো")}</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          disabled={currentRole === "admin"}
          onClick={() => void handleSwitch("admin")}
          className="flex cursor-pointer items-center gap-2"
        >
          <ShieldCheck className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
          <span>{pick("Admin Demo", "অ্যাডমিন ডেমো")}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * Shared role-aware Demo Notification Bell dropdown reading directly from DemoMarketplaceProvider.
 */
export function DemoNotificationBell({
  role,
  userId,
  allHref,
}: {
  role: DemoAudienceRole;
  userId?: string;
  allHref: string;
}) {
  const { state, markNotificationRead, markAllNotificationsRead } =
    useDemoMarketplace();
  const { mode, locale, pick } = useLanguage();

  const items = React.useMemo(
    () =>
      state.notifications
        .filter(
          (n) =>
            n.audienceRole === role &&
            (!userId || !n.targetUserId || n.targetUserId === userId),
        )
        .slice(0, 6),
    [state.notifications, role, userId],
  );

  const unreadCount = items.filter((n) => !n.read).length;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={pick(
            `Notifications (${unreadCount} unread)`,
            `নোটিফিকেশন (${formatLocalizedNumber(unreadCount, "bn")}টি অপঠিত)`,
          )}
          className="relative inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[9px] border border-border-default bg-surface text-fg-primary transition-colors hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <Bell className="h-4 w-4" aria-hidden="true" />
          {unreadCount > 0 ? (
            <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-button px-1 text-[10px] font-bold text-on-brand">
              {formatLocalizedNumber(unreadCount, locale)}
            </span>
          ) : null}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0 overflow-hidden">
        <div className="flex items-center justify-between border-b border-border-subtle px-3.5 py-2.5">
          <span className="text-xs font-semibold text-fg-primary">
            {pick("Notifications", "নোটিফিকেশন")}
          </span>
          {unreadCount > 0 ? (
            <button
              type="button"
              onClick={() => markAllNotificationsRead(role, userId)}
              className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-brand-button hover:underline dark:text-brand-ink"
            >
              <CheckCheck className="h-3 w-3" aria-hidden="true" />
              {pick("Mark all read", "সব পঠিত")}
            </button>
          ) : null}
        </div>

        <div className="max-h-72 divide-y divide-border-subtle overflow-y-auto">
          {items.length === 0 ? (
            <p className="px-4 py-6 text-center text-xs text-fg-muted">
              {pick("No notifications yet.", "এখনো কোনো নোটিফিকেশন নেই।")}
            </p>
          ) : (
            items.map((n) => (
              <Link
                key={n.id}
                href={n.href}
                onClick={() => markNotificationRead(n.id)}
                className={cn(
                  "block px-3.5 py-2.5 transition-colors hover:bg-subtle",
                  !n.read && "bg-pastel-blue/25 dark:bg-brand-wash/20",
                )}
              >
                <p
                  className={cn(
                    "text-xs font-semibold text-fg-primary",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  {mode === "bn" ? n.titleBn : n.titleEn}
                </p>
                <p
                  className={cn(
                    "mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-fg-secondary",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  {mode === "bn" ? n.bodyBn : n.bodyEn}
                </p>
              </Link>
            ))
          )}
        </div>

        <div className="border-t border-border-subtle bg-subtle/50 px-3.5 py-2 text-center">
          <Link
            href={allHref}
            className="text-xs font-semibold text-brand-button hover:underline dark:text-brand-ink"
          >
            {pick("View all notifications →", "সব নোটিফিকেশন দেখুন →")}
          </Link>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
