"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  ShieldCheck,
  Sparkles,
  UserRound,
  Wrench,
} from "lucide-react";
import { useAuth, type DemoSwitchTarget } from "@/components/auth/auth-provider";
import { BrandLogo } from "@/components/brand/brand-logo";
import { useLanguage } from "@/components/i18n/language-provider";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { cn } from "@/lib/cn";

export interface RoleSelectionViewProps {
  mode: "login" | "register";
  nextPath?: string | null;
}

interface RoleCardDef {
  id: "customer" | "provider" | "admin";
  demoTarget: DemoSwitchTarget;
  icon: React.ElementType;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
  primaryHref: string;
  primaryEn: string;
  primaryBn: string;
  secondaryHref?: string;
  secondaryEn?: string;
  secondaryBn?: string;
  demoCtaEn: string;
  demoCtaBn: string;
  iconWrapClass: string;
  cardHoverClass: string;
  demoBtnClass: string;
}

export function RoleSelectionView({ mode, nextPath }: RoleSelectionViewProps) {
  const prefersReduced = useReducedMotion();
  const { mode: lang, pick } = useLanguage();
  const { capabilities, switchDemoRole } = useAuth();
  const [busyRole, setBusyRole] = React.useState<string | null>(null);
  const [demoError, setDemoError] = React.useState<string | null>(null);

  const nextQuery = nextPath ? `?next=${encodeURIComponent(nextPath)}` : "";

  const handleTryDemo = async (roleId: string, target: DemoSwitchTarget) => {
    if (busyRole) return;
    setDemoError(null);
    setBusyRole(roleId);
    const res = await switchDemoRole(target, nextPath ?? undefined);
    if (!res.ok) {
      setDemoError(res.error ?? pick("Demo sign-in unavailable.", "ডেমো লগইন উপলব্ধ নয়।"));
      setBusyRole(null);
    }
  };

  const cards: RoleCardDef[] = [
    {
      id: "customer",
      demoTarget: "customer",
      icon: UserRound,
      titleEn: "Customer",
      titleBn: "গ্রাহক",
      descEn: "Book and manage home services across Sylhet.",
      descBn: "সিলেটে হোম সার্ভিস বুক ও পরিচালনা করুন।",
      primaryHref:
        mode === "login"
          ? `/login/customer${nextQuery}`
          : `/register/customer${nextQuery}`,
      primaryEn: mode === "login" ? "Sign In" : "Create Account",
      primaryBn: mode === "login" ? "সাইন ইন" : "অ্যাকাউন্ট তৈরি করুন",
      secondaryHref: mode === "login" ? `/register/customer${nextQuery}` : `/login/customer${nextQuery}`,
      secondaryEn: mode === "login" ? "Create Account" : "Sign In",
      secondaryBn: mode === "login" ? "অ্যাকাউন্ট তৈরি করুন" : "সাইন ইন",
      demoCtaEn: "Try Customer Demo",
      demoCtaBn: "গ্রাহক ডেমো দেখুন",
      iconWrapClass: "bg-pastel-blue text-brand-button dark:bg-brand-wash/40 dark:text-brand-ink",
      cardHoverClass: "hover:border-brand-border",
      demoBtnClass:
        "bg-brand-button text-on-brand hover:bg-brand-button-hover",
    },
    {
      id: "provider",
      demoTarget: "provider",
      icon: Wrench,
      titleEn: "Service Provider",
      titleBn: "সেবাদাতা",
      descEn: "Manage jobs, schedule, availability, and earnings.",
      descBn: "কাজ, সময়সূচি, প্রাপ্যতা ও আয় পরিচালনা করুন।",
      primaryHref:
        mode === "login"
          ? `/login/provider${nextQuery}`
          : "/register/provider",
      primaryEn: mode === "login" ? "Sign In" : "Create Provider Account",
      primaryBn: mode === "login" ? "সাইন ইন" : "সেবাদাতা হিসেবে যোগ দিন",
      secondaryHref: mode === "login" ? "/register/provider" : `/login/provider${nextQuery}`,
      secondaryEn: mode === "login" ? "Create Provider Account" : "Sign In",
      secondaryBn: mode === "login" ? "সেবাদাতা আবেদন" : "সাইন ইন",
      demoCtaEn: "Try Provider Demo",
      demoCtaBn: "সেবাদাতা ডেমো দেখুন",
      iconWrapClass: "bg-powder-blue text-brand-indigo dark:bg-powder-blue dark:text-brand-periwinkle",
      cardHoverClass: "hover:border-brand-periwinkle dark:hover:border-brand-periwinkle",
      demoBtnClass:
        "bg-[#37307D] text-white hover:bg-[#4A3FA3] dark:bg-[#A8B5F3] dark:text-[#1A1A1A] dark:hover:bg-[#C1CAFA]",
    },
    {
      id: "admin",
      demoTarget: "admin",
      icon: ShieldCheck,
      titleEn: "Admin",
      titleBn: "প্রশাসক",
      descEn: "Manage bookings, providers, catalog, and operations.",
      descBn: "বুকিং, সেবাদাতা, ক্যাটালগ ও প্ল্যাটফর্ম পরিচালনা করুন।",
      primaryHref: `/login/admin${nextQuery}`,
      primaryEn: "Admin Sign In",
      primaryBn: "অ্যাডমিন সাইন ইন",
      demoCtaEn: "Try Admin Demo",
      demoCtaBn: "অ্যাডমিন ডেমো দেখুন",
      iconWrapClass: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300",
      cardHoverClass: "hover:border-indigo-300 dark:hover:border-indigo-700",
      demoBtnClass:
        "bg-indigo-700 text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500",
    },
  ];

  return (
    <div className="min-h-screen bg-canvas">
      {/* Top Bar */}
      <header className="border-b border-border-subtle bg-surface/92 backdrop-blur-sm">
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

      <main className="nf-container py-10 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-fg-secondary transition-colors hover:text-brand-button dark:hover:text-brand-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span lang={lang} className={cn(lang === "bn" && "font-bangla")}>
                {pick("Continue browsing services", "সেবা ব্রাউজ করতে থাকুন")}
              </span>
            </Link>

            {capabilities.demoMode ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-pastel-blue/50 px-2.5 py-1 text-[11px] font-semibold text-brand-button dark:bg-brand-wash/35 dark:text-brand-ink">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {pick("Demo Mode · Local Synthetic Data", "ডেমো মোড · লোকাল নমুনা ডেটা")}
              </span>
            ) : null}
          </div>

          <div className="mt-8 text-center">
            <h1
              lang={lang}
              className={cn(
                "font-display text-3xl font-semibold tracking-tight text-fg-primary sm:text-4xl",
                lang === "bn" && "font-bangla",
              )}
            >
              {pick("Welcome to NearFix", "NearFix-এ স্বাগতম")}
            </h1>
            <p
              lang={lang}
              className={cn(
                "mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-fg-secondary sm:text-base",
                lang === "bn" && "font-bangla",
              )}
            >
              {pick(
                "Choose how you want to continue.",
                "আপনি কীভাবে এগিয়ে যেতে চান তা নির্বাচন করুন।",
              )}
            </p>
          </div>

          {demoError ? (
            <p
              role="alert"
              className="mx-auto mt-5 max-w-md rounded-[10px] border border-danger-border bg-danger-bg px-4 py-2.5 text-center text-xs font-medium text-danger-fg"
            >
              {demoError}
            </p>
          ) : null}

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {cards.map((card, idx) => {
              const Icon = card.icon;
              const isBusy = busyRole === card.id;
              return (
                <motion.section
                  key={card.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: prefersReduced ? 0 : idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "flex flex-col rounded-[16px] border border-border-subtle bg-surface p-5 shadow-[var(--shadow-xs)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-md)] motion-reduce:hover:translate-y-0",
                    card.cardHoverClass,
                  )}
                >
                  <div
                    className={cn(
                      "inline-flex h-12 w-12 items-center justify-center rounded-[12px]",
                      card.iconWrapClass,
                    )}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h2
                    lang={lang}
                    className={cn(
                      "mt-4 font-display text-xl font-semibold text-fg-primary",
                      lang === "bn" && "font-bangla",
                    )}
                  >
                    {lang === "bn" ? card.titleBn : card.titleEn}
                  </h2>

                  <p
                    lang={lang}
                    className={cn(
                      "mt-1.5 flex-1 text-sm leading-relaxed text-fg-secondary",
                      lang === "bn" && "font-bangla",
                    )}
                  >
                    {lang === "bn" ? card.descBn : card.descEn}
                  </p>

                  <div className="mt-5 space-y-2">
                    {capabilities.demoMode ? (
                      <button
                        type="button"
                        disabled={Boolean(busyRole)}
                        onClick={() => void handleTryDemo(card.id, card.demoTarget)}
                        className={cn(
                          "inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] px-4 text-sm font-semibold shadow-[var(--shadow-xs)] transition-[transform,background-color,opacity] duration-150 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60",
                          card.demoBtnClass,
                          lang === "bn" && "font-bangla",
                        )}
                      >
                        {isBusy ? (
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Sparkles className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>{lang === "bn" ? card.demoCtaBn : card.demoCtaEn}</span>
                      </button>
                    ) : null}

                    <Link
                      href={card.primaryHref}
                      className={cn(
                        "inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-[10px] border border-border-default bg-canvas px-3 text-xs font-semibold text-fg-primary transition-colors hover:border-border-strong hover:bg-subtle",
                        lang === "bn" && "font-bangla",
                      )}
                    >
                      <span>{lang === "bn" ? card.primaryBn : card.primaryEn}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {card.secondaryHref ? (
                      <Link
                        href={card.secondaryHref}
                        className={cn(
                          "block py-1 text-center text-xs font-medium text-fg-secondary transition-colors hover:text-brand-button dark:hover:text-brand-ink",
                          lang === "bn" && "font-bangla",
                        )}
                      >
                        {lang === "bn" ? card.secondaryBn : card.secondaryEn}
                      </Link>
                    ) : (
                      <p className="py-1 text-center text-[11px] text-fg-muted">
                        {pick("No public admin signup", "পাবলিক অ্যাডমিন সাইনআপ নেই")}
                      </p>
                    )}
                  </div>
                </motion.section>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
