"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Sparkles } from "lucide-react";
import {
  AbstractWaveBackdrop,
  BorderBeam,
  ShimmerLinkButton,
} from "@/components/creative";
import { useLanguage } from "@/components/i18n/language-provider";
import { MEDIA_REGISTRY } from "@/data/media-registry";
import { cn } from "@/lib/cn";
import { MOTION_EASE } from "@/lib/motion/tokens";

const AC_PHOTO = MEDIA_REGISTRY.serviceAc;

/**
 * Phase 02 Creative Editorial Promotional Banner.
 * Deep Indigo (#37307D) -> Primary Violet (#6C3ED6) bento spotlight featuring
 * Haikei-inspired layered SVG waves, subtle BorderBeam, Shimmer CTA, and framed photo.
 */
export function PromoBanner() {
  const { mode, t, pick } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="promo-ac-heading"
      className="border-b border-border-subtle bg-canvas py-10 sm:py-13"
    >
      <div className="nf-container">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: MOTION_EASE.out }}
          className="group relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[20px] border border-white/15 p-6 text-white shadow-[var(--shadow-lg)] sm:p-8 lg:grid-cols-12 lg:gap-9 lg:p-11"
          style={{ background: "var(--grad-indigo-editorial)" }}
        >
          {/* Haikei-inspired Layered Organic Waves & Subtle Border Beam */}
          <AbstractWaveBackdrop tone="indigo" />
          <BorderBeam />

          <div className="relative z-10 lg:col-span-7">
            <span
              lang={mode}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-3 py-1 text-xs font-semibold text-[#E4D9FA] backdrop-blur-xs",
                mode === "bn" && "font-bangla",
              )}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#A8B5F3]" aria-hidden="true" />
              <span>
                {pick("Sylhet Seasonal Care", "সিলেটের মৌসুমি যত্ন")}
              </span>
            </span>

            <h2
              id="promo-ac-heading"
              lang={mode}
              className={cn(
                "nf-h2 mt-3.5 text-white",
                mode === "bn" && "leading-[1.3]",
              )}
            >
              {t("landing.promoAcTitle")}
            </h2>
            <p
              lang={mode}
              className={cn(
                "mt-2.5 max-w-[50ch] text-[15px] leading-relaxed text-[#E4D9FA]/92 sm:text-[16px]",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("landing.promoAcDesc")}
            </p>
            <div className="mt-6">
              <ShimmerLinkButton
                href="/services/category/ac-repair"
                tone="pearl"
                lang={mode}
                className={cn(mode === "bn" && "font-bangla")}
              >
                {t("landing.promoAcCta")}
              </ShimmerLinkButton>
            </div>
          </div>

          <div className="relative z-10 lg:col-span-5">
            <div className="relative h-[176px] w-full overflow-hidden rounded-[16px] border border-white/20 bg-[#241F57] shadow-[var(--shadow-md)] sm:h-[214px]">
              <Image
                src={AC_PHOTO.localPath}
                alt={mode === "bn" ? AC_PHOTO.altBn : AC_PHOTO.altEn}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 42vw"
                style={{ objectPosition: AC_PHOTO.objectPosition }}
                className="object-cover transition-transform duration-300 ease-[var(--ease-tactile)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
