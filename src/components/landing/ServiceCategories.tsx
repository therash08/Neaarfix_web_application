"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Bug,
  Droplets,
  Hammer,
  Microwave,
  Paintbrush,
  Sparkles,
  Wind,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { getCategoryBySlug } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import type { ServiceCategorySlug } from "@/types/domain";

interface CircularCategoryItem {
  slug: ServiceCategorySlug;
  shortEn: string;
  shortBn: string;
  Icon: React.ElementType;
  circleClass: string;
}

/**
 * Exact Phase 1 circular colourful categories (order & pastel hues per design brief):
 * 1. AC Repair — Light blue / deep blue
 * 2. Plumbing — Mint / teal
 * 3. Electrical — Light yellow / amber
 * 4. Cleaning — Lavender / purple
 * 5. Painting — Peach / coral
 * 6. Carpentry — Soft orange / brown
 * 7. Appliances — Light cyan / blue
 * 8. Pest Control — Soft pink / dark rose
 */
const HOMEPAGE_CATEGORY_ITEMS: readonly CircularCategoryItem[] = [
  {
    slug: "ac-repair",
    shortEn: "AC Repair",
    shortBn: "এসি মেরামত",
    Icon: Wind,
    circleClass:
      "bg-[#E1EEFF] text-[#1E4E9E] dark:bg-[#1A2D4A] dark:text-[#93C5FD]",
  },
  {
    slug: "plumbing",
    shortEn: "Plumbing",
    shortBn: "প্লাম্বিং",
    Icon: Droplets,
    circleClass:
      "bg-[#DDF4E8] text-[#0F766E] dark:bg-[#15312C] dark:text-[#6EE7B7]",
  },
  {
    slug: "electrical",
    shortEn: "Electrical",
    shortBn: "বৈদ্যুতিক",
    Icon: Zap,
    circleClass:
      "bg-[#FFF0CC] text-[#B45309] dark:bg-[#342912] dark:text-[#FCD34D]",
  },
  {
    slug: "home-cleaning",
    shortEn: "Cleaning",
    shortBn: "পরিষ্কার",
    Icon: Sparkles,
    circleClass:
      "bg-[#EEE5FD] text-[#6D28D9] dark:bg-[#2A2042] dark:text-[#C4B5FD]",
  },
  {
    slug: "painting",
    shortEn: "Painting",
    shortBn: "রং করা",
    Icon: Paintbrush,
    circleClass:
      "bg-[#FFE4D5] text-[#C2410C] dark:bg-[#382218] dark:text-[#FDBA74]",
  },
  {
    slug: "carpentry",
    shortEn: "Carpentry",
    shortBn: "কাঠের কাজ",
    Icon: Hammer,
    circleClass:
      "bg-[#FFEBD6] text-[#8C4A1C] dark:bg-[#362417] dark:text-[#F0C9A2]",
  },
  {
    slug: "appliance-repair",
    shortEn: "Appliances",
    shortBn: "যন্ত্রপাতি",
    Icon: Microwave,
    circleClass:
      "bg-[#DDF4F6] text-[#0369A1] dark:bg-[#143039] dark:text-[#7DD3FC]",
  },
  {
    slug: "pest-control",
    shortEn: "Pest Control",
    shortBn: "পোকামাকড়",
    Icon: Bug,
    circleClass:
      "bg-[#FCE3ED] text-[#BE123C] dark:bg-[#391C29] dark:text-[#FDA4AF]",
  },
];

/**
 * Phase 1 Colourful Circular Service Categories row.
 * Desktop: 8 balanced categories in one row.
 * Mobile: 4 per row (2 crisp rows).
 */
export function ServiceCategories() {
  const { mode, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="categories"
      aria-labelledby="browse-categories-heading"
      className="border-b border-border-subtle bg-surface py-8 sm:py-11 lg:py-13"
    >
      <div className="nf-container">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2
            id="browse-categories-heading"
            lang={mode}
            className={cn(
              "font-display text-[26px] font-semibold leading-tight text-fg-primary sm:text-[30px]",
              mode === "bn" && "leading-[1.3]",
            )}
          >
            {t("landing.categoriesTitle")}
          </h2>

          <Link
            href="/services"
            lang={mode}
            className={cn(
              "group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-button transition-colors duration-150 hover:text-brand dark:text-brand-ink",
              mode === "bn" && "font-bangla",
            )}
          >
            <span>{t("landing.categoriesViewAll")}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-[180ms] group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-4 gap-x-2 gap-y-5 sm:gap-x-4 lg:mt-8 lg:grid-cols-8 lg:gap-x-3">
          {HOMEPAGE_CATEGORY_ITEMS.map(
            ({ slug, shortEn, shortBn, Icon, circleClass }, index) => {
              const category = getCategoryBySlug(slug);
              const label = mode === "bn" ? shortBn : shortEn;
              const ariaName = category
                ? mode === "bn"
                  ? category.nameBn
                  : category.name
                : label;

              return (
                <motion.div
                  key={slug}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.35,
                    delay: prefersReduced ? 0 : index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={`/services/category/${slug}`}
                    aria-label={ariaName}
                    className={cn(
                      "group flex flex-col items-center gap-2 rounded-[12px] px-1 py-1.5 text-center transition-transform duration-[180ms] ease-[var(--ease-quiet)]",
                      "hover:-translate-y-1 active:scale-[0.95] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex h-[58px] w-[58px] items-center justify-center rounded-full shadow-[var(--shadow-xs)] transition-transform duration-[200ms] ease-[var(--ease-tactile)] group-hover:scale-108 sm:h-[68px] sm:w-[68px] lg:h-[72px] lg:w-[72px]",
                        circleClass,
                      )}
                    >
                      <Icon
                        className="h-6 w-6 sm:h-[26px] sm:w-[26px] lg:h-7 lg:w-7"
                        strokeWidth={1.85}
                        aria-hidden="true"
                      />
                    </span>
                    <span
                      lang={mode}
                      className={cn(
                        "text-[12px] font-medium leading-tight text-fg-primary transition-colors group-hover:text-brand-button dark:group-hover:text-brand-ink sm:text-[13.5px]",
                        mode === "bn" && "font-bangla text-[12px] sm:text-[13.5px]",
                      )}
                    >
                      {label}
                    </span>
                  </Link>
                </motion.div>
              );
            },
          )}
        </div>
      </div>
    </section>
  );
}
