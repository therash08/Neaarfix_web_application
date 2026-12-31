"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  Armchair,
  ArrowUpRight,
  Bath,
  BrickWall,
  Bug,
  Cctv,
  DoorOpen,
  Droplets,
  Fan,
  Flower2,
  Gauge,
  GlassWater,
  Hammer,
  HeartHandshake,
  LayoutGrid,
  Lock,
  Microwave,
  Paintbrush,
  Palette,
  Shirt,
  Snowflake,
  Sparkles,
  Sun,
  Truck,
  Tv,
  UtensilsCrossed,
  WashingMachine,
  Wifi,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { CATEGORY_ACCENTS } from "@/data/landing-config";
import { formatLocalizedNumber } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { ServiceCategory, ServiceCategorySlug } from "@/types/domain";

export const CATEGORY_ICONS: Record<ServiceCategorySlug, React.ElementType> = {
  electrical: Zap,
  "fan-services": Fan,
  "ac-repair": Wind,
  plumbing: Droplets,
  bathroom: Bath,
  kitchen: UtensilsCrossed,
  refrigerator: Snowflake,
  "washing-machine": WashingMachine,
  "appliance-repair": Microwave,
  "water-purifier": GlassWater,
  "water-pump-tank": Gauge,
  "ips-ups-solar": Sun,
  "home-cleaning": Sparkles,
  carpentry: Hammer,
  "sofa-upholstery": Armchair,
  painting: Paintbrush,
  "masonry-construction": BrickWall,
  "tiles-flooring": LayoutGrid,
  "interior-decoration": Palette,
  "door-window-glass": DoorOpen,
  "lock-home-security": Lock,
  "cctv-smart-home": Cctv,
  "computer-networking": Wifi,
  "tv-electronics": Tv,
  "pest-control": Bug,
  "home-shifting": Truck,
  gardening: Flower2,
  "laundry-ironing": Shirt,
  "domestic-help": HeartHandshake,
  handyman: Wrench,
};

export interface CategoryCardProps {
  category: ServiceCategory;
  serviceCount: number;
  index: number;
  selected?: boolean;
  onSelect?: (slug: ServiceCategorySlug) => void;
}

export function CategoryCard({
  category,
  serviceCount,
  index,
  selected = false,
  onSelect,
}: CategoryCardProps) {
  const { mode, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = React.useState(false);

  const accent = CATEGORY_ACCENTS[category.slug];
  const Icon = CATEGORY_ICONS[category.slug] ?? Wrench;

  const countText = t("landing.categoriesServicesCount").replace(
    "{count}",
    formatLocalizedNumber(serviceCount, mode === "bn" ? "bn" : "en"),
  );

  const cardInner = (
    <>
      {/* Top Photography Header with Honest Branded Fallback */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden bg-subtle"
        style={imgError ? { backgroundColor: accent.softBgHex } : undefined}
      >
        {!imgError && category.imageSrc ? (
          <Image
            src={category.imageSrc}
            alt={mode === "bn" ? (category.imageAltBn ?? category.nameBn) : (category.imageAlt || category.name)}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            onError={() => setImgError(true)}
            className="object-cover transition-transform duration-300 ease-[var(--ease-tactile)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-3 text-center">
            <Icon className="h-8 w-8" style={{ color: accent.accentHex }} aria-hidden="true" />
            <span className="text-[11px] font-semibold text-fg-secondary">
              {mode === "bn" ? category.nameBn : category.name}
            </span>
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#1E184A]/38 to-transparent"
          aria-hidden="true"
        />
        {/* Colourful category icon badge */}
        <span
          className="absolute bottom-2.5 left-3 inline-flex h-8 w-8 items-center justify-center rounded-[9px] shadow-[var(--shadow-xs)] transition-transform duration-200 group-hover:scale-110"
          style={{
            backgroundColor: accent.softBgHex,
            color: accent.accentHex,
          }}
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
            className="font-display text-base font-semibold leading-snug text-fg-primary transition-colors group-hover:text-brand"
            bnClassName="mt-0.5 text-[13px] font-medium text-fg-secondary"
          />
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-border-subtle pt-2.5">
          <span
            className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold"
            style={{
              backgroundColor: accent.softBgHex,
              color: accent.accentHex,
            }}
          >
            {countText}
          </span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
            aria-hidden="true"
          />
        </div>
      </div>
    </>
  );

  const sharedClass = cn(
    "group flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-lg)] border bg-surface text-left shadow-[var(--shadow-xs)] transition-[border-color,transform,box-shadow] duration-250",
    "hover:-translate-y-1 hover:shadow-[var(--shadow-md)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
    selected
      ? "border-brand ring-1 ring-brand/35"
      : "border-border-subtle hover:border-brand-border",
  );

  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.2,
        delay: prefersReduced ? 0 : Math.min((index % 6) * 0.02, 0.1),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(category.slug)}
          aria-pressed={selected}
          className={cn(sharedClass, "cursor-pointer")}
        >
          {cardInner}
        </button>
      ) : (
        <Link href={`/services/category/${category.slug}`} className={sharedClass}>
          {cardInner}
        </Link>
      )}
    </motion.div>
  );
}
