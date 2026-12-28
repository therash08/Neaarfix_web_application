"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bug,
  Camera,
  Hammer,
  Laptop,
  LayoutGrid,
  Paintbrush,
  Refrigerator,
  Sparkles,
  WashingMachine,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import { useDemoMarketplace } from "@/components/demo/demo-marketplace-provider";
import { useLanguage } from "@/components/i18n/language-provider";
import { MOCK_SAMPLE_SERVICES } from "@/data/mock-services";
import { getEffectiveCatalogServices } from "@/lib/demo-marketplace";
import { formatLocalizedNumber } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { ServiceCategorySlug } from "@/types/domain";

interface CategoryTileDef {
  id: string;
  slug?: ServiceCategorySlug;
  href: string;
  en: string;
  bn: string;
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  tileBg: string;
  iconBg: string;
  iconColor: string;
}

const DASHBOARD_CATEGORY_TILES: CategoryTileDef[] = [
  {
    id: "ac-repair",
    slug: "ac-repair",
    href: "/services/category/ac-repair",
    en: "AC Repair",
    bn: "এসি মেরামত",
    Icon: Wind,
    tileBg: "bg-[#EFF6FF]/75 hover:border-blue-300 dark:bg-blue-950/30 dark:hover:border-blue-700",
    iconBg: "bg-[#DBEAFE] dark:bg-blue-900/60",
    iconColor: "text-[#2563EB] dark:text-blue-300",
  },
  {
    id: "home-cleaning",
    slug: "home-cleaning",
    href: "/services/category/home-cleaning",
    en: "Home Cleaning",
    bn: "হোম ক্লিনিং",
    Icon: Sparkles,
    tileBg: "bg-[#F5F3FF]/80 hover:border-violet-300 dark:bg-violet-950/30 dark:hover:border-violet-700",
    iconBg: "bg-[#EDE9FE] dark:bg-violet-900/60",
    iconColor: "text-[#6D28D9] dark:text-violet-300",
  },
  {
    id: "electrical",
    slug: "electrical",
    href: "/services/category/electrical",
    en: "Electrical",
    bn: "ইলেকট্রিক্যাল",
    Icon: Zap,
    tileBg: "bg-[#FFFBEB]/85 hover:border-amber-300 dark:bg-amber-950/30 dark:hover:border-amber-700",
    iconBg: "bg-[#FEF3C7] dark:bg-amber-900/60",
    iconColor: "text-[#B45309] dark:text-amber-300",
  },
  {
    id: "plumbing",
    slug: "plumbing",
    href: "/services/category/plumbing",
    en: "Plumbing",
    bn: "প্লাম্বিং",
    Icon: Wrench,
    tileBg: "bg-[#ECFDF5]/85 hover:border-emerald-300 dark:bg-emerald-950/30 dark:hover:border-emerald-700",
    iconBg: "bg-[#D1FAE5] dark:bg-emerald-900/60",
    iconColor: "text-[#059669] dark:text-emerald-300",
  },
  {
    id: "refrigerator",
    slug: "refrigerator",
    href: "/services/category/refrigerator",
    en: "Refrigerator",
    bn: "ফ্রিজ মেরামত",
    Icon: Refrigerator,
    tileBg: "bg-[#ECFEFF]/85 hover:border-cyan-300 dark:bg-cyan-950/30 dark:hover:border-cyan-700",
    iconBg: "bg-[#CFFAFE] dark:bg-cyan-900/60",
    iconColor: "text-[#0891B2] dark:text-cyan-300",
  },
  {
    id: "washing-machine",
    slug: "washing-machine",
    href: "/services/category/washing-machine",
    en: "Washing Machine",
    bn: "ওয়াশিং মেশিন",
    Icon: WashingMachine,
    tileBg: "bg-[#EEF2FF]/85 hover:border-indigo-300 dark:bg-indigo-950/30 dark:hover:border-indigo-700",
    iconBg: "bg-[#E0E7FF] dark:bg-indigo-900/60",
    iconColor: "text-[#4338CA] dark:text-indigo-300",
  },
  {
    id: "painting",
    slug: "painting",
    href: "/services/category/painting",
    en: "Painting",
    bn: "পেইন্টিং",
    Icon: Paintbrush,
    tileBg: "bg-[#FFF7ED]/85 hover:border-orange-300 dark:bg-orange-950/30 dark:hover:border-orange-700",
    iconBg: "bg-[#FFEDD5] dark:bg-orange-900/60",
    iconColor: "text-[#C2410C] dark:text-orange-300",
  },
  {
    id: "carpentry",
    slug: "carpentry",
    href: "/services/category/carpentry",
    en: "Carpentry",
    bn: "কার্পেন্ট্রি",
    Icon: Hammer,
    tileBg: "bg-[#FEFCE8]/85 hover:border-yellow-300 dark:bg-yellow-950/25 dark:hover:border-yellow-700",
    iconBg: "bg-[#FEF9C3] dark:bg-yellow-900/55",
    iconColor: "text-[#A16207] dark:text-yellow-300",
  },
  {
    id: "cctv-smart-home",
    slug: "cctv-smart-home",
    href: "/services/category/cctv-smart-home",
    en: "CCTV Install",
    bn: "সিসিটিভি",
    Icon: Camera,
    tileBg: "bg-[#F0F9FF]/85 hover:border-sky-300 dark:bg-sky-950/30 dark:hover:border-sky-700",
    iconBg: "bg-[#E0F2FE] dark:bg-sky-900/60",
    iconColor: "text-[#0284C7] dark:text-sky-300",
  },
  {
    id: "computer-networking",
    slug: "computer-networking",
    href: "/services/category/computer-networking",
    en: "Computer Repair",
    bn: "কম্পিউটার",
    Icon: Laptop,
    tileBg: "bg-[#F8FAFC] hover:border-slate-300 dark:bg-slate-800/45 dark:hover:border-slate-600",
    iconBg: "bg-[#E2E8F0] dark:bg-slate-700/70",
    iconColor: "text-[#334155] dark:text-slate-200",
  },
  {
    id: "pest-control",
    slug: "pest-control",
    href: "/services/category/pest-control",
    en: "Pest Control",
    bn: "পেস্ট কন্ট্রোল",
    Icon: Bug,
    tileBg: "bg-[#FFF1F2]/85 hover:border-rose-300 dark:bg-rose-950/30 dark:hover:border-rose-700",
    iconBg: "bg-[#FFE4E6] dark:bg-rose-900/60",
    iconColor: "text-[#E11D48] dark:text-rose-300",
  },
  {
    id: "all-services",
    href: "/services",
    en: "All Services",
    bn: "সকল সেবা",
    Icon: LayoutGrid,
    tileBg: "bg-[#EFF6FF] hover:border-[#2563EB] dark:bg-brand-wash/60 dark:hover:border-brand",
    iconBg: "bg-[#2563EB] text-white",
    iconColor: "text-white",
  },
];

export function CustomerCategoryGrid({
  selectedAreaId,
}: {
  selectedAreaId?: string;
}) {
  const { mode, locale, pick } = useLanguage();
  const { state: marketplace } = useDemoMarketplace();

  const counts = React.useMemo(() => {
    const effective = getEffectiveCatalogServices(
      MOCK_SAMPLE_SERVICES,
      marketplace.serviceOverrides,
    );
    const map = new Map<string, number>();
    for (const svc of effective) {
      map.set(svc.category, (map.get(svc.category) ?? 0) + 1);
      for (const sec of svc.secondaryCategories ?? []) {
        map.set(sec, (map.get(sec) ?? 0) + 1);
      }
    }
    return { map, total: effective.length };
  }, [marketplace.serviceOverrides]);

  return (
    <section
      aria-labelledby="customer-categories-heading"
      className="space-y-4"
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2
            id="customer-categories-heading"
            lang={mode}
            className={cn(
              "text-xl font-bold tracking-[-0.015em] text-[#0F172A] dark:text-fg-primary sm:text-2xl",
              mode === "bn" && "font-bangla",
            )}
          >
            {pick("Service Categories", "সেবার বিভাগসমূহ")}
          </h2>
          <p className="mt-0.5 text-xs text-[#64748B] dark:text-fg-muted sm:text-sm">
            {pick(
              "Choose a category to explore Sylhet home services and starter BDT estimates.",
              "সিলেটের হোম সার্ভিস ও প্রাথমিক মূল্য দেখতে একটি বিভাগ নির্বাচন করুন।",
            )}
          </p>
        </div>
        <Link
          href={selectedAreaId ? `/services?area=${encodeURIComponent(selectedAreaId)}` : "/services"}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline dark:text-brand-ink sm:text-sm"
        >
          <span>{pick("View all 30", "সব ৩০টি দেখুন")}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Desktop 6 cols | Tablet 4 cols | Mobile 3 cols */}
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3.5 lg:grid-cols-6 lg:gap-4">
        {DASHBOARD_CATEGORY_TILES.map((tile) => {
          const Icon = tile.Icon;
          const count = tile.slug
            ? (counts.map.get(tile.slug) ?? 0)
            : counts.total;
          const href =
            tile.slug && selectedAreaId
              ? `${tile.href}?area=${encodeURIComponent(selectedAreaId)}`
              : tile.href;

          return (
            <Link
              key={tile.id}
              href={href}
              className={cn(
                "group flex flex-col items-center justify-center gap-2 rounded-[18px] border border-slate-200/75 p-3 text-center shadow-[0_2px_8px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_10px_22px_rgba(37,99,235,0.1)] motion-reduce:transform-none dark:border-border-subtle sm:p-4",
                tile.tileBg,
              )}
            >
              <span
                className={cn(
                  "inline-flex h-11 w-11 items-center justify-center rounded-[14px] transition-transform duration-200 group-hover:scale-110 motion-reduce:transform-none sm:h-12 sm:w-12",
                  tile.iconBg,
                )}
              >
                <Icon className={cn("h-5 w-5 sm:h-6 sm:w-6", tile.iconColor)} aria-hidden={true} />
              </span>

              <div className="min-w-0">
                <span
                  lang={mode}
                  className={cn(
                    "block text-[12px] font-semibold leading-snug text-[#0F172A] dark:text-fg-primary sm:text-[13px]",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  {pick(tile.en, tile.bn)}
                </span>
                <span className="mt-0.5 block text-[10.5px] font-medium text-[#64748B] dark:text-fg-muted">
                  {formatLocalizedNumber(count, locale)}{" "}
                  {pick("services", "টি সেবা")}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
