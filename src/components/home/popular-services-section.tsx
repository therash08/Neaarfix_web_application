"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BugBeetle,
  Drop,
  Hammer,
  Lightning,
  PaintRoller,
  Sparkle,
  WashingMachine,
  Wind,
} from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import {
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";
import { getCategoryStartingPriceLabel } from "@/data/service-pricing";
import type { ServiceCategory, ServiceCategorySlug } from "@/types/domain";

const CATEGORY_ICONS: Partial<
  Record<
    ServiceCategorySlug,
    React.ComponentType<{
      size?: number;
      weight?: "regular" | "duotone";
      "aria-hidden"?: boolean;
    }>
  >
> = {
  electrical: Lightning,
  plumbing: Drop,
  "ac-repair": Wind,
  "home-cleaning": Sparkle,
  "appliance-repair": WashingMachine,
  painting: PaintRoller,
  carpentry: Hammer,
  "pest-control": BugBeetle,
};

const CATEGORY_DESCRIPTIONS_BN: Partial<Record<ServiceCategorySlug, string>> = {
  electrical:
    "সুইচবোর্ড, সার্কিট ব্রেকার, ফ্যান ও লাইট ফিটিং এবং বাসার ওয়্যারিং পরীক্ষা।",
  plumbing:
    "ট্যাপ ও মিক্সার মেরামত, সিঙ্ক লিকেজ, পাইপলাইন পরীক্ষা এবং বাথরুম ফিটিংস।",
  "ac-repair":
    "স্প্লিট ও উইন্ডো এসি ফোম ওয়াশ, কুলিং সমস্যা নির্ণয় এবং মৌসুমি সার্ভিসিং।",
  "home-cleaning":
    "রান্নাঘর, বাথরুম, বারান্দা ও পুরো বাসার নিয়মিত ও ডিপ ক্লিনিং সার্ভিস।",
  "appliance-repair":
    "ওয়াশিং মেশিন, ফ্রিজ, মাইক্রোওয়েভ এবং গিজার বাসায় এসে পরীক্ষা ও মেরামত।",
  painting:
    "রুম রং করা, ড্যাম্প দেয়াল প্রস্তুত, পুটি লেভেলিং এবং পরিচ্ছন্ন ফিনিশিং।",
  carpentry:
    "দরজার কব্জা ও লক, ক্যাবিনেট ঠিক করা, শেলফ বসানো এবং কাঠের ফিক্সচার মেরামত।",
  "pest-control":
    "রান্নাঘরের ক্যাবিনেটে লো-অডর জেল ট্রিটমেন্ট এবং তেলাপোকা-পিঁপড়া দমন সেবা।",
};

function findCategory(slug: ServiceCategorySlug): ServiceCategory {
  return (
    MOCK_SERVICE_CATEGORIES.find((c) => c.slug === slug) ??
    MOCK_SERVICE_CATEGORIES[0]
  );
}

export function PopularServicesSection() {
  const { locale, pick } = useLanguage();

  const acRepair = findCategory("ac-repair");
  const electrical = findCategory("electrical");
  const triptych: ServiceCategory[] = [
    findCategory("plumbing"),
    findCategory("home-cleaning"),
    findCategory("appliance-repair"),
  ];
  const craftStrip: ServiceCategory[] = [
    findCategory("painting"),
    findCategory("carpentry"),
    findCategory("pest-control"),
  ];

  const getCopy = (category: ServiceCategory) => ({
    primaryName: locale === "bn" ? category.nameBn : category.name,
    secondaryName: locale === "bn" ? category.name : category.nameBn,
    description:
      locale === "bn"
        ? (CATEGORY_DESCRIPTIONS_BN[category.slug] ?? category.shortDescriptionBn ?? category.shortDescription)
        : category.shortDescription,
    startingLabel: getCategoryStartingPriceLabel(
      category.slug,
      MOCK_SAMPLE_SERVICES,
      locale,
    ),
  });

  const acCopy = getCopy(acRepair);
  const elCopy = getCopy(electrical);
  const AcIcon = CATEGORY_ICONS["ac-repair"] ?? Wind;
  const ElIcon = CATEGORY_ICONS.electrical ?? Lightning;

  return (
    <section
      id="services"
      aria-labelledby="popular-services-heading"
      className="border-b border-border-default bg-subtle"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        {/* Editorial Section Header */}
        <ScrollReveal className="flex flex-col justify-between gap-4 border-b border-border-default pb-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
              {pick("03 — Service Directory", "০৩ — সার্ভিস ক্যাটালগ")}
            </p>
            <h2
              id="popular-services-heading"
              className="mt-2.5 font-display text-3xl font-medium leading-[1.1] text-fg-primary sm:text-[2.65rem]"
            >
              {pick("Popular home services", "জনপ্রিয় হোম সার্ভিসসমূহ")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
              {pick(
                "Explore everyday household trades in Sylhet—each with transparent scope notes, preparation guidance, and starter BDT estimates.",
                "সিলেটের বাসাবাড়ির দৈনন্দিন প্রয়োজনীয় সার্ভিসগুলো দেখুন—বুক করার আগেই কাজের পরিধি ও আনুমানিক খরচ জেনে নিন।",
              )}
            </p>
          </div>

          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-ink transition-colors duration-150 hover:text-fg-primary"
          >
            <span className="underline decoration-brand/40 underline-offset-4 group-hover:decoration-fg-primary">
              {pick("View all 25 services", "সকল সার্ভিস দেখুন")}
            </span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden={true}
            />
          </Link>
        </ScrollReveal>

        {/* TIER 1: Unboxed Asymmetric Magazine Spread (7 cols + 5 cols) */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Lead Editorial Spread: AC Repair */}
          <ScrollReveal as="article" className="group flex flex-col lg:col-span-7">
            <Link
              href={`/services/category/${acRepair.slug}`}
              aria-label={pick(
                `Explore ${acRepair.name}`,
                `${acRepair.nameBn} দেখুন`,
              )}
              className="relative block aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)] bg-muted"
            >
              <Image
                src={acRepair.imageSrc}
                alt={acRepair.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-300 ease-[var(--ease-quiet)] group-hover:scale-[1.035]"
              />
            </Link>
            <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="max-w-lg">
                <div className="flex items-center gap-2 text-brand-ink">
                  <AcIcon size={17} weight="regular" aria-hidden={true} />
                  <span
                    lang={locale === "bn" ? "en" : "bn"}
                    className="text-xs font-medium text-fg-muted"
                  >
                    {acCopy.secondaryName}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-3xl font-medium text-fg-primary">
                  <Link
                    href={`/services/category/${acRepair.slug}`}
                    className="transition-colors duration-150 hover:text-brand-ink"
                  >
                    {acCopy.primaryName}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                  {acCopy.description}
                </p>
              </div>
              <div className="shrink-0 sm:mt-2 sm:text-right">
                <p className="font-mono text-sm font-semibold tabular-nums text-fg-primary">
                  {acCopy.startingLabel}
                </p>
                <Link
                  href={`/services/category/${acRepair.slug}`}
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-brand-ink transition-colors duration-150 hover:text-fg-primary"
                >
                  <span>{pick("Explore AC care", "বিস্তারিত দেখুন")}</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden={true}
                  />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Companion Unboxed Feature: Electrical */}
          <ScrollReveal
            as="article"
            delayMs={90}
            className="group flex flex-col justify-between border-t border-border-default pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
          >
            <div>
              <Link
                href={`/services/category/${electrical.slug}`}
                aria-label={pick(
                  `Explore ${electrical.name}`,
                  `${electrical.nameBn} দেখুন`,
                )}
                className="relative block aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] bg-muted"
              >
                <Image
                  src={electrical.imageSrc}
                  alt={electrical.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-300 ease-[var(--ease-quiet)] group-hover:scale-[1.035]"
                />
              </Link>

              <div className="mt-5 flex items-center gap-2 text-brand-ink">
                <ElIcon size={17} weight="regular" aria-hidden={true} />
                <span
                  lang={locale === "bn" ? "en" : "bn"}
                  className="text-xs font-medium text-fg-muted"
                >
                  {elCopy.secondaryName}
                </span>
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-medium text-fg-primary sm:text-[1.75rem]">
                <Link
                  href={`/services/category/${electrical.slug}`}
                  className="transition-colors duration-150 hover:text-brand-ink"
                >
                  {elCopy.primaryName}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                {elCopy.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-2 border-t border-border-default pt-4">
              <span className="font-mono text-sm font-semibold tabular-nums text-fg-primary">
                {elCopy.startingLabel}
              </span>
              <Link
                href={`/services/category/${electrical.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink transition-colors duration-150 hover:text-fg-primary"
              >
                <span>
                  {pick("Explore electrical", "ইলেকট্রিক্যাল দেখুন")}
                </span>
                <ArrowUpRight size={14} aria-hidden={true} />
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* TIER 2: 3-Column Open Photographic Triptych */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-border-default pt-12 md:grid-cols-3">
          {triptych.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.slug] ?? Hammer;
            const copy = getCopy(category);
            return (
              <ScrollReveal
                key={category.slug}
                as="article"
                delayMs={idx * 70}
                className="group flex flex-col"
              >
                <Link
                  href={`/services/category/${category.slug}`}
                  aria-label={pick(
                    `Explore ${category.name}`,
                    `${category.nameBn} দেখুন`,
                  )}
                  className="relative block aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] bg-muted"
                >
                  <Image
                    src={category.imageSrc}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 ease-[var(--ease-quiet)] group-hover:scale-[1.035]"
                  />
                </Link>
                <div className="mt-4 flex items-center gap-2 text-brand-ink">
                  <Icon size={16} weight="regular" aria-hidden={true} />
                  <span
                    lang={locale === "bn" ? "en" : "bn"}
                    className="text-xs text-fg-muted"
                  >
                    {copy.secondaryName}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-2xl font-medium text-fg-primary">
                  <Link
                    href={`/services/category/${category.slug}`}
                    className="transition-colors duration-150 hover:text-brand-ink"
                  >
                    {copy.primaryName}
                  </Link>
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-fg-secondary">
                  {copy.description}
                </p>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-border-default pt-3">
                  <span className="font-mono text-xs font-semibold tabular-nums text-fg-primary">
                    {copy.startingLabel}
                  </span>
                  <Link
                    href={`/services/category/${category.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink transition-colors duration-150 hover:text-fg-primary"
                  >
                    <span>{pick("Explore", "বিস্তারিত")}</span>
                    <ArrowUpRight size={13} aria-hidden={true} />
                  </Link>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* TIER 3: Open Hairline-Divided Specialty Trade Strip (No Outer Box) */}
        <ScrollReveal className="mt-14 border-t border-border-default pt-10">
          <div className="grid grid-cols-1 divide-y divide-border-default lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {craftStrip.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.slug] ?? Hammer;
              const copy = getCopy(category);
              return (
                <article
                  key={category.slug}
                  className={
                    idx === 0
                      ? "group flex items-start gap-4 pb-6 lg:pr-7 lg:pb-0"
                      : idx === 1
                        ? "group flex items-start gap-4 py-6 lg:px-7 lg:py-0"
                        : "group flex items-start gap-4 pt-6 lg:pt-0 lg:pl-7"
                  }
                >
                  <Link
                    href={`/services/category/${category.slug}`}
                    aria-label={pick(
                      `Explore ${category.name}`,
                      `${category.nameBn} দেখুন`,
                    )}
                    className="relative h-20 w-24 shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-muted sm:h-24 sm:w-28"
                  >
                    <Image
                      src={category.imageSrc}
                      alt={category.imageAlt}
                      fill
                      sizes="120px"
                      className="object-cover transition-transform duration-300 ease-[var(--ease-quiet)] group-hover:scale-[1.04]"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-brand-ink">
                      <Icon size={15} weight="regular" aria-hidden={true} />
                      <span
                        lang={locale === "bn" ? "en" : "bn"}
                        className="truncate text-[11px] text-fg-muted"
                      >
                        {copy.secondaryName}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-medium leading-snug text-fg-primary">
                      <Link
                        href={`/services/category/${category.slug}`}
                        className="transition-colors duration-150 hover:text-brand-ink"
                      >
                        {copy.primaryName}
                      </Link>
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-fg-secondary">
                      {copy.description}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium tabular-nums text-fg-primary">
                        {copy.startingLabel}
                      </span>
                      <Link
                        href={`/services/category/${category.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink transition-colors duration-150 hover:text-fg-primary"
                      >
                        <span>{pick("View scope", "বিবরণ দেখুন")}</span>
                        <ArrowUpRight size={12} aria-hidden={true} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
