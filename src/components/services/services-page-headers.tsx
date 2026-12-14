"use client";

import * as React from "react";
import Image from "next/image";
import { MapPin } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { Breadcrumbs, Select } from "@/components/ui";
import {
  DEFAULT_CITY_ID,
  getAreasByCity,
  getCityById,
} from "@/data/mock-areas";
import type { ServiceCategory } from "@/types/domain";

export function AllServicesHeader() {
  const { locale, pick } = useLanguage();
  const { selectedAreaId, setSelectedAreaId } = usePublicShell();
  const city = getCityById(DEFAULT_CITY_ID);
  const areas = React.useMemo(() => getAreasByCity(city.id), [city.id]);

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

  return (
    <>
      <Breadcrumbs
        items={[
          { label: pick("Home", "হোম"), href: "/" },
          { label: pick("Services", "সার্ভিস") },
        ]}
      />

      <header className="mt-5 flex flex-col justify-between gap-6 border-b border-border-subtle pb-8 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-border-subtle bg-surface px-2.5 py-1 text-xs font-medium text-fg-secondary">
            <MapPin size={13} weight="fill" className="text-brand" aria-hidden={true} />
            <span>
              {locale === "bn"
                ? `${city.nameBn}, ${city.districtBn} জেলা`
                : `${city.name}, ${city.district} District`}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl lg:text-[2.75rem]">
            {pick(
              "Home services in Sylhet",
              "সিলেটের হোম সার্ভিসসমূহ",
            )}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-fg-secondary">
            {pick(
              "Compare service scope, typical visit duration, and clearly labeled sample BDT (৳) estimates across eight categories—no account required to browse.",
              "আটটি ক্যাটাগরিতে কাজের পরিধি, আনুমানিক সময় এবং টাকা (৳)-এ নমুনা খরচের ধারণা দেখে নিন—কোনো অ্যাকাউন্ট ছাড়াই।",
            )}
          </p>
        </div>

        {/* Editable Sylhet Location Selector */}
        <div className="w-full max-w-xs shrink-0 rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-3.5">
          <Select
            label={pick(
              "Preferred Sylhet area (sample)",
              "পছন্দের সিলেটের এলাকা (নমুনা)",
            )}
            value={selectedAreaId}
            onValueChange={setSelectedAreaId}
            options={areaOptions}
          />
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
  const { locale, pick } = useLanguage();

  return (
    <>
      <Breadcrumbs
        items={[
          { label: pick("Home", "হোম"), href: "/" },
          { label: pick("Services", "সার্ভিস"), href: "/services" },
          { label: locale === "bn" ? category.nameBn : category.name },
        ]}
      />

      <header className="mt-6 grid grid-cols-1 items-center gap-8 border-b border-border-subtle pb-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p
            lang={locale === "bn" ? "en" : "bn"}
            className="text-sm font-medium text-brand-ink"
          >
            {locale === "bn" ? category.name : category.nameBn}
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl lg:text-[2.75rem]">
            {locale === "bn"
              ? `${category.nameBn} — সিলেট`
              : `${category.name} services in Sylhet`}
          </h1>
          <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-fg-secondary">
            {category.shortDescription}{" "}
            {pick(
              "Every listing clearly outlines what is included, exclusions, and illustrative BDT sample estimates.",
              "প্রতিটি সার্ভিসে কী অন্তর্ভুক্ত, কী নয় এবং আনুমানিক নমুনা খরচ স্পষ্টভাবে উল্লেখ আছে।",
            )}
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-subtle">
            <Image
              src={category.imageSrc}
              alt={category.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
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
          { label: pick("Services", "সার্ভিস"), href: "/services" },
          { label: pick("Search", "অনুসন্ধান") },
        ]}
      />

      <header className="mt-5 max-w-3xl">
        <h1 className="font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl">
          {pick("Search Sylhet home services", "সিলেটের হোম সার্ভিস খুঁজুন")}
        </h1>
        <p className="mt-2.5 text-base leading-relaxed text-fg-secondary">
          {pick(
            "Filter across all eight Sylhet home service categories by keyword, sample neighborhood, scheduling tier, or illustrative BDT estimate.",
            "কীওয়ার্ড, নমুনা এলাকা, সময়সূচি বা আনুমানিক খরচের ভিত্তিতে সিলেটের আটটি সার্ভিস ক্যাটাগরি ফিল্টার করুন।",
          )}
        </p>
      </header>
    </>
  );
}
