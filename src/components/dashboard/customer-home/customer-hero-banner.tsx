"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, MapPin, Search, X } from "lucide-react";
import { useDemoMarketplace } from "@/components/demo/demo-marketplace-provider";
import { useLanguage } from "@/components/i18n/language-provider";
import { MOCK_SERVICE_AREAS } from "@/data/mock-areas";
import {
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";
import { getEffectiveCatalogServices } from "@/lib/demo-marketplace";
import { formatDemoPriceSummary } from "@/lib/pricing";
import { searchServices } from "@/lib/search";
import { cn } from "@/lib/cn";
import type { ServiceCategorySlug } from "@/types/domain";

const POPULAR_CHIPS: Array<{ en: string; bn: string; query: string }> = [
  { en: "AC Servicing", bn: "এসি সার্ভিসিং", query: "ac servicing" },
  { en: "Electrician", bn: "ইলেকট্রিশিয়ান", query: "electrical" },
  { en: "Plumbing", bn: "প্লাম্বিং", query: "plumbing" },
  { en: "Home Cleaning", bn: "হোম ক্লিনিং", query: "cleaning" },
  { en: "Fridge Repair", bn: "ফ্রিজ মেরামত", query: "refrigerator" },
];

function getTimeGreeting(pick: <T,>(en: T, bn: T) => T, firstName: string) {
  const hour = new Date().getHours();
  if (hour < 12) return pick(`Good morning, ${firstName}`, `সুপ্রভাত, ${firstName}`);
  if (hour < 17) return pick(`Good afternoon, ${firstName}`, `শুভ অপরাহ্ণ, ${firstName}`);
  return pick(`Good evening, ${firstName}`, `শুভ সন্ধ্যা, ${firstName}`);
}

export interface CustomerHeroBannerProps {
  customerName: string;
  selectedAreaId: string;
  onAreaChange: (areaId: string) => void;
}

export function CustomerHeroBanner({
  customerName,
  selectedAreaId,
  onAreaChange,
}: CustomerHeroBannerProps) {
  const router = useRouter();
  const { mode, locale, pick } = useLanguage();
  const { state: marketplace } = useDemoMarketplace();

  const [query, setQuery] = React.useState("");
  const [openDropdown, setOpenDropdown] = React.useState(false);
  const [greeting, setGreeting] = React.useState(() =>
    pick(
      `Welcome back, ${customerName.trim().split(/\s+/)[0] || customerName}`,
      `স্বাগতম, ${customerName.trim().split(/\s+/)[0] || customerName}`,
    ),
  );

  React.useEffect(() => {
    const first = customerName.trim().split(/\s+/)[0] || customerName;
    setGreeting(getTimeGreeting(pick, first));
  }, [customerName, pick]);

  const effectiveServices = React.useMemo(
    () =>
      getEffectiveCatalogServices(
        MOCK_SAMPLE_SERVICES,
        marketplace.serviceOverrides,
      ),
    [marketplace.serviceOverrides],
  );

  const categoryLookup = React.useMemo(() => {
    const map = new Map<ServiceCategorySlug, { en: string; bn: string }>();
    for (const c of MOCK_SERVICE_CATEGORIES) {
      map.set(c.slug, { en: c.name, bn: c.nameBn });
    }
    return map;
  }, []);

  const searchHits = React.useMemo(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    return searchServices(effectiveServices, q, categoryLookup, 6).map(
      (h) => h.service,
    );
  }, [effectiveServices, query, categoryLookup]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (selectedAreaId) params.set("area", selectedAreaId);
    setOpenDropdown(false);
    router.push(`/services?${params.toString()}`);
  };

  return (
    <section
      aria-label={pick("Customer service search", "সেবা অনুসন্ধান")}
      className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#1E40AF] via-[#2563EB] to-[#3B82F6] p-6 text-white shadow-[0_14px_34px_rgba(37,99,235,0.22)] dark:from-[#0E1E38] dark:via-[#152E58] dark:to-[#1E40AF] dark:shadow-[0_14px_34px_rgba(0,0,0,0.4)] sm:p-8 lg:p-10"
    >
      {/* Subtle Ambient Light Circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-16 h-60 w-60 rounded-full bg-[#93C5FD]/20 blur-3xl"
      />

      <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left: Greeting, Location, Search & Chips */}
        <div className="space-y-5 lg:col-span-7">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full bg-white/18 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                {greeting}
              </span>

              <label className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white/95 ring-1 ring-white/25 transition-colors focus-within:bg-white/25">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="sr-only">
                  {pick("Select Sylhet area", "সিলেটের এলাকা নির্বাচন করুন")}
                </span>
                <select
                  value={selectedAreaId}
                  onChange={(e) => onAreaChange(e.target.value)}
                  className="max-w-[165px] cursor-pointer bg-transparent text-xs font-semibold text-white focus:outline-none [&>option]:bg-white [&>option]:text-[#0F172A] dark:[&>option]:bg-[#182638] dark:[&>option]:text-[#F4F6FB]"
                >
                  {MOCK_SERVICE_AREAS.map((area) => (
                    <option key={area.id} value={area.id}>
                      {mode === "bn"
                        ? `${area.nameBn}, সিলেট`
                        : `${area.name}, Sylhet`}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <h1
              lang={mode}
              className={cn(
                "text-2xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-3xl lg:text-[2.35rem]",
                mode === "bn" && "font-bangla leading-[1.3]",
              )}
            >
              {pick(
                "What service do you need today?",
                "আজ আপনার কোন হোম সার্ভিস প্রয়োজন?",
              )}
            </h1>
            <p className="max-w-xl text-sm text-blue-100 sm:text-[15px]">
              {pick(
                "Search 120+ home repair, cleaning, electrical, plumbing, and AC services across Sylhet.",
                "সিলেটের ১২০+ হোম রিপেয়ার, ক্লিনিং, ইলেকট্রিক্যাল, প্লাম্বিং ও এসি সেবা খুঁজুন।",
              )}
            </p>
          </div>

          {/* Search Bar + Live Dropdown */}
          <div className="relative max-w-2xl">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-2 rounded-[18px] bg-white p-2 shadow-[0_8px_24px_rgba(15,23,42,0.16)] dark:bg-surface sm:flex-row sm:items-center"
            >
              <div className="relative flex flex-1 items-center">
                <Search
                  className="pointer-events-none absolute left-3.5 h-[18px] w-[18px] text-[#64748B] dark:text-fg-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  role="combobox"
                  aria-expanded={openDropdown && searchHits.length > 0}
                  aria-controls="customer-hero-search-results"
                  aria-label={pick(
                    "Search home services",
                    "হোম সার্ভিস খুঁজুন",
                  )}
                  value={query}
                  onFocus={() => setOpenDropdown(true)}
                  onBlur={() =>
                    window.setTimeout(() => setOpenDropdown(false), 180)
                  }
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setOpenDropdown(true);
                  }}
                  placeholder={pick(
                    "Search AC servicing, fan repair, plumber, cleaning...",
                    "খুঁজুন: এসি সার্ভিসিং, ফ্যান মেরামত, প্লাম্বার, ক্লিনিং...",
                  )}
                  className="h-11 w-full rounded-[12px] bg-transparent pl-10 pr-8 text-sm font-medium text-[#0F172A] placeholder:text-[#64748B] focus:outline-none dark:text-fg-primary dark:placeholder:text-fg-muted"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label={pick("Clear search", "সার্চ মুছুন")}
                    className="absolute right-1.5 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#64748B] hover:bg-slate-100 hover:text-[#0F172A] dark:text-fg-muted dark:hover:bg-muted dark:hover:text-fg-primary"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#2563EB] px-6 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1E40AF] active:scale-[0.98] motion-reduce:transform-none"
              >
                <span>{pick("Search", "খুঁজুন")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            {/* Instant Catalog Dropdown */}
            {openDropdown && searchHits.length > 0 ? (
              <ul
                id="customer-hero-search-results"
                role="listbox"
                className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.18)] dark:border-border-subtle dark:bg-surface"
              >
                {searchHits.map((svc) => (
                  <li key={svc.id} role="option" aria-selected={false}>
                    <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-3.5 py-2.5 last:border-b-0 hover:bg-[#F8FAFC] dark:border-border-subtle/70 dark:hover:bg-muted/60">
                      <Link
                        href={`/services/${svc.slug}`}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          setOpenDropdown(false);
                          router.push(`/services/${svc.slug}`);
                        }}
                        className="flex min-w-0 flex-1 items-center gap-3"
                      >
                        <div className="relative h-10 w-12 shrink-0 overflow-hidden rounded-[10px] bg-slate-100 dark:bg-subtle">
                          {svc.imageSrc ? (
                            <Image
                              src={svc.imageSrc}
                              alt={mode === "bn" ? svc.titleBn : svc.title}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          ) : null}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#0F172A] dark:text-fg-primary">
                            {mode === "bn" ? svc.titleBn : svc.title}
                          </p>
                          <p className="text-xs font-medium text-[#64748B] dark:text-fg-muted">
                            {formatDemoPriceSummary(svc, locale)}
                          </p>
                        </div>
                      </Link>
                      <button
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          setOpenDropdown(false);
                          router.push(
                            `/book?service=${encodeURIComponent(svc.slug)}&area=${encodeURIComponent(selectedAreaId)}`,
                          );
                        }}
                        className="shrink-0 cursor-pointer rounded-[9px] bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#2563EB] hover:bg-[#2563EB] hover:text-white dark:bg-brand-wash dark:text-brand-ink"
                      >
                        {pick("Book", "বুক")}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* Popular Search Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-blue-100/90">
              {pick("Popular:", "জনপ্রিয়:")}
            </span>
            {POPULAR_CHIPS.map((chip) => (
              <button
                key={chip.query}
                type="button"
                onClick={() => {
                  const params = new URLSearchParams({ q: chip.query });
                  if (selectedAreaId) params.set("area", selectedAreaId);
                  router.push(`/services?${params.toString()}`);
                }}
                className="cursor-pointer rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/25 transition-colors hover:bg-white hover:text-[#1E40AF]"
              >
                {pick(chip.en, chip.bn)}
              </button>
            ))}
          </div>
        </div>

        {/* Right: 3D Blue-and-White Home Service Illustration */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[380px] overflow-hidden rounded-[22px] bg-white/95 p-2 shadow-[0_20px_48px_rgba(15,23,42,0.22)] ring-1 ring-white/40 dark:bg-surface/95">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#EFF6FF] dark:bg-[#14233C]">
              <Image
                src="/images/dashboard/customer-hero-3d-v2.png"
                alt={pick(
                  "3D modern home and blue repair toolbox illustration",
                  "আধুনিক ঘর ও নীল মেরামত টুলবক্সের ৩ডি ইলাস্ট্রেশন",
                )}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 380px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
