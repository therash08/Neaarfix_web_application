"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Bug,
  Droplets,
  Hammer,
  Paintbrush,
  Sparkles,
  Tv,
  Wind,
  Zap,
} from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { CATEGORY_ACCENTS } from "@/data/landing-config";
import { formatLocalizedNumber } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { ServiceCategory, ServiceCategorySlug } from "@/types/domain";

const CATEGORY_ICONS: Record<ServiceCategorySlug, React.ElementType> = {
  "ac-repair": Wind,
  electrical: Zap,
  plumbing: Droplets,
  "home-cleaning": Sparkles,
  "appliance-repair": Tv,
  painting: Paintbrush,
  carpentry: Hammer,
  "pest-control": Bug,
};

export interface CategoryCardProps {
  category: ServiceCategory;
  serviceCount: number;
  index: number;
}

export function CategoryCard({
  category,
  serviceCount,
  index,
}: CategoryCardProps) {
  const { mode, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const accent = CATEGORY_ACCENTS[category.slug];
  const Icon = CATEGORY_ICONS[category.slug];

  const countText = t("landing.categoriesServicesCount").replace(
    "{count}",
    formatLocalizedNumber(serviceCount, mode === "bn" ? "bn" : "en"),
  );

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0.9, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.36,
        delay: prefersReduced ? 0 : Math.min(index * 0.05, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        href={`/services/category/${category.slug}`}
        className={cn(
          "group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border bg-surface transition-all duration-250",
          "shadow-[var(--shadow-xs)] hover:-translate-y-1 hover:shadow-[var(--shadow-md)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
          accent.borderClass,
          accent.hoverRingClass,
        )}
      >
        {/* Top Photography Header */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-subtle">
          <Image
            src={category.imageSrc}
            alt={mode === "bn" ? category.nameBn : category.name}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-950/35 to-transparent"
            aria-hidden="true"
          />
          {/* Floating category accent icon */}
          <span
            className={cn(
              "absolute bottom-2.5 left-3 inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5",
              accent.iconBgClass,
            )}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        {/* Bilingual Body */}
        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <BilingualText
              as="h3"
              en={category.name}
              bn={category.nameBn}
              bothLayout="stacked"
              className="text-[15px] font-bold leading-snug text-fg-primary sm:text-base"
              bnClassName="mt-0.5 text-[13px] font-medium text-fg-secondary"
            />
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-border-subtle/70 pt-2.5">
            <span
              className={cn("text-xs font-semibold", accent.badgeTextClass)}
            >
              {countText}
            </span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
