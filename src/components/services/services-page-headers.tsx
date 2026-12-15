"use client";

import * as React from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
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
          { label: pick("Services", "সেবাসমূহ") },
        ]}
      />

      <header className="mt-6 flex flex-col justify-between gap-6 border-b border-border-subtle pb-8 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.09em] text-brand-ink">
            <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <BilingualText
              en={`${city.name}, ${city.district}`}
              bn={`${city.nameBn}, ${city.districtBn}`}
              bothLayout="inline"
            />
          </p>

          <BilingualText
            as="h1"
            tKey="services.sylhetServicesHeading"
            bothLayout="stacked"
            className="nf-h1 mt-2.5 text-fg-primary"
            bnClassName="mt-1.5 text-lg font-semibold text-fg-secondary sm:text-xl"
          />

          <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-fg-secondary">
            <BilingualText
              en="Browse clear service scopes and affordable starter demonstration estimates in BDT (৳)—with no account required to explore."
              bn="স্পষ্ট কাজের পরিধি ও সাশ্রয়ী প্রাথমিক নমুনা মূল্য (৳) দেখে আপনার প্রয়োজনীয় সেবা বেছে নিন—কোনো অ্যাকাউন্ট ছাড়াই।"
            />
          </p>
        </div>

        <div className="w-full max-w-xs shrink-0">
          <Select
            label={pick(
              "Select Location (Sylhet)",
              "এলাকা নির্বাচন করুন (সিলেট)",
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
          { label: pick("Services", "সেবাসমূহ"), href: "/services" },
          { label: locale === "bn" ? category.nameBn : category.name },
        ]}
      />

      <header className="mt-6 grid grid-cols-1 items-center gap-8 border-b border-border-subtle pb-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.09em] text-brand-ink">
            <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <BilingualText
              en="Sylhet City, Bangladesh"
              bn="সিলেট সিটি, বাংলাদেশ"
              bothLayout="inline"
            />
          </p>

          {/* Single semantic H1 supporting all 3 modes (EN + BN stacked in Both mode) */}
          <BilingualText
            as="h1"
            en={category.name}
            bn={category.nameBn}
            bothLayout="stacked"
            className="nf-h1 mt-2.5 text-fg-primary"
            bnClassName="mt-1.5 text-xl font-semibold text-fg-secondary sm:text-2xl"
          />

          <p className="mt-3.5 max-w-[56ch] text-base leading-relaxed text-fg-secondary">
            {pick(
              category.shortDescription,
              category.shortDescriptionBn ?? category.shortDescription,
            )}{" "}
            <BilingualText
              en="Every listing outlines what is included, what is excluded, and transparent starter BDT demonstration estimates."
              bn="প্রতিটি সেবায় কী অন্তর্ভুক্ত, কী নয় এবং স্পষ্ট প্রাথমিক নমুনা খরচ উল্লেখ আছে।"
            />
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)] bg-subtle shadow-[var(--shadow-sm)]">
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
            en="Search in English, বাংলা, or Banglish (such as AC service, ফ্যান চলে না, pani mistiri) and filter by area or pricing."
            bn="ইংরেজি, বাংলা বা বাংলিশে (যেমন: এসি সার্ভিসিং, ফ্যান ঘুরে না, pani mistiri) সেবা খুঁজুন এবং এলাকা অনুযায়ী ফিল্টার করুন।"
          />
        </p>
      </header>
    </>
  );
}
