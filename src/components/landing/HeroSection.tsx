"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { buttonClasses } from "@/components/ui";
import { HeroImageGallery } from "./HeroImageGallery";
import { ServiceSearch } from "./ServiceSearch";

/**
 * Phase 03 Premium Editorial Hero Section (52/48 desktop split).
 * Animates complete bilingual text blocks smoothly (~1.2s total) without ever
 * splitting Bengali conjunct characters or delaying user interaction.
 */
export function HeroSection() {
  const { mode } = useLanguage();
  const prefersReduced = useReducedMotion();

  const handleScrollToHowItWorks = (
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    const target = document.getElementById("how-it-works");
    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      aria-label="NearFix Sylhet Home Services"
      className="relative overflow-x-clip border-b border-border-subtle bg-canvas"
    >
      <div className="nf-container relative py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT SIDE (~52% = 6.5 cols approximated via 6/12 + spacious right 6/12, or 7/5 on xl) */}
          <div className="lg:col-span-6 xl:col-span-6">
            {/* Location Badge */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0.92, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-fg-secondary"
            >
              <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              <BilingualText
                tKey="landing.heroLocationBadge"
                bothLayout="inline"
              />
            </motion.div>

            {/* Editorial Serif H1 (Complete line blocks, zero Bengali character splitting) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0.94, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5"
            >
              <h1
                lang={mode === "bn" ? "bn" : "en"}
                className="font-display text-[32px] font-medium leading-[1.14] tracking-[-0.02em] text-fg-primary sm:text-[40px] lg:text-[44px]"
              >
                {mode === "bn" ? (
                  <>
                    <span className="block leading-[1.22]">আপনার ঘর।</span>
                    <span className="block leading-[1.22] text-brand">
                      আমাদের দক্ষতা।
                    </span>
                  </>
                ) : (
                  <>
                    <span className="block">Your Home.</span>
                    <span className="block text-brand">Our Expertise.</span>
                  </>
                )}
              </h1>

              {mode === "both" ? (
                <p
                  lang="bn"
                  className="font-display mt-2.5 text-xl font-medium leading-snug text-fg-secondary sm:text-2xl"
                >
                  আপনার ঘর।{" "}
                  <span className="text-brand-ink">আমাদের দক্ষতা।</span>
                </p>
              ) : null}
            </motion.div>

            {/* Supporting Description — 0.35s */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0.9, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-[56ch]"
            >
              <BilingualText
                as="p"
                tKey="landing.heroDescription"
                bothLayout="stacked"
                className="text-base leading-relaxed text-fg-secondary sm:text-[17px]"
                bnClassName="mt-1.5 text-sm leading-relaxed text-fg-muted sm:text-[15px]"
              />
            </motion.div>

            {/* Smart Multilingual Service Search — 0.45s */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0.92, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6"
            >
              <ServiceSearch />
            </motion.div>

            {/* Primary & Secondary CTAs — 0.55s */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0.92, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/services"
                className={buttonClasses({ size: "lg", className: "min-h-12 px-6" })}
              >
                <BilingualText
                  tKey="landing.heroPrimaryCta"
                  bothLayout="inline"
                />
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="#how-it-works"
                onClick={handleScrollToHowItWorks}
                className={buttonClasses({
                  variant: "outline",
                  size: "lg",
                  className: "min-h-12 px-5",
                })}
              >
                <BilingualText
                  tKey="landing.heroSecondaryCta"
                  bothLayout="inline"
                />
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT SIDE (~48%) — Real Human Editorial Photography Composition */}
          <div className="lg:col-span-6 xl:col-span-6">
            <HeroImageGallery />
          </div>
        </div>
      </div>
    </section>
  );
}
