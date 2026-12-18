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

const HERO_PHOTO = MEDIA_REGISTRY.heroElectrician;

/**
 * Redesign Phase R03 — Warm Editorial Hero Section.
 * Balanced 52/48 desktop split, single semantic H1 in Lora / Noto Serif Bengali,
 * integrated service search, and one clean rectangular real photograph.
 */
export function HeroSection() {
  const { mode, t } = useLanguage();
  const prefersReduced = useReducedMotion();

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

  return (
    <section
      aria-label={t("landing.heroHeadline")}
      className="border-b border-border-subtle bg-canvas"
    >
      <div className="nf-container py-9 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN (~52%): Location, H1, Supporting Text, Search, Actions */}
          <div className="lg:col-span-6">
            {/* Subtle Location Label */}
            <p
              lang={mode}
              className={cn(
                "inline-flex items-center gap-1.5 text-xs font-medium text-brand",
                mode === "en"
                  ? "uppercase tracking-[0.09em]"
                  : "font-bangla text-[13px]",
              )}
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t("landing.heroLocationBadge")}</span>
            </p>

            {/* Single Semantic H1 */}
            <motion.h1
              lang={mode}
              initial={prefersReduced ? false : { opacity: 0.92, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "font-display mt-3.5 font-medium text-fg-primary",
                mode === "bn"
                  ? "text-[32px] leading-[1.26] sm:text-[40px] lg:text-[48px]"
                  : "text-[32px] leading-[1.14] tracking-[-0.02em] sm:text-[42px] lg:text-[50px]",
              )}
            >
              {t("landing.heroHeadline")}
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              lang={mode}
              initial={prefersReduced ? false : { opacity: 0.94, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: prefersReduced ? 0 : 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "mt-4 max-w-[48ch] text-[15px] leading-relaxed text-fg-secondary sm:text-base",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("landing.heroDescription")}
            </motion.p>

            {/* Compact Integrated Service Search */}
            <div className="mt-6">
              <ServiceSearch />
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/services"
                lang={mode}
                className={buttonClasses({
                  variant: "primary",
                  size: "md",
                  className: cn("px-5", mode === "bn" && "font-bangla"),
                })}
              >
                <span>{t("landing.heroPrimaryCta")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="#account-types"
                onClick={handleScrollToAccountTypes}
                lang={mode}
                className={buttonClasses({
                  variant: "outline",
                  size: "md",
                  className: cn("px-4", mode === "bn" && "font-bangla"),
                })}
              >
                <span>{t("landing.heroSecondaryCta")}</span>
                <ArrowDown className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN (~48%): One Genuine Rectangular Photograph */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0.94, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-[215px] w-full overflow-hidden rounded-[12px] border border-border-subtle bg-subtle sm:h-[300px] lg:ml-auto lg:h-[360px] lg:max-w-[520px]">
              <Image
                src={HERO_PHOTO.localPath}
                alt={mode === "bn" ? HERO_PHOTO.altBn : HERO_PHOTO.altEn}
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 520px"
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
