"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { MapPin } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { MEDIA_REGISTRY } from "@/data/media-registry";
import { cn } from "@/lib/cn";
import { ServiceSearch } from "./ServiceSearch";
import {
  WELCOME_SPLASH_REVEAL_EVENT,
  WELCOME_SPLASH_SESSION_KEY,
} from "./WelcomeSplash";

const HERO_PHOTO = MEDIA_REGISTRY.heroElectrician;

const POPULAR_SEARCH_SHORTCUTS: ReadonlyArray<{
  id: string;
  query: string;
  en: string;
  bn: string;
}> = [
  { id: "ac", query: "AC servicing", en: "AC repair", bn: "এসি সার্ভিসিং" },
  { id: "fan", query: "fan repair", en: "Fan repair", bn: "ফ্যান মেরামত" },
  { id: "tap", query: "water tap", en: "Water tap", bn: "পানির কল" },
  {
    id: "bath",
    query: "bathroom cleaning",
    en: "Bathroom cleaning",
    bn: "বাথরুম পরিষ্কার",
  },
];

/**
 * Phase 1 Compact Warm Hero Section.
 * Balanced two-column split keeping the service categories visible early:
 * - Left: Location indicator, Lora / Noto Serif Bengali H1, description,
 *   single primary search bar, and popular search shortcut links.
 * - Right: Authentic residential technician photograph with subtle reveal.
 */
export function HeroSection() {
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

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      aria-label={t("landing.heroHeadline")}
      className="border-b border-border-subtle bg-canvas"
    >
      <div className="nf-container py-7 sm:py-9 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Location, H1, Description, Search & Popular Shortcuts */}
          <div className="lg:col-span-6">
            <motion.p
              lang={mode}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={
                revealReady || prefersReduced
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 8 }
              }
              transition={{ duration: 0.35, ease }}
              className={cn(
                "inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy dark:text-brand-ink",
                mode === "en" ? "tracking-[0.02em]" : "font-bangla text-[13px]",
              )}
            >
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>{t("landing.heroLocationBadge")}</span>
            </motion.p>

            {/* Single Semantic H1 — animates whole lines to preserve Bengali shaping */}
            <motion.h1
              lang={mode}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={
                revealReady || prefersReduced
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 14 }
              }
              transition={{ duration: 0.5, ease }}
              className={cn(
                "font-display mt-3 font-semibold text-fg-primary",
                mode === "bn"
                  ? "text-[34px] leading-[1.24] sm:text-[44px] lg:text-[52px]"
                  : "text-[34px] leading-[1.09] tracking-[-0.022em] sm:text-[46px] lg:text-[56px]",
              )}
            >
              <span className="block">{t("landing.heroHeadlineLine1")}</span>
              <span className="block text-brand">
                {t("landing.heroHeadlineLine2")}
              </span>
            </motion.h1>

            <motion.p
              lang={mode}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={
                revealReady || prefersReduced
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 10 }
              }
              transition={{
                duration: 0.42,
                delay: prefersReduced ? 0 : 0.1,
                ease,
              }}
              className={cn(
                "mt-3.5 max-w-[46ch] text-[15px] leading-relaxed text-fg-secondary sm:text-[16.5px]",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("landing.heroDescription")}
            </motion.p>

            {/* Primary Search Bar */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={
                revealReady || prefersReduced
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 10 }
              }
              transition={{
                duration: 0.42,
                delay: prefersReduced ? 0 : 0.18,
                ease,
              }}
              className="mt-5"
            >
              <ServiceSearch />

              {/* Popular Search Shortcuts */}
              <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs">
                <span
                  lang={mode}
                  className={cn(
                    "font-medium text-fg-muted",
                    mode === "bn" && "font-bangla text-[12.5px]",
                  )}
                >
                  {t("landing.heroShortcutsLabel")}
                </span>
                {POPULAR_SEARCH_SHORTCUTS.map((chip) => (
                  <Link
                    key={chip.id}
                    href={`/search?q=${encodeURIComponent(chip.query)}`}
                    lang={mode}
                    className={cn(
                      "rounded-full border border-border-subtle bg-surface px-2.5 py-1 font-medium text-fg-secondary transition-colors duration-150 hover:border-brand-border hover:bg-pastel-blue hover:text-brand-navy dark:hover:text-brand-ink",
                      mode === "bn" && "font-bangla text-[12.5px]",
                    )}
                  >
                    {mode === "bn" ? chip.bn : chip.en}
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Compact Authentic Technician Photograph */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
            animate={
              revealReady || prefersReduced
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.97 }
            }
            transition={{ duration: 0.6, ease }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto h-[196px] w-full overflow-hidden rounded-[18px] border border-surface bg-subtle shadow-[var(--shadow-sm)] ring-1 ring-border-subtle sm:h-[268px] lg:ml-auto lg:mr-0 lg:h-[330px] lg:max-w-[540px]">
              <Image
                src={HERO_PHOTO.localPath}
                alt={mode === "bn" ? HERO_PHOTO.altBn : HERO_PHOTO.altEn}
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 540px"
                style={{ objectPosition: HERO_PHOTO.objectPosition }}
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
