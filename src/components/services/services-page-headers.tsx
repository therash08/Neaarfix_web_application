"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, MapPin, Sparkles } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { CATEGORY_ICONS } from "@/components/shared/CategoryCard";
import { Breadcrumbs, Select } from "@/components/ui";
import { CATEGORY_ACCENTS } from "@/data/landing-config";
import {
  DEFAULT_CITY_ID,
  getAreasByCity,
  getCityById,
} from "@/data/mock-areas";
import {
  getCatalogStats,
  getServicesInCategory,
} from "@/data/mock-services";
import { formatLocalizedNumber } from "@/lib/format";
import type { ServiceCategory } from "@/types/domain";

export function AllServicesHeader() {
  const { mode, locale, pick } = useLanguage();
  const { selectedAreaId, setSelectedAreaId } = usePublicShell();
  const city = getCityById(DEFAULT_CITY_ID);
  const areas = React.useMemo(() => getAreasByCity(city.id), [city.id]);
  const stats = React.useMemo(() => getCatalogStats(), []);

  const areaOptions = React.useMemo(
    () =>
      areas.map((area) => ({
        value: area.id,
        label:
          locale === "bn"
            ? `${area.nameBn}, সিলেট`
            : `${area.name}, Sylhet`,
      })),
    [areas, locale],
  );

  const numLocale = mode === "bn" ? "bn" : "en";

  return (
    <>
      <Breadcrumbs
        items={[
          { label: pick("Home", "হোম"), href: "/" },
          { label: pick("Services", "সেবাসমূহ") },
        ]}
      />

      {/* Compact Light-Blue Marketplace Header */}
      <header className="mt-5 overflow-hidden rounded-[var(--radius-xl)] border border-brand-border/60 bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-[#E0F2FE]/60 p-6 shadow-[var(--shadow-sm)] dark:from-[#0F2442] dark:via-[#121D30] dark:to-[#0C2A3E] sm:p-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-surface/90 px-3 py-1 text-xs font-semibold text-brand-ink">
                <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                <BilingualText
                  en={`${city.name}, ${city.district}`}
                  bn={`${city.nameBn}, ${city.districtBn}`}
                  bothLayout="inline"
                />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface/80 px-3 py-1 text-xs font-semibold text-fg-secondary">
                <Layers className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                {pick(
                  `${formatLocalizedNumber(stats.totalCategories, numLocale)} Categories · ${formatLocalizedNumber(stats.totalCanonicalServices, numLocale)} Services · ${formatLocalizedNumber(stats.totalVariants, numLocale)} Options`,
                  `${formatLocalizedNumber(stats.totalCategories, "bn")}টি বিভাগ · ${formatLocalizedNumber(stats.totalCanonicalServices, "bn")}টি সেবা · ${formatLocalizedNumber(stats.totalVariants, "bn")}টি ধরন`,
                )}
              </span>
            </div>

            <BilingualText
              as="h1"
              en="Everything Your Home Needs"
              bn="আপনার ঘরের প্রয়োজনীয় সকল সেবা"
              bothLayout="stacked"
              className="nf-h1 mt-3 text-fg-primary"
              bnClassName="mt-1.5 text-xl font-bold text-brand-ink sm:text-2xl"
            />

            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-fg-secondary sm:text-base">
              <BilingualText
                en="From small repairs to complete home maintenance, discover the right service for every room."
                bn="ছোটখাটো মেরামত থেকে সম্পূর্ণ বাসার রক্ষণাবেক্ষণ — ঘরের প্রতিটি কাজের জন্য প্রয়োজনীয় সেবা খুঁজুন।"
              />
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="w-full max-w-[260px]">
                <Select
                  aria-label={pick(
                    "Select Sylhet neighborhood",
                    "সিলেটের এলাকা নির্বাচন করুন",
                  )}
                  value={selectedAreaId}
                  onValueChange={setSelectedAreaId}
                  options={areaOptions}
                />
              </div>
              <Link
                href="/services/rooms"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-md)] border border-border-default bg-surface px-4 text-xs font-bold text-fg-primary transition-colors hover:border-brand hover:text-brand"
              >
                <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                <span>{pick("Browse by 11 Rooms", "১১টি ঘর অনুযায়ী খুঁজুন")}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Authentic Service Photography Mosaic */}
          <div className="hidden grid-cols-2 gap-2.5 lg:col-span-4 lg:grid">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] border border-white/60 shadow-xs">
              <Image
                src="/images/hero/electrician-work.jpg"
                alt="Electrician servicing a residential switchboard"
                fill
                priority
                sizes="220px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] border border-white/60 shadow-xs">
              <Image
                src="/images/services/ac-servicing.jpg"
                alt="Technician servicing a residential air conditioner"
                fill
                priority
                sizes="220px"
                className="object-cover"
              />
            </div>
            <div className="relative col-span-2 aspect-[21/9] overflow-hidden rounded-[var(--radius-lg)] border border-white/60 shadow-xs">
              <Image
                src="/images/services/home-cleaning.jpg"
                alt="Home cleaning specialist maintaining a bright living room floor"
                fill
                sizes="420px"
                className="object-cover object-[50%_25%]"
              />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export function CategoryPageHeader({
  category,
}: {
  category: ServiceCategory;
}) {
  const { mode, locale, pick } = useLanguage();
  const [imgError, setImgError] = React.useState(false);

  const accent = CATEGORY_ACCENTS[category.slug];
  const Icon = CATEGORY_ICONS[category.slug];
  const count = React.useMemo(
    () => getServicesInCategory(category.slug).length,
    [category.slug],
  );

  return (
    <>
      <Breadcrumbs
        items={[
          { label: pick("Home", "হোম"), href: "/" },
          { label: pick("Services", "সেবাসমূহ"), href: "/services" },
          { label: locale === "bn" ? category.nameBn : category.name },
        ]}
      />

      <header className="mt-5 grid grid-cols-1 items-center gap-8 rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6 shadow-[var(--shadow-xs)] sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
              style={{
                backgroundColor: accent.softBgHex,
                color: accent.accentHex,
              }}
            >
              {Icon ? <Icon className="h-3.5 w-3.5" aria-hidden="true" /> : null}
              <span>
                {pick(
                  `${count} catalog ${count === 1 ? "service" : "services"}`,
                  `${formatLocalizedNumber(count, "bn")}টি ক্যাটালগ সেবা`,
                )}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-fg-muted">
              <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              <BilingualText
                en="Sylhet City, Bangladesh"
                bn="সিলেট সিটি, বাংলাদেশ"
                bothLayout="inline"
              />
            </span>
          </div>

          <BilingualText
            as="h1"
            en={category.name}
            bn={category.nameBn}
            bothLayout="stacked"
            className="nf-h1 mt-3 text-fg-primary"
            bnClassName="mt-1.5 text-xl font-semibold text-fg-secondary sm:text-2xl"
          />

          <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-fg-secondary sm:text-base">
            {mode === "bn"
              ? (category.shortDescriptionBn ?? category.shortDescription)
              : category.shortDescription}
          </p>

          {category.commonProblems && category.commonProblems.length > 0 ? (
            <div className="mt-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-fg-muted">
                {pick("Common household issues", "সাধারণ গৃহস্থালি সমস্যা")}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {category.commonProblems.map((prob) => (
                  <Link
                    key={prob.en}
                    href={`/services/category/${category.slug}?q=${encodeURIComponent(prob.query)}`}
                    className="rounded-full border border-border-subtle bg-canvas px-3 py-1 text-xs font-medium text-fg-secondary transition-colors hover:border-brand hover:text-brand"
                  >
                    {mode === "bn" ? prob.bn : prob.en}
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-5">
          <div
            className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)] bg-subtle shadow-[var(--shadow-sm)]"
            style={imgError ? { backgroundColor: accent.softBgHex } : undefined}
          >
            {!imgError && category.imageSrc ? (
              <Image
                src={category.imageSrc}
                alt={mode === "bn" ? (category.imageAltBn ?? category.nameBn) : category.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                onError={() => setImgError(true)}
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2">
                {Icon ? (
                  <Icon
                    className="h-10 w-10"
                    style={{ color: accent.accentHex }}
                    aria-hidden="true"
                  />
                ) : null}
                <span className="text-sm font-semibold text-fg-secondary">
                  {mode === "bn" ? category.nameBn : category.name}
                </span>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}

export function SearchPageHeader() {
  const { pick } = useLanguage();

  return (
    <>
      <Breadcrumbs
        items={[
          { label: pick("Home", "হোম"), href: "/" },
          { label: pick("Services", "সেবাসমূহ"), href: "/services" },
          { label: pick("Search Services", "সেবা খুঁজুন") },
        ]}
      />

      <header className="mt-5 max-w-3xl">
        <BilingualText
          as="h1"
          en="Search Services in Sylhet"
          bn="সিলেটের হোম সেবা খুঁজুন"
          bothLayout="stacked"
          className="nf-h1 text-fg-primary"
          bnClassName="mt-1 text-lg font-semibold text-fg-secondary"
        />
        <p className="mt-2.5 text-base leading-relaxed text-fg-secondary">
          <BilingualText
            en="Search in English, বাংলা, or Banglish (such as fan ghure na, ফ্রিজ ঠান্ডা হয় না, pani mistiri) and filter by category, room, or pricing."
            bn="ইংরেজি, বাংলা বা বাংলিশে (যেমন: fan ghure na, ফ্রিজ ঠান্ডা হয় না, pani mistiri) সেবা খুঁজুন এবং বিভাগ বা রুম অনুযায়ী ফিল্টার করুন।"
          />
        </p>
      </header>
    </>
  );
}
