"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Lock,
  ShieldCheck,
  UserRound,
  Wrench,
} from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";

export interface RoleSelectionViewProps {
  mode: "login" | "register";
  nextPath?: string | null;
}

interface RoleCardDef {
  id: "customer" | "provider" | "admin";
  icon: React.ElementType;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  href: string;
  accentBg: string;
  accentText: string;
  hoverBorder: string;
  ctaKey: TranslationKey;
  badgeKey?: TranslationKey;
}

export function RoleSelectionView({ mode, nextPath }: RoleSelectionViewProps) {
  const prefersReduced = useReducedMotion();
  const nextQuery = nextPath ? `?next=${encodeURIComponent(nextPath)}` : "";

  const cards: RoleCardDef[] = [
    {
      id: "customer",
      icon: UserRound,
      titleKey: "auth.customer",
      descKey: "auth.customerRoleDesc",
      href:
        mode === "login"
          ? `/login/customer${nextQuery}`
          : `/register/customer${nextQuery}`,
      accentBg:
        "bg-gradient-to-br from-[#123B67] via-[#2D6CDF] to-[#38BDF8] shadow-[0_6px_16px_rgba(45,108,223,0.28)]",
      accentText: "text-role-customer-fg",
      hoverBorder: "hover:border-brand focus-visible:border-brand",
      ctaKey: mode === "login" ? "auth.login" : "auth.createAccount",
    },
    {
      id: "provider",
      icon: Wrench,
      titleKey: "auth.serviceProvider",
      descKey: "auth.providerRoleDesc",
      href:
        mode === "login"
          ? `/login/provider${nextQuery}`
          : "/register/provider",
      accentBg:
        "bg-gradient-to-br from-[#047857] via-[#10B981] to-[#14B8A6] shadow-[0_6px_16px_rgba(16,185,129,0.28)]",
      accentText: "text-role-provider-fg",
      hoverBorder:
        "hover:border-accent-emerald focus-visible:border-accent-emerald",
      ctaKey: mode === "login" ? "auth.login" : "auth.becomeProfessional",
    },
    {
      id: "admin",
      icon: ShieldCheck,
      titleKey: "auth.administrator",
      descKey: "auth.adminRoleDesc",
      href:
        mode === "login"
          ? `/login/admin${nextQuery}`
          : "/admin/accept-invitation",
      accentBg:
        "bg-gradient-to-br from-[#123B67] via-[#5B21B6] to-[#8B5CF6] shadow-[0_6px_16px_rgba(139,92,246,0.26)]",
      accentText: "text-role-admin-fg",
      hoverBorder:
        "hover:border-accent-lavender focus-visible:border-accent-lavender",
      ctaKey:
        mode === "login" ? "auth.login" : "auth.invitationRequired",
      badgeKey: mode === "register" ? "auth.invitationRequired" : undefined,
    },
  ];

  return (
    <div className="min-h-screen bg-canvas">
      {/* Top Bar */}
      <header className="border-b border-border-subtle bg-surface/90 backdrop-blur-sm">
        <div className="nf-container flex h-16 items-center justify-between gap-4">
          <Link href="/" aria-label="NearFix Home">
            <BrandLogo variant="compact" />
          </Link>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeSwitcher variant="compact" />
          </div>
        </div>
      </header>

      <main className="nf-container py-12 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-fg-secondary transition-colors hover:text-brand"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <BilingualText tKey="auth.backToHome" bothLayout="inline" />
          </Link>

          <div className="mt-6 text-center">
            <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-brand-border bg-brand-wash px-3 py-1 text-xs font-semibold text-brand-ink">
              <BilingualText
                tKey={mode === "login" ? "auth.login" : "auth.createAccount"}
                bothLayout="inline"
              />
            </span>

            <BilingualText
              as="h1"
              tKey="auth.welcomeToNearfix"
              bothLayout="stacked"
              className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-fg-primary sm:text-4xl"
              bnClassName="mt-1.5 text-xl font-bold text-fg-secondary sm:text-2xl"
            />

            <BilingualText
              as="p"
              tKey="auth.chooseHowToContinue"
              bothLayout="stacked"
              className="mt-3 text-base text-fg-secondary"
              bnClassName="mt-1 text-sm text-fg-muted"
            />
          </div>

          {/* 3 Interactive Role Cards */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {cards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.id}
                  initial={prefersReduced ? false : { opacity: 0.9, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.36,
                    delay: prefersReduced ? 0 : idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={card.href}
                    className={cn(
                      "group flex h-full flex-col justify-between rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6 shadow-[var(--shadow-sm)] transition-all duration-250",
                      "hover:-translate-y-1 hover:shadow-[var(--shadow-md)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
                      card.hoverBorder,
                    )}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={cn(
                            "inline-flex h-12 w-12 items-center justify-center rounded-[13px] text-white transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3",
                            card.accentBg,
                          )}
                        >
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        {card.badgeKey ? (
                          <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-violet-300/70 bg-[#F5F3FF] px-2 py-0.5 text-[11px] font-semibold text-[#6D28D9] dark:border-violet-800 dark:bg-violet-950/70 dark:text-violet-300">
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            <BilingualText
                              tKey={card.badgeKey}
                              bothLayout="primary-only"
                            />
                          </span>
                        ) : null}
                      </div>

                      <BilingualText
                        as="h2"
                        tKey={card.titleKey}
                        bothLayout="stacked"
                        className="mt-5 text-xl font-bold text-fg-primary"
                        bnClassName="mt-0.5 text-sm font-semibold text-fg-secondary"
                      />

                      <BilingualText
                        as="p"
                        tKey={card.descKey}
                        bothLayout="stacked"
                        className="mt-2 text-sm leading-relaxed text-fg-secondary"
                        bnClassName="mt-1 text-xs leading-relaxed text-fg-muted"
                      />

                      {card.id === "admin" && mode === "register" ? (
                        <p className="mt-3 rounded-[var(--radius-md)] bg-subtle px-3 py-2 text-xs text-fg-muted">
                          <BilingualText
                            tKey="auth.adminInviteOnlyNote"
                            bothLayout="primary-only"
                          />
                        </p>
                      ) : null}
                    </div>

                    <div
                      className={cn(
                        "mt-6 flex items-center justify-between border-t border-border-subtle pt-4 text-sm font-semibold",
                        card.accentText,
                      )}
                    >
                      <BilingualText tKey={card.ctaKey} bothLayout="inline" />
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Toggle between Login and Register */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-fg-secondary">
            {mode === "login" ? (
              <Link
                href={`/register${nextQuery}`}
                className="font-semibold text-brand hover:underline"
              >
                <BilingualText tKey="auth.createAccount" bothLayout="inline" />
              </Link>
            ) : (
              <Link
                href={`/login${nextQuery}`}
                className="font-semibold text-brand hover:underline"
              >
                <BilingualText tKey="auth.login" bothLayout="inline" />
              </Link>
            )}
            <span aria-hidden="true" className="text-border-strong">
              ·
            </span>
            <Link
              href="/services"
              className="text-fg-muted transition-colors hover:text-fg-primary hover:underline"
            >
              <BilingualText tKey="auth.browseAsGuest" bothLayout="inline" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
