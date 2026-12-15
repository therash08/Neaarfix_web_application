"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Sparkles, Wind, Zap } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { ServiceImage } from "@/components/shared/ServiceImage";

/**
 * Editorial 3-photo asymmetric hero gallery showcasing real technicians
 * performing household electrical, AC servicing, and home cleaning work.
 */
export function HeroImageGallery() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[580px] lg:max-w-none">
      {/* Restrained geometric NearFix brand backdrop */}
      <div
        aria-hidden="true"
        className="nearfix-dot-pattern pointer-events-none absolute -right-4 -top-4 -z-10 h-44 w-44 rounded-[var(--radius-xl)] opacity-80 sm:h-56 sm:w-56"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 -left-4 -z-10 h-32 w-32 rounded-[var(--radius-xl)] bg-brand-subtle/60 dark:bg-brand-subtle/40 sm:h-40 sm:w-40"
      />

      {/* Asymmetric Photography Grid: Dominant main image + 2 complementary photos */}
      <div className="grid grid-cols-12 gap-3 sm:gap-4">
        {/* Dominant Main Photograph — Real Electrician */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0.9, y: 16, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.52, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative col-span-12 overflow-hidden rounded-[var(--radius-xl)] border border-border-subtle/80 bg-subtle shadow-[var(--shadow-lg)] sm:col-span-12"
        >
          <div className="relative aspect-[16/10] w-full sm:aspect-[16/10]">
            <ServiceImage
              assetKey="heroElectrician"
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              objectPosition="52% 22%"
              className="transition-transform duration-500 ease-out hover:scale-[1.02]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2.5 sm:bottom-4 sm:left-4">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[#FEF3C7] text-[#B45309] shadow-xs">
                <Zap className="h-4 w-4" aria-hidden="true" />
              </span>
              <BilingualText
                tKey="landing.heroPhotoCaptionMain"
                bothLayout="stacked"
                className="text-xs font-semibold text-white sm:text-sm"
                bnClassName="text-[11px] font-normal text-slate-200"
              />
            </div>
          </div>
        </motion.div>

        {/* Secondary Photo 1 — Real AC Servicing Technician */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0.9, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative col-span-6 overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle/80 bg-subtle shadow-[var(--shadow-md)]"
        >
          <div className="relative aspect-[4/3] w-full">
            <ServiceImage
              assetKey="serviceAc"
              sizes="(max-width: 1024px) 50vw, 24vw"
              objectPosition="20% 22%"
              className="transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center gap-2">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[#E0F2FE] text-[#0369A1]">
                <Wind className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <BilingualText
                tKey="landing.heroPhotoCaptionAc"
                bothLayout="stacked"
                className="text-xs font-semibold text-white"
                bnClassName="text-[11px] font-normal text-slate-200"
              />
            </div>
          </div>
        </motion.div>

        {/* Secondary Photo 2 — Real Home Cleaning Specialist */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0.9, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="relative col-span-6 overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle/80 bg-subtle shadow-[var(--shadow-md)] sm:translate-y-2.5"
        >
          <div className="relative aspect-[4/3] w-full">
            <ServiceImage
              assetKey="serviceHomeCleaning"
              sizes="(max-width: 1024px) 50vw, 24vw"
              objectPosition="36% 22%"
              className="transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center gap-2">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[#D1FAE5] text-[#047857]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <BilingualText
                tKey="landing.heroPhotoCaptionClean"
                bothLayout="stacked"
                className="text-xs font-semibold text-white"
                bnClassName="text-[11px] font-normal text-slate-200"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
