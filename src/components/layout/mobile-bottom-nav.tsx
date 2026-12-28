"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { CalendarCheck, Home, LayoutGrid, UserRound } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useLanguage } from "@/components/i18n/language-provider";
import { ProviderApplicationStatus, UserRole } from "@/lib/auth/types";
import { cn } from "@/lib/cn";
import { MOTION_EASE } from "@/lib/motion/tokens";

/**
 * Clean native-style mobile bottom navigation bar (Home, Services, Bookings, Account).
 * White in Light Mode, charcoal in Dark Mode, 44px+ touch targets, safe-area aware.
 */
export function MobileBottomNav() {
  const pathname = usePathname();
  const { mode, t, pick } = useLanguage();
  const { user } = useAuth();

  const accountHref = user
    ? user.role === UserRole.ADMIN
      ? "/admin/dashboard"
      : user.role === UserRole.PROVIDER
        ? user.providerApplication?.status ===
          ProviderApplicationStatus.APPROVED
          ? "/provider/dashboard"
          : "/provider/application-status"
        : "/customer/dashboard"
    : "/login";

  const bookingsHref = user
    ? user.role === UserRole.ADMIN
      ? "/admin/bookings"
      : user.role === UserRole.PROVIDER
        ? user.providerApplication?.status ===
          ProviderApplicationStatus.APPROVED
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
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border-subtle bg-nav pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto grid h-[60px] max-w-lg grid-cols-4">
        {items.map(({ id, label, href, Icon, active }) => (
          <li key={id} className="flex items-stretch">
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              lang={mode}
              className={cn(
                "group relative flex min-h-[44px] w-full flex-col items-center justify-center gap-1 px-1 text-[11px] transition-colors duration-150 active:scale-[0.97] motion-reduce:active:scale-100",
                "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring",
                active
                  ? "font-semibold text-fg-primary"
                  : "font-medium text-fg-muted hover:text-fg-primary",
                mode === "bn" && "font-bangla text-[11.5px]",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="mobile-bottom-nav-indicator"
                  transition={MOTION_EASE.springIndicator}
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 h-[2px] w-8 -translate-x-1/2 rounded-b-full bg-brand"
                />
              ) : null}
              <Icon
                className={cn(
                  "h-[19px] w-[19px] transition-transform duration-180 ease-[var(--ease-quiet)] motion-reduce:transition-none",
                  active
                    ? "scale-105 text-fg-primary"
                    : "scale-100 text-fg-muted group-active:scale-95",
                )}
                strokeWidth={active ? 2.15 : 1.75}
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
