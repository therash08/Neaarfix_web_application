"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, UserRound, Wrench } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { ServiceImage } from "@/components/shared/ServiceImage";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import type { MediaAssetKey } from "@/data/media-registry";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";

export type AuthThemeRole = "customer" | "provider" | "admin";

const ROLE_STYLES: Record<
  AuthThemeRole,
  {
    panelBg: string;
    badgeBg: string;
    badgeText: string;
    roleKey: TranslationKey;
    icon: React.ElementType;
    defaultMedia?: MediaAssetKey;
  }
> = {
  customer: {
    panelBg:
      "bg-gradient-to-br from-[#EEF5FF] via-[#F7F3EA] to-[#E9F6FE] dark:from-[#172844] dark:via-[#181A1F] dark:to-[#12293A]",
    badgeBg: "bg-role-customer-bg border-role-customer-border",
    badgeText: "text-role-customer-fg",
    roleKey: "auth.customer",
    icon: UserRound,
    defaultMedia: "featureJoinCustomer",
  },
  provider: {
    panelBg:
      "bg-gradient-to-br from-[#E7F9F1] via-[#F7F3EA] to-[#E6FAF6] dark:from-[#112E25] dark:via-[#181A1F] dark:to-[#102928]",
    badgeBg: "bg-role-provider-bg border-role-provider-border",
    badgeText: "text-role-provider-fg",
    roleKey: "auth.serviceProvider",
    icon: Wrench,
    defaultMedia: "heroElectrician",
  },
  admin: {
    panelBg:
      "bg-gradient-to-br from-[#123B67] via-[#1C2A5A] to-[#2E1E59]",
    badgeBg: "bg-role-admin-bg border-role-admin-border",
    badgeText: "text-role-admin-fg",
    roleKey: "auth.administrator",
    icon: ShieldCheck,
  },
};

export interface AuthLayoutProps {
  role: AuthThemeRole;
  headlineKey: TranslationKey;
  subtitleKey: TranslationKey;
  mediaKey?: MediaAssetKey;
  backHref?: string;
  backLabelKey?: TranslationKey;
  wideForm?: boolean;
  children: React.ReactNode;
}

/**
 * Shared 45/55 split-screen role-themed authentication layout using
 * official NearFix branding and verified Phase 03 photography.
 */
export function AuthLayout({
  role,
  headlineKey,
  subtitleKey,
  mediaKey,
  backHref = "/login",
  backLabelKey = "auth.switchRole",
  wideForm = false,
  children,
}: AuthLayoutProps) {
  const cfg = ROLE_STYLES[role];
  const Icon = cfg.icon;
  const resolvedMedia = mediaKey ?? cfg.defaultMedia;
  const isAdminPanel = role === "admin";

  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-12">
      {/* LEFT VISUAL PANEL (~45% = 5 cols on desktop) */}
      <aside
        className={cn(
          "relative hidden flex-col justify-between overflow-hidden border-r border-border-subtle p-10 lg:flex",
          wideForm ? "lg:col-span-4" : "lg:col-span-5",
          cfg.panelBg,
        )}
      >
        <div>
          <Link href="/" aria-label="NearFix Home">
            <BrandLogo
              variant="compact"
              surface={isAdminPanel ? "on-dark" : "auto"}
            />
          </Link>

          <div className="mt-10">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 py-1 text-xs font-semibold",
                isAdminPanel
                  ? "border-violet-300/30 bg-violet-500/20 text-violet-100"
                  : cn(cfg.badgeBg, cfg.badgeText),
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <BilingualText tKey={cfg.roleKey} bothLayout="inline" />
            </span>

            <BilingualText
              as="h2"
              tKey={headlineKey}
              bothLayout="stacked"
              className={cn(
                "mt-5 text-3xl font-extrabold tracking-[-0.025em]",
                isAdminPanel ? "text-white" : "text-fg-primary",
              )}
              bnClassName={cn(
                "mt-1.5 text-lg font-semibold",
                isAdminPanel ? "text-slate-200" : "text-fg-secondary",
              )}
            />

            <BilingualText
              as="p"
              tKey={subtitleKey}
              bothLayout="stacked"
              className={cn(
                "mt-3 max-w-md text-sm leading-relaxed",
                isAdminPanel ? "text-slate-200/90" : "text-fg-secondary",
              )}
              bnClassName={cn(
                "mt-1 text-xs leading-relaxed",
                isAdminPanel ? "text-slate-300/80" : "text-fg-muted",
              )}
            />
          </div>
        </div>

        {/* Real Licensed Photography for Customer & Provider; restrained security card for Admin */}
        <div className="mt-8">
          {resolvedMedia && !isAdminPanel ? (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-xl)] border border-border-subtle/70 shadow-[var(--shadow-lg)]">
              <ServiceImage
                assetKey={resolvedMedia}
                sizes="40vw"
                priority
              />
            </div>
          ) : (
            <div className="rounded-[var(--radius-xl)] border border-white/15 bg-white/8 p-5 text-white backdrop-blur-xs">
              <div className="flex items-center gap-2.5 text-sm font-semibold">
                <ShieldCheck className="h-5 w-5 text-violet-300" aria-hidden="true" />
                <span>NearFix Security Controls</span>
              </div>
              <ul className="mt-3 space-y-2 text-xs text-slate-200/90">
                <li>• Server-enforced RBAC &amp; HttpOnly session cookies</li>
                <li>• Single-use expiring administrator invitations</li>
                <li>• TOTP multi-factor authentication &amp; audit logging</li>
              </ul>
            </div>
          )}
        </div>
      </aside>

      {/* RIGHT FORM PANEL (~55% = 7 cols on desktop) */}
      <div
        className={cn(
          "flex min-h-screen flex-col",
          wideForm ? "lg:col-span-8" : "lg:col-span-7",
        )}
      >
        {/* Top utility bar */}
        <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-surface px-4 py-3 sm:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="lg:hidden" aria-label="NearFix Home">
              <BrandLogo variant="compact" />
            </Link>
            <Link
              href={backHref}
              className="hidden items-center gap-1.5 text-xs font-semibold text-fg-secondary transition-colors hover:text-brand lg:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <BilingualText tKey={backLabelKey} bothLayout="inline" />
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeSwitcher variant="compact" />
          </div>
        </div>

        <main className="flex flex-1 flex-col justify-center px-4 py-8 sm:px-8 sm:py-10">
          <div
            className={cn(
              "mx-auto w-full",
              wideForm ? "max-w-2xl" : "max-w-md",
            )}
          >
            {/* Mobile role badge & back link */}
            <div className="mb-5 flex items-center justify-between gap-2 lg:hidden">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-semibold",
                  cfg.badgeBg,
                  cfg.badgeText,
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <BilingualText tKey={cfg.roleKey} bothLayout="inline" />
              </span>
              <Link
                href={backHref}
                className="inline-flex items-center gap-1 text-xs font-semibold text-fg-secondary hover:text-brand"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <BilingualText tKey={backLabelKey} bothLayout="primary-only" />
              </Link>
            </div>

            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
