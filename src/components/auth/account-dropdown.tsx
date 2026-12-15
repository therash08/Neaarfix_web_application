"use client";

import * as React from "react";
import Link from "next/link";
import {
  CalendarCheck,
  ChevronDown,
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  Settings,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { BilingualText } from "@/components/i18n/bilingual-text";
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
  const { user, logout } = useAuth();
  if (!user) return null;

  const isAdmin = user.role === UserRole.ADMIN;
  const isProvider = user.role === UserRole.PROVIDER;
  const isApprovedProvider =
    isProvider &&
    user.providerApplication?.status === ProviderApplicationStatus.APPROVED;

  const roleBadgeClass = isAdmin
    ? "bg-[#F5F3FF] text-[#6D28D9] dark:bg-violet-950/80 dark:text-violet-300"
    : isProvider
      ? "bg-[#ECFDF5] text-[#059669] dark:bg-emerald-950/80 dark:text-emerald-300"
      : "bg-[#EFF6FF] text-[#2D6CDF] dark:bg-blue-950/80 dark:text-sky-300";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border border-border-default bg-surface px-2.5 py-1.5 text-sm font-medium text-fg-primary transition-colors hover:border-brand hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          {user.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.avatarUrl}
              alt={user.fullName}
              className="h-7 w-7 rounded-full object-cover"
            />
          ) : (
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-bold text-fg-on-brand">
              {getInitials(user.fullName)}
            </span>
          )}
          <span className="max-w-[120px] truncate font-semibold">
            {user.fullName}
          </span>
          <ChevronDown className="h-4 w-4 text-fg-muted" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col gap-1">
            <span className="truncate text-sm font-bold text-fg-primary">
              {user.fullName}
            </span>
            <span className="truncate text-xs text-fg-muted">{user.email}</span>
            <span
              className={cn(
                "mt-1 inline-flex w-fit items-center rounded-[var(--radius-sm)] px-2 py-0.5 text-[11px] font-semibold",
                roleBadgeClass,
              )}
            >
              <BilingualText
                tKey={
                  isAdmin
                    ? "auth.administrator"
                    : isProvider
                      ? isApprovedProvider
                        ? "auth.approved"
                        : "auth.underReview"
                      : "auth.customer"
                }
                bothLayout="inline"
              />
            </span>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        {/* Role-specific destinations */}
        {isAdmin ? (
          <>
            <DropdownMenuItem asChild>
              <Link href="/admin/dashboard" className="flex items-center gap-2">
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                <BilingualText tKey="auth.myDashboard" bothLayout="inline" />
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href="/admin/providers/applications"
                className="flex items-center gap-2"
              >
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                <BilingualText
                  tKey="auth.providerApplications"
                  bothLayout="inline"
                />
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/admin/security" className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <BilingualText
                  tKey="auth.securitySettings"
                  bothLayout="inline"
                />
              </Link>
            </DropdownMenuItem>
          </>
        ) : isProvider ? (
          <>
            {isApprovedProvider ? (
              <DropdownMenuItem asChild>
                <Link
                  href="/provider/dashboard"
                  className="flex items-center gap-2"
                >
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  <BilingualText tKey="auth.myDashboard" bothLayout="inline" />
                </Link>
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem asChild>
                <Link
                  href="/provider/application-status"
                  className="flex items-center gap-2"
                >
                  <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                  <BilingualText
                    tKey="auth.applicationStatus"
                    bothLayout="inline"
                  />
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
                className="flex items-center gap-2"
              >
                <UserRound className="h-4 w-4" aria-hidden="true" />
                <BilingualText tKey="auth.myProfile" bothLayout="inline" />
              </Link>
            </DropdownMenuItem>
          </>
        ) : (
          <>
            <DropdownMenuItem asChild>
              <Link
                href="/customer/dashboard"
                className="flex items-center gap-2"
              >
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                <BilingualText tKey="auth.myDashboard" bothLayout="inline" />
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href="/customer/bookings"
                className="flex items-center gap-2"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <BilingualText tKey="auth.myBookings" bothLayout="inline" />
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href="/customer/profile"
                className="flex items-center gap-2"
              >
                <Settings className="h-4 w-4" aria-hidden="true" />
                <BilingualText tKey="auth.myProfile" bothLayout="inline" />
              </Link>
            </DropdownMenuItem>
          </>
        )}

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onSelect={(e) => {
            e.preventDefault();
            void logout("/");
          }}
          className="cursor-pointer text-danger-fg focus:text-danger-fg"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <BilingualText tKey="auth.logout" bothLayout="inline" />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
