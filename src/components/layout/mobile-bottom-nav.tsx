"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Home, LayoutGrid, UserRound } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useLanguage } from "@/components/i18n/language-provider";
import { ProviderApplicationStatus, UserRole } from "@/lib/auth/types";
import { cn } from "@/lib/cn";

/**
 * Sticky mobile-only bottom app navigation bar (Home, Services, Bookings, Account).
 * Respects device safe-area inset and stays hidden on desktop (lg+).
 */
export function MobileBottomNav() {
  const pathname = usePathname();
  const { mode, t, pick } = useLanguage();
  const { user } = useAuth();

  const accountHref = user
    ? user.role === UserRole.ADMIN
      ? "/admin/dashboard"
      : user.role === UserRole.PROVIDER
        ? user.providerApplication?.status === ProviderApplicationStatus.APPROVED
          ? "/provider/dashboard"
          : "/provider/application-status"
        : "/customer/dashboard"
    : "/login";

  const bookingsHref = user
    ? user.role === UserRole.ADMIN
      ? "/admin/bookings"
      : user.role === UserRole.PROVIDER
        ? user.providerApplication?.status === ProviderApplicationStatus.APPROVED
          ? "/provider/assigned"
          : "/provider/application-status"
        : "/customer/bookings"
    : "/bookings";

  const items = [
    {
      id: "home",
      label: t("navigation.home"),
      href: "/",
      Icon: Home,
      active: pathname === "/",
    },
    {
      id: "services",
      label: t("navigation.services"),
      href: "/services",
      Icon: LayoutGrid,
      active:
        pathname === "/services" ||
        pathname.startsWith("/services/") ||
        pathname === "/search",
    },
    {
      id: "bookings",
      label: t("navigation.bookings"),
      href: bookingsHref,
      Icon: CalendarCheck,
      active:
        pathname.startsWith("/bookings") ||
        pathname.startsWith("/customer/bookings") ||
        pathname.startsWith("/provider/assigned") ||
        pathname.startsWith("/admin/bookings") ||
        pathname.startsWith("/book"),
    },
    {
      id: "account",
      label: t("navigation.account"),
      href: accountHref,
      Icon: UserRound,
      active:
        pathname.startsWith("/login") ||
        pathname.startsWith("/register") ||
        pathname.startsWith("/customer/dashboard") ||
        pathname.startsWith("/customer/profile") ||
        pathname.startsWith("/provider/dashboard") ||
        pathname.startsWith("/admin/dashboard"),
    },
  ];

  return (
    <nav
      aria-label={pick("Mobile bottom navigation", "মোবাইল নিচের নেভিগেশন")}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border-subtle bg-surface/96 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(23,43,67,0.06)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid h-[64px] max-w-lg grid-cols-4 px-1.5">
        {items.map(({ id, label, href, Icon, active }) => (
          <li key={id} className="flex items-center justify-center">
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              lang={mode}
              className={cn(
                "flex h-[52px] w-full max-w-[84px] flex-col items-center justify-center gap-0.5 rounded-[12px] px-1 text-[11px] font-medium transition-colors duration-150 active:scale-[0.96] motion-reduce:active:scale-100",
                "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring",
                active
                  ? "bg-pastel-blue font-semibold text-brand-button dark:bg-brand-wash dark:text-brand-ink"
                  : "text-fg-secondary hover:bg-subtle hover:text-fg-primary",
                mode === "bn" && "font-bangla text-[11.5px]",
              )}
            >
              <Icon
                className={cn("h-[19px] w-[19px]", active && "stroke-[2.25]")}
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <span className="truncate leading-tight">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
