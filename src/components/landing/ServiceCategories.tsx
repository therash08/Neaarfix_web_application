"use client";

import * as React from "react";
import Link from "next/link";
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
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { getCategoryBySlug } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import type { ServiceCategorySlug } from "@/types/domain";

const HOMEPAGE_CATEGORY_ITEMS: ReadonlyArray<{
  slug: ServiceCategorySlug;
  shortEn: string;
  shortBn: string;
  Icon: React.ElementType;
}> = [
  { slug: "electrical", shortEn: "Electrical", shortBn: "বৈদ্যুতিক", Icon: Zap },
  { slug: "plumbing", shortEn: "Plumbing", shortBn: "প্লাম্বিং", Icon: Droplets },
  { slug: "ac-repair", shortEn: "AC Repair", shortBn: "এসি সেবা", Icon: Wind },
  {
    slug: "home-cleaning",
    shortEn: "Cleaning",
    shortBn: "পরিষ্কার",
    Icon: Sparkles,
  },
  {
    slug: "appliance-repair",
    shortEn: "Appliances",
    shortBn: "অ্যাপ্লায়েন্স",
    Icon: Microwave,
  },
  { slug: "painting", shortEn: "Painting", shortBn: "রং করা", Icon: Paintbrush },
  { slug: "carpentry", shortEn: "Carpentry", shortBn: "কাঠমিস্ত্রি", Icon: Hammer },
  {
    slug: "pest-control",
    shortEn: "Pest Control",
    shortBn: "পোকামাকড়",
    Icon: Bug,
  },
];

/**
 * Redesign Phase R03 — Minimal 8-category navigation row.
 * Uses small Lucide line icons inside calm 44px warm containers (no colourful cards or photos).
 */
export function ServiceCategories() {
  const { mode, t } = useLanguage();

  return (
    <AnimatedSection
      id="categories"
      className="border-b border-border-subtle bg-surface py-9 sm:py-12 lg:py-14"
    >
      <div className="nf-container">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2
            lang={mode}
            className="nf-h2 text-fg-primary"
          >
            {t("landing.categoriesTitle")}
          </h2>

          <Link
            href="/services"
            lang={mode}
            className={cn(
              "inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors duration-150 hover:text-brand-hover hover:underline underline-offset-4",
              mode === "bn" && "font-bangla",
            )}
          >
            <span>{t("landing.categoriesViewAll")}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 min-[420px]:grid-cols-4 lg:mt-8 lg:grid-cols-8">
          {HOMEPAGE_CATEGORY_ITEMS.map(({ slug, shortEn, shortBn, Icon }) => {
            const category = getCategoryBySlug(slug);
            const label =
              mode === "bn"
                ? shortBn
                : shortEn;
            const ariaName = category
              ? mode === "bn"
                ? category.nameBn
                : category.name
              : label;

            return (
              <Link
                key={slug}
                href={`/services/category/${slug}`}
                aria-label={ariaName}
                className={cn(
                  "group flex flex-col items-center justify-center gap-2.5 rounded-[10px] border border-border-subtle bg-canvas/70 px-2.5 py-4 text-center transition-[background-color,border-color,transform] duration-150",
                  "hover:-translate-y-[2px] hover:border-border-strong hover:bg-surface",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                )}
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-border-subtle bg-surface text-brand transition-colors duration-150 group-hover:border-brand-border group-hover:bg-brand-wash">
                  <Icon className="h-[22px] w-[22px]" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span
                  lang={mode}
                  className={cn(
                    "text-[13px] font-medium leading-snug text-fg-primary transition-colors group-hover:text-brand",
                    mode === "bn" && "font-bangla text-[13.5px]",
                  )}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
