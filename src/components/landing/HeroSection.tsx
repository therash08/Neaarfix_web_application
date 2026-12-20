"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { buttonClasses } from "@/components/ui";
import { MEDIA_REGISTRY } from "@/data/media-registry";
import { cn } from "@/lib/cn";
import { ServiceSearch } from "./ServiceSearch";
import {
  WELCOME_SPLASH_REVEAL_EVENT,
  WELCOME_SPLASH_SESSION_KEY,
} from "./WelcomeSplash";

const HERO_PHOTO = MEDIA_REGISTRY.heroElectrician;

/**
 * Modern warm & colourful two-column welcome hero coordinated with the
 * 3.5s first-visit WelcomeSplash reveal event.
 *
 * Sequence (relative to splash release or immediate mount on repeat visits):
 * - 0ms: Welcome background visible
 * - 100ms: Location badge enters
 * - 200ms: Headline reveals cleanly (whole lines — never splitting Bengali chars)
 * - 350ms: Supporting description fades in
 * - 450ms: Genuine technician photograph reveals
 * - 550ms: Search bar and action buttons appear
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

  const handleScrollToAccountTypes = (
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    const target = document.getElementById("account-types");
    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      aria-label={t("landing.heroHeadline")}
      className="relative overflow-hidden border-b border-border-subtle bg-canvas"
    >
      {/* Subtle colourful warm ambient backdrop glows (zero neon) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full opacity-60 blur-3xl dark:opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(247,243,234,0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full opacity-65 blur-3xl dark:opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(245,158,11,0.18) 0%, rgba(247,243,234,0) 70%)",
        }}
      />

      <div className="nf-container relative z-10 py-10 sm:py-13 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Location badge, H1, description, search, actions */}
          <div className="lg:col-span-6">
            {/* Animated Location Badge (100ms) */}
            <motion.p
              lang={mode}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={
                revealReady || prefersReduced
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 10 }
              }
              transition={{ duration: 0.38, delay: prefersReduced ? 0 : 0.1, ease }}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border border-accent-sky-border bg-surface/95 px-3.5 py-1.5 text-xs font-semibold text-brand-navy shadow-[var(--shadow-xs)] dark:text-accent-sky-fg",
                mode === "en" ? "tracking-[0.02em]" : "font-bangla text-[13px]",
              )}
            >
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>{t("landing.heroLocationBadge")}</span>
            </motion.p>

            {/* Single Semantic H1 — animates whole lines to preserve Bengali shaping (200ms) */}
            <motion.h1
              lang={mode}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={
                revealReady || prefersReduced
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
              }
              transition={{ duration: 0.48, delay: prefersReduced ? 0 : 0.2, ease }}
              className={cn(
                "font-display mt-4 font-semibold text-fg-primary",
                mode === "bn"
                  ? "text-[33px] leading-[1.28] sm:text-[42px] lg:text-[50px]"
                  : "text-[34px] leading-[1.12] tracking-[-0.022em] sm:text-[44px] lg:text-[54px]",
              )}
            >
              <span className="block">{t("landing.heroHeadlineLine1")}</span>
              <span className="block bg-gradient-to-r from-brand-navy via-brand to-accent-sky-fg bg-clip-text text-transparent dark:from-brand-sky dark:via-brand dark:to-accent-lavender-fg">
                {t("landing.heroHeadlineLine2")}
              </span>
            </motion.h1>

            {/* Supporting Description (350ms) */}
            <motion.p
              lang={mode}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={
                revealReady || prefersReduced
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 12 }
              }
              transition={{ duration: 0.42, delay: prefersReduced ? 0 : 0.35, ease }}
              className={cn(
                "mt-4 max-w-[48ch] text-[15px] leading-relaxed text-fg-secondary sm:text-[16.5px]",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("landing.heroDescription")}
            </motion.p>

            {/* Search Bar & Primary/Secondary CTAs (550ms) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={
                revealReady || prefersReduced
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 14 }
              }
              transition={{ duration: 0.44, delay: prefersReduced ? 0 : 0.55, ease }}
            >
              <div className="mt-6">
                <ServiceSearch />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="/services"
                  lang={mode}
                  className={buttonClasses({
                    variant: "primary",
                    size: "lg",
                    className: cn(
                      "px-5 shadow-[0_6px_18px_rgba(45,108,223,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(45,108,223,0.34)]",
                      mode === "bn" && "font-bangla",
                    ),
                  })}
                  style={{ backgroundImage: "var(--gradient-brand)" }}
                >
                  <span>{t("landing.heroPrimaryCta")}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href="#account-types"
                  onClick={handleScrollToAccountTypes}
                  lang={mode}
                  className={buttonClasses({
                    variant: "outline",
                    size: "lg",
                    className: cn(
                      "px-4 shadow-[var(--shadow-xs)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-border hover:bg-brand-wash hover:text-brand-ink",
                      mode === "bn" && "font-bangla",
                    ),
                  })}
                >
                  <span>{t("landing.heroSecondaryCta")}</span>
                  <ArrowDown
                    className="h-3.5 w-3.5 text-brand transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Large Genuine Technician Photograph with Tasteful Coloured Backdrop (450ms) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={
              revealReady || prefersReduced
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: 0.54, delay: prefersReduced ? 0 : 0.45, ease }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto lg:ml-auto lg:mr-0 lg:max-w-[530px]">
              {/* Subtle layered sky-blue & amber background accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -right-3 h-24 w-24 rounded-[18px] bg-accent-sky-bg ring-1 ring-accent-sky-border sm:h-28 sm:w-28"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -left-3 h-24 w-24 rounded-[18px] bg-accent-amber-bg ring-1 ring-accent-amber-border sm:h-28 sm:w-28"
              />

              <div className="relative h-[230px] w-full overflow-hidden rounded-[18px] border border-surface bg-subtle shadow-[var(--shadow-md)] ring-1 ring-border-subtle sm:h-[320px] lg:h-[385px]">
                <Image
                  src={HERO_PHOTO.localPath}
                  alt={mode === "bn" ? HERO_PHOTO.altBn : HERO_PHOTO.altEn}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 530px"
                  style={{ objectPosition: HERO_PHOTO.objectPosition }}
                  className="object-cover transition-transform duration-500 ease-[var(--ease-quiet)] hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
