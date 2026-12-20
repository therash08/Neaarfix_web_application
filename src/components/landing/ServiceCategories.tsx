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

interface ColourfulCategoryTile {
  slug: ServiceCategorySlug;
  shortEn: string;
  shortBn: string;
  Icon: React.ElementType;
  cardClass: string;
  iconClass: string;
}

const HOMEPAGE_CATEGORY_ITEMS: readonly ColourfulCategoryTile[] = [
  {
    slug: "electrical",
    shortEn: "Electrical",
    shortBn: "বৈদ্যুতিক",
    Icon: Zap,
    cardClass:
      "border-[#FCD34D]/65 bg-[#FEF4E2] hover:border-[#D97706] dark:border-[#6B4A14] dark:bg-[#2F2411]",
    iconClass:
      "bg-white text-[#B45309] ring-1 ring-[#FDE68A] dark:bg-[#3F2E14] dark:text-[#FCD34D] dark:ring-[#6B4A14]",
  },
  {
    slug: "plumbing",
    shortEn: "Plumbing",
    shortBn: "প্লাম্বিং",
    Icon: Droplets,
    cardClass:
      "border-[#67E8F9]/65 bg-[#E6F9FC] hover:border-[#0891B2] dark:border-[#1E5668] dark:bg-[#0D2C36]",
    iconClass:
      "bg-white text-[#0E7490] ring-1 ring-[#A5F3FC] dark:bg-[#123D4A] dark:text-[#67E8F9] dark:ring-[#1E5668]",
  },
  {
    slug: "ac-repair",
    shortEn: "AC Repair",
    shortBn: "এসি সেবা",
    Icon: Wind,
    cardClass:
      "border-[#7DD3FC]/70 bg-[#E9F6FE] hover:border-[#0284C7] dark:border-[#1E4B69] dark:bg-[#112A3E]",
    iconClass:
      "bg-white text-[#0284C7] ring-1 ring-[#BAE6FD] dark:bg-[#173A54] dark:text-[#7DD3FC] dark:ring-[#1E4B69]",
  },
  {
    slug: "home-cleaning",
    shortEn: "Cleaning",
    shortBn: "পরিষ্কার",
    Icon: Sparkles,
    cardClass:
      "border-[#6EE7B7]/70 bg-[#E7F9F1] hover:border-[#059669] dark:border-[#1E5242] dark:bg-[#112D24]",
    iconClass:
      "bg-white text-[#047857] ring-1 ring-[#A7F3D0] dark:bg-[#163D30] dark:text-[#6EE7B7] dark:ring-[#1E5242]",
  },
  {
    slug: "appliance-repair",
    shortEn: "Appliances",
    shortBn: "অ্যাপ্লায়েন্স",
    Icon: Microwave,
    cardClass:
      "border-[#C4B5FD]/75 bg-[#F3EFFE] hover:border-[#7C3AED] dark:border-[#443370] dark:bg-[#251D3C]",
    iconClass:
      "bg-white text-[#6D28D9] ring-1 ring-[#DDD6FE] dark:bg-[#332654] dark:text-[#C4B5FD] dark:ring-[#443370]",
  },
  {
    slug: "painting",
    shortEn: "Painting",
    shortBn: "রং করা",
    Icon: Paintbrush,
    cardClass:
      "border-[#FDBA74]/70 bg-[#FFEBE6] hover:border-[#E0523D] dark:border-[#6B2D24] dark:bg-[#361B16]",
    iconClass:
      "bg-white text-[#C2410C] ring-1 ring-[#FECACA] dark:bg-[#4A251D] dark:text-[#FDBA74] dark:ring-[#6B2D24]",
  },
  {
    slug: "carpentry",
    shortEn: "Carpentry",
    shortBn: "কাঠমিস্ত্রি",
    Icon: Hammer,
    cardClass:
      "border-[#D6B496]/75 bg-[#F7EAE0] hover:border-[#8C4A1C] dark:border-[#5D3B22] dark:bg-[#2F1E12]",
    iconClass:
      "bg-white text-[#78350F] ring-1 ring-[#E4C7AD] dark:bg-[#422B1A] dark:text-[#F0C9A2] dark:ring-[#5D3B22]",
  },
  {
    slug: "pest-control",
    shortEn: "Pest Control",
    shortBn: "পোকামাকড়",
    Icon: Bug,
    cardClass:
      "border-[#BEF264]/75 bg-[#F1F8E7] hover:border-[#65A30D] dark:border-[#3D5718] dark:bg-[#1E2B0E]",
    iconClass:
      "bg-white text-[#3F6212] ring-1 ring-[#D9F99D] dark:bg-[#293D12] dark:text-[#BEF264] dark:ring-[#3D5718]",
  },
];

/**
 * Modern colourful 8-category Browse Services grid with staggered Motion reveal
 * and individual category colour identities matching NearFix's warm palette.
 */
export function ServiceCategories() {
  const { mode, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="categories"
      aria-labelledby="browse-categories-heading"
      className="border-b border-border-subtle bg-surface py-10 sm:py-14 lg:py-16"
    >
      <div className="nf-container">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2
              id="browse-categories-heading"
              lang={mode}
              className="nf-h2 text-fg-primary"
            >
              {t("landing.categoriesTitle")}
            </h2>
            <p
              lang={mode}
              className={cn(
                "mt-1 text-sm text-fg-secondary sm:text-[15px]",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("landing.categoriesSubtitle")}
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

        <div className="mt-6 grid grid-cols-2 gap-3 min-[420px]:grid-cols-4 sm:gap-3.5 lg:mt-8 lg:grid-cols-8 lg:gap-4">
          {HOMEPAGE_CATEGORY_ITEMS.map(
            ({ slug, shortEn, shortBn, Icon, cardClass, iconClass }, index) => {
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
                    duration: 0.36,
                    delay: prefersReduced ? 0 : index * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={`/services/category/${slug}`}
                    aria-label={ariaName}
                    className={cn(
                      "group flex h-full flex-col items-center justify-center gap-2.5 rounded-[14px] border px-2.5 py-4 text-center shadow-[var(--shadow-xs)] transition-[border-color,transform,box-shadow] duration-200",
                      "hover:-translate-y-1 hover:shadow-[var(--shadow-sm)]",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                      cardClass,
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex h-11 w-11 items-center justify-center rounded-[12px] shadow-[var(--shadow-xs)] transition-transform duration-200 ease-[var(--ease-tactile)] group-hover:scale-110 group-hover:-rotate-3",
                        iconClass,
                      )}
                    >
                      <Icon
                        className="h-[22px] w-[22px]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </span>
                    <span
                      lang={mode}
                      className={cn(
                        "text-[13px] font-semibold leading-snug text-fg-primary",
                        mode === "bn" && "font-bangla text-[13.5px]",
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
