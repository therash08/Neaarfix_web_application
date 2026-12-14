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
import { MOCK_SERVICE_CATEGORIES } from "@/data/mock-services";
import type { ServiceCategorySlug } from "@/types/domain";

const CATEGORY_ICONS: Record<
  ServiceCategorySlug,
  React.ComponentType<{
    size?: number;
    weight?: "regular" | "duotone";
    "aria-hidden"?: boolean;
  }>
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

const CATEGORY_DESCRIPTIONS_BN: Record<ServiceCategorySlug, string> = {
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

export function PopularServicesSection() {
  const { locale, pick } = useLanguage();

  return (
    <section
      id="services"
      aria-labelledby="popular-services-heading"
      className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h2
            id="popular-services-heading"
            className="font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl"
          >
            {pick("Popular home services", "জনপ্রিয় হোম সার্ভিসসমূহ")}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-base">
            {pick(
              "Eight everyday household maintenance categories—review typical scope notes and sample BDT estimates before booking.",
              "বাসার দৈনন্দিন আটটি প্রয়োজনীয় সার্ভিস ক্যাটাগরি—বুক করার আগেই কাজের বিবরণ ও আনুমানিক খরচ দেখে নিন।",
            )}
          </p>
        </div>

        <Link
          href="/services"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-ink transition-colors duration-150 hover:underline"
        >
          <span>{pick("View all services", "সকল সার্ভিস দেখুন")}</span>
          <ArrowUpRight size={15} aria-hidden={true} />
        </Link>
      </div>

      {/* Editorial 4-Column Photographic Grid (Borderless Bottom Typography) */}
      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {MOCK_SERVICE_CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category.slug];
          const primaryName =
            locale === "bn" ? category.nameBn : category.name;
          const secondaryName =
            locale === "bn" ? category.name : category.nameBn;
          const description =
            locale === "bn"
              ? CATEGORY_DESCRIPTIONS_BN[category.slug]
              : category.shortDescription;

          return (
            <article key={category.slug} className="group flex flex-col">
              <Link
                href={`/services/category/${category.slug}`}
                aria-label={pick(
                  `Explore ${category.name} services`,
                  `${category.nameBn} দেখুন`,
                )}
                className="relative block aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-subtle"
              >
                <Image
                  src={category.imageSrc}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </Link>

              <div className="mt-3.5 flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-border-subtle bg-subtle text-brand-ink">
                  <Icon size={17} weight="regular" aria-hidden={true} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold leading-snug text-fg-primary">
                    <Link
                      href={`/services/category/${category.slug}`}
                      className="transition-colors duration-150 hover:text-brand-ink"
                    >
                      {primaryName}
                    </Link>
                  </h3>
                  <p
                    lang={locale === "bn" ? "en" : "bn"}
                    className="truncate text-xs text-fg-muted"
                  >
                    {secondaryName}
                  </p>
                </div>
              </div>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-fg-secondary">
                {description}
              </p>

              <div className="mt-3 pt-1">
                <Link
                  href={`/services/category/${category.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink transition-colors duration-150 hover:text-fg-primary"
                >
                  <span>
                    {pick(
                      `Explore ${category.name.toLowerCase()}`,
                      "বিস্তারিত দেখুন",
                    )}
                  </span>
                  <ArrowUpRight size={13} aria-hidden={true} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
