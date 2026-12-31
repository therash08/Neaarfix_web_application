"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  CalendarCheck,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Heart,
  LayoutDashboard,
  LogOut,
  MapPin,
  ShieldCheck,
  UserRound,
  Wrench,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";
import { ProviderApplicationStatus, UserRole } from "@/lib/auth/types";
import { cn } from "@/lib/cn";

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "NF";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function AccountDropdown() {
  const { user, capabilities, logout, switchDemoRole } = useAuth();
  const { mode, t, pick } = useLanguage();

  if (!user) return null;

  const isAdmin = user.role === UserRole.ADMIN;
  const isProvider = user.role === UserRole.PROVIDER;
  const isApprovedProvider =
    isProvider &&
    user.providerApplication?.status === ProviderApplicationStatus.APPROVED;

  const firstName = user.fullName.trim().split(/\s+/)[0] || user.fullName;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-[6px] border border-border-default bg-surface px-2.5 text-sm font-medium text-fg-primary transition-[background-color,border-color] duration-150 hover:border-border-strong hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          {user.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.avatarUrl}
              alt={user.fullName}
              className="h-6 w-6 rounded-full object-cover"
            />
          ) : (
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand text-[11px] font-medium text-on-brand">
              {getInitials(user.fullName)}
            </span>
          )}
          <span className="hidden max-w-[100px] truncate text-xs font-medium sm:inline">
            {firstName}
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-56 rounded-[8px] border border-border-default bg-surface p-1 shadow-[var(--shadow-sm)]"
      >
        <DropdownMenuLabel className="px-2.5 py-2 font-normal">
          <p className="truncate text-sm font-medium text-fg-primary">
            {user.fullName}
          </p>
          <p className="truncate text-xs text-fg-muted">{user.email}</p>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        {/* Role-specific authorized destinations only */}
        {isAdmin ? (
          <>
            <DropdownMenuItem asChild>
              <Link
                href="/admin/dashboard"
                className={cn("flex items-center gap-2", mode === "bn" && "font-bangla")}
              >
                <LayoutDashboard className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                <span>{t("navigation.dashboard")}</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href="/admin/providers/applications"
                className={cn("flex items-center gap-2", mode === "bn" && "font-bangla")}
              >
                <ClipboardCheck className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                <span>{t("auth.providerApplications")}</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href="/admin/security"
                className={cn("flex items-center gap-2", mode === "bn" && "font-bangla")}
              >
                <ShieldCheck className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                <span>{t("navigation.settings")}</span>
              </Link>
            </DropdownMenuItem>
          </>
        ) : isProvider ? (
          <>
            {isApprovedProvider ? (
              <DropdownMenuItem asChild>
                <Link
                  href="/provider/dashboard"
                  className={cn("flex items-center gap-2", mode === "bn" && "font-bangla")}
                >
                  <LayoutDashboard className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                  <span>{t("navigation.dashboard")}</span>
                </Link>
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem asChild>
                <Link
                  href="/provider/application-status"
                  className={cn("flex items-center gap-2", mode === "bn" && "font-bangla")}
                >
                  <ClipboardCheck className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                  <span>{t("auth.applicationStatus")}</span>
                </Link>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem asChild>
              <Link
                href={
                  isApprovedProvider
                    ? "/provider/settings"
                    : "/provider/application-status"
                }
                className={cn("flex items-center gap-2", mode === "bn" && "font-bangla")}
              >
                <UserRound className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                <span>{t("navigation.myProfile")}</span>
              </Link>
            </DropdownMenuItem>
          </>
        ) : (
          <>
            <DropdownMenuItem asChild>
              <Link
                href="/customer/dashboard"
                className={cn("flex items-center gap-2", mode === "bn" && "font-bangla")}
              >
                <LayoutDashboard className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                <span>{t("navigation.dashboard")}</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href="/services"
                className={cn("flex items-center gap-2", mode === "bn" && "font-bangla")}
              >
                <Compass className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                <span>{t("navigation.allServices")}</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href="/customer/bookings"
                className={cn("flex items-center gap-2", mode === "bn" && "font-bangla")}
              >
                <CalendarCheck className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                <span>{t("navigation.myBookings")}</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href="/customer/favorites"
                className={cn("flex items-center gap-2", mode === "bn" && "font-bangla")}
              >
                <Heart className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                <span>{t("navigation.savedServices")}</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href="/customer/addresses"
                className={cn("flex items-center gap-2", mode === "bn" && "font-bangla")}
              >
                <MapPin className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                <span>{mode === "bn" ? "ঠিকানা ব্যবস্থাপনা" : "Manage Addresses"}</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href="/customer/profile"
                className={cn("flex items-center gap-2", mode === "bn" && "font-bangla")}
              >
                <UserRound className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                <span>{t("navigation.myProfile")}</span>
              </Link>
            </DropdownMenuItem>
          </>
        )}

        {capabilities.demoMode ? (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wide text-fg-muted">
              {pick("Switch Demo Role", "ডেমো ভূমিকা বদলান")}
            </DropdownMenuLabel>
            <DropdownMenuItem
              disabled={user.role === UserRole.CUSTOMER}
              onSelect={(e) => {
                e.preventDefault();
                void switchDemoRole("customer");
              }}
              className="flex items-center gap-2"
            >
              <UserRound className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              <span>{pick("Customer Demo", "গ্রাহক ডেমো")}</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              disabled={isApprovedProvider}
              onSelect={(e) => {
                e.preventDefault();
                void switchDemoRole("provider");
              }}
              className="flex items-center gap-2"
            >
              <Wrench className="h-3.5 w-3.5 text-brand-indigo dark:text-brand-periwinkle" aria-hidden="true" />
              <span>{pick("Provider Demo", "সেবাদাতা ডেমো")}</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              disabled={isAdmin}
              onSelect={(e) => {
                e.preventDefault();
                void switchDemoRole("admin");
              }}
              className="flex items-center gap-2"
            >
              <ArrowLeftRight className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
              <span>{pick("Admin Demo", "অ্যাডমিন ডেমো")}</span>
            </DropdownMenuItem>
          </>
        ) : null}

        <DropdownMenuSeparator />

        <DropdownMenuItem
          destructive
          onSelect={(e) => {
            e.preventDefault();
            void logout("/");
          }}
          className={cn("flex items-center gap-2", mode === "bn" && "font-bangla")}
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t("navigation.logout")}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
