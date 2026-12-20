"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CalendarCheck,
  Droplets,
  Sparkles,
  UtensilsCrossed,
  Wind,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { MEDIA_REGISTRY, type MediaAssetKey } from "@/data/media-registry";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";
import {
  WELCOME_SPLASH_REVEAL_EVENT,
  WELCOME_SPLASH_SESSION_KEY,
} from "./WelcomeSplash";

interface WelcomeFeatureCard {
  id: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  href: string;
  mediaKey: MediaAssetKey;
  Icon: React.ElementType;
  tintBgClass: string;
  tintBorderClass: string;
  iconBgClass: string;
  topBarClass: string;
}

const FEATURE_CARDS: readonly WelcomeFeatureCard[] = [
  {
    id: "ac",
    titleKey: "landing.welcomeFeature1Title",
    descKey: "landing.welcomeFeature1Desc",
    href: "/services/category/ac-repair",
    mediaKey: "serviceAc",
    Icon: Wind,
    tintBgClass: "bg-accent-sky-bg/55 dark:bg-accent-sky-bg/40",
    tintBorderClass:
      "border-accent-sky-border hover:border-accent-sky-fg/50",
    iconBgClass: "bg-surface text-accent-sky-fg border-accent-sky-border",
    topBarClass: "bg-accent-sky",
  },
  {
    id: "electrical-fan",
    titleKey: "landing.welcomeFeature2Title",
    descKey: "landing.welcomeFeature2Desc",
    href: "/services/category/electrical",
    mediaKey: "serviceElectricalOutlet",
    Icon: Zap,
    tintBgClass: "bg-accent-amber-bg/60 dark:bg-accent-amber-bg/40",
    tintBorderClass:
      "border-accent-amber-border hover:border-accent-amber-fg/50",
    iconBgClass: "bg-surface text-accent-amber-fg border-accent-amber-border",
    topBarClass: "bg-accent-amber",
  },
  {
    id: "plumbing-bath",
    titleKey: "landing.welcomeFeature3Title",
    descKey: "landing.welcomeFeature3Desc",
    href: "/services/category/plumbing",
    mediaKey: "servicePlumbingSink",
    Icon: Droplets,
    tintBgClass: "bg-[#E6F9FC]/60 dark:bg-[#0A2B36]/60",
    tintBorderClass:
      "border-[#99E6F2] hover:border-[#0891B2] dark:border-[#1E5668]",
    iconBgClass:
      "bg-surface text-[#0E7490] border-[#A5F3FC] dark:text-[#67E8F9] dark:border-[#1E5668]",
    topBarClass: "bg-[#0891B2]",
  },
  {
    id: "cleaning",
    titleKey: "landing.welcomeFeature4Title",
    descKey: "landing.welcomeFeature4Desc",
    href: "/services/category/home-cleaning",
    mediaKey: "serviceHomeCleaning",
    Icon: Sparkles,
    tintBgClass: "bg-accent-emerald-bg/60 dark:bg-accent-emerald-bg/40",
    tintBorderClass:
      "border-accent-emerald-border hover:border-accent-emerald-fg/50",
    iconBgClass:
      "bg-surface text-accent-emerald-fg border-accent-emerald-border",
    topBarClass: "bg-accent-emerald",
  },
];

const QUICK_CAPABILITY_LINKS: ReadonlyArray<{
  id: string;
  labelKey: TranslationKey;
  href: string;
  Icon: React.ElementType;
  pillClass: string;
}> = [
  {
    id: "ac",
    labelKey: "landing.welcomeFeature1Title",
    href: "/services/category/ac-repair",
    Icon: Wind,
    pillClass:
      "border-accent-sky-border bg-accent-sky-bg/70 text-accent-sky-fg hover:bg-accent-sky-bg",
  },
  {
    id: "elec",
    labelKey: "landing.welcomeFeature2Title",
    href: "/services/category/fan-services",
    Icon: Zap,
    pillClass:
      "border-accent-amber-border bg-accent-amber-bg/75 text-accent-amber-fg hover:bg-accent-amber-bg",
  },
  {
    id: "plumbing",
    labelKey: "landing.welcomePillPlumbing",
    href: "/services/category/plumbing",
    Icon: Droplets,
    pillClass:
      "border-[#A5F3FC] bg-[#E6F9FC]/75 text-[#0E7490] hover:bg-[#CFFAFE] dark:border-[#1E5668] dark:bg-[#0A2B36]/60 dark:text-[#67E8F9]",
  },
  {
    id: "kitchen-bath",
    labelKey: "landing.welcomePillKitchenBath",
    href: "/services/category/bathroom",
    Icon: UtensilsCrossed,
    pillClass:
      "border-accent-coral-border bg-accent-coral-bg/70 text-accent-coral-fg hover:bg-accent-coral-bg",
  },
  {
    id: "clean",
    labelKey: "landing.welcomeFeature4Title",
    href: "/services/category/home-cleaning",
    Icon: Sparkles,
    pillClass:
      "border-accent-emerald-border bg-accent-emerald-bg/75 text-accent-emerald-fg hover:bg-accent-emerald-bg",
  },
  {
    id: "book",
    labelKey: "landing.welcomePillBooking",
    href: "/book",
    Icon: CalendarCheck,
    pillClass:
      "border-accent-lavender-border bg-accent-lavender-bg/75 text-accent-lavender-fg hover:bg-accent-lavender-bg",
  },
];

/**
 * Colourful compact welcome feature showcase using 4 genuine licensed photographs
 * (120px mobile / 148px desktop image height) and staggered entrance at ~650ms.
 */
export function WelcomeFeatureShowcase() {
  const { mode, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [revealReady, setRevealReady] = React.useState(true);

  React.useEffect(() => {
    if (prefersReduced) {
      setRevealReady(true);
      return;
    }

    let alreadySeen = false;
    try {
      alreadySeen =
        window.sessionStorage.getItem(WELCOME_SPLASH_SESSION_KEY) === "1";
    } catch {
      alreadySeen = true;
    }

    if (alreadySeen) {
      setRevealReady(true);
      return;
    }

    setRevealReady(false);
    const onReveal = () => setRevealReady(true);
    window.addEventListener(WELCOME_SPLASH_REVEAL_EVENT, onReveal, {
      once: true,
    });
    const fallbackTimer = window.setTimeout(() => setRevealReady(true), 3200);

    return () => {
      window.removeEventListener(WELCOME_SPLASH_REVEAL_EVENT, onReveal);
      window.clearTimeout(fallbackTimer);
    };
  }, [prefersReduced]);

  return (
    <section
      id="welcome-features"
      aria-labelledby="welcome-features-heading"
      className="border-b border-border-subtle bg-surface py-9 sm:py-12 lg:py-14"
    >
      <div className="nf-container">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2
              id="welcome-features-heading"
              lang={mode}
              className="nf-h2 text-fg-primary"
            >
              {t("landing.welcomeHighlightsTitle")}
            </h2>
            <p
              lang={mode}
              className={cn(
                "mt-1 text-sm text-fg-secondary sm:text-[15px]",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("landing.welcomeHighlightsSubtitle")}
            </p>
          </div>

          <Link
            href="/services"
            lang={mode}
            className={cn(
              "group inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors duration-150 hover:text-brand-hover hover:underline underline-offset-4",
              mode === "bn" && "font-bangla",
            )}
          >
            <span>{t("landing.categoriesViewAll")}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* 4 Colourful Real-Photography Feature Cards (120px mobile, 148px desktop) */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 min-[360px]:grid-cols-2 lg:mt-7 lg:grid-cols-4 lg:gap-5">
          {FEATURE_CARDS.map((card, index) => {
            const media = MEDIA_REGISTRY[card.mediaKey];
            const Icon = card.Icon;
            return (
              <motion.article
                key={card.id}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={
                  revealReady || prefersReduced
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 14 }
                }
                transition={{
                  duration: 0.4,
                  delay: prefersReduced ? 0 : 0.65 + index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-[14px] border shadow-[var(--shadow-xs)] transition-[border-color,transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]",
                  card.tintBgClass,
                  card.tintBorderClass,
                )}
              >
                <div
                  aria-hidden="true"
                  className={cn("h-1 w-full shrink-0", card.topBarClass)}
                />
                <Link
                  href={card.href}
                  className="relative block h-[120px] w-full shrink-0 overflow-hidden bg-subtle sm:h-[148px]"
                >
                  <Image
                    src={media.localPath}
                    alt={mode === "bn" ? media.altBn : media.altEn}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                    style={{ objectPosition: media.objectPosition }}
                    className="object-cover transition-transform duration-300 ease-[var(--ease-quiet)] group-hover:scale-[1.04]"
                  />
                  <span
                    className={cn(
                      "absolute bottom-2.5 left-2.5 inline-flex h-8 w-8 items-center justify-center rounded-[9px] border shadow-[var(--shadow-xs)] transition-transform duration-200 group-hover:scale-110",
                      card.iconBgClass,
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
                  <div>
                    <h3 className="font-display text-[15px] font-semibold leading-snug text-fg-primary transition-colors group-hover:text-brand sm:text-[17px]">
                      <Link href={card.href} lang={mode}>
                        {t(card.titleKey)}
                      </Link>
                    </h3>
                    <p
                      lang={mode}
                      className={cn(
                        "mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-fg-secondary sm:text-[13.5px]",
                        mode === "bn" && "font-bangla",
                      )}
                    >
                      {t(card.descKey)}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Colourful Capability Shortcut Pills */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {QUICK_CAPABILITY_LINKS.map(
            ({ id, labelKey, href, Icon, pillClass }) => (
              <Link
                key={id}
                href={href}
                lang={mode}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-xs)]",
                  pillClass,
                  mode === "bn" && "font-bangla text-[13px]",
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(labelKey)}</span>
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
