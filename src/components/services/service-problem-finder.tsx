"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, Search, X } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { LocalizedPrice } from "@/components/shared/localized-price";
import {
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";
import { findServicesForProblem } from "@/i18n/search-aliases";
import type { ServiceCategorySlug } from "@/types/domain";

const EXAMPLE_PROBLEMS = [
  {
    id: "prob-fan",
    en: "My ceiling fan spins very slowly",
    bn: "আমার ফ্যান খুব আস্তে ঘোরে।",
  },
  {
    id: "prob-basin",
    en: "Water is stuck in the bathroom basin",
    bn: "বাথরুমের বেসিনে পানি আটকে আছে।",
  },
  {
    id: "prob-fridge",
    en: "Refrigerator is not cooling properly",
    bn: "ফ্রিজ ঠান্ডা হচ্ছে না।",
  },
  {
    id: "prob-damp",
    en: "Water seeping through home wall",
    bn: "বাসার দেয়ালে পানি আসে।",
  },
] as const;

export function ServiceProblemFinder({
  onRequestCustom,
}: {
  onRequestCustom?: (problemText: string) => void;
}) {
  const { mode, pick } = useLanguage();
  const [problemInput, setProblemInput] = React.useState("");

  const categoryMap = React.useMemo(() => {
    const map = new Map<ServiceCategorySlug, { en: string; bn: string }>();
    for (const c of MOCK_SERVICE_CATEGORIES) {
      map.set(c.slug, { en: c.name, bn: c.nameBn });
    }
    return map;
  }, []);

  const matches = React.useMemo(
    () => findServicesForProblem(MOCK_SAMPLE_SERVICES, problemInput, categoryMap, 4),
    [problemInput, categoryMap],
  );

  const hasQuery = problemInput.trim().length > 0;

  return (
    <details
      className="group rounded-[var(--radius-lg)] border border-border-subtle bg-surface"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 sm:px-6 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0">
          <BilingualText
            as="span"
            en="Not sure which service you need? Describe your problem"
            bn="কোন সেবা লাগবে বুঝতে পারছেন না? সমস্যাটি লিখুন"
            bothLayout="inline"
            className="text-sm font-semibold text-fg-primary sm:text-[15px]"
          />
          <p className="mt-0.5 text-xs text-fg-muted">
            {pick(
              "Describe the issue in English, বাংলা, or Banglish to find matching services.",
              "ইংরেজি, বাংলা বা বাংলিশে আপনার সমস্যাটি লিখুন।",
            )}
          </p>
        </div>
        <ChevronDown
          className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-150 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <div className="border-t border-border-subtle px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
        <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted"
          aria-hidden="true"
        />
        <input
          type="text"
          aria-label={pick("Describe your household problem", "আপনার বাসার সমস্যাটি লিখুন")}
          value={problemInput}
          onChange={(e) => setProblemInput(e.target.value)}
          placeholder={pick(
            "e.g. আমার ফ্যান খুব আস্তে ঘোরে / fridge thanda hoy na / basin block...",
            "যেমন: আমার ফ্যান খুব আস্তে ঘোরে, বাথরুমের বেসিনে পানি আটকে আছে, ফ্রিজ ঠান্ডা হচ্ছে না...",
          )}
          className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-surface pl-10 pr-10 text-sm text-fg-primary placeholder:text-fg-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-focus-ring/20"
        />
        {hasQuery ? (
          <button
            type="button"
            onClick={() => setProblemInput("")}
            aria-label={pick("Clear problem description", "সমস্যার বিবরণ মুছুন")}
            className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-fg-muted hover:bg-subtle hover:text-fg-primary"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {/* Quick Problem Example Pills */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-fg-muted">
          {pick("Examples:", "উদাহরণ:")}
        </span>
        {EXAMPLE_PROBLEMS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            onClick={() => setProblemInput(mode === "en" ? ex.en : ex.bn)}
            className="cursor-pointer rounded-[var(--radius-sm)] bg-subtle px-2.5 py-1.5 text-xs font-medium text-fg-secondary transition-colors hover:bg-brand-soft hover:text-brand-ink"
          >
            {mode === "en" ? ex.en : ex.bn}
          </button>
        ))}
      </div>

      {/* Matched Service Recommendations */}
      {hasQuery ? (
        <div className="mt-5 border-t border-border-subtle pt-4">
          {matches.length > 0 ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <BilingualText
                  as="h3"
                  en="Recommended Services"
                  bn="প্রস্তাবিত সেবাসমূহ"
                  bothLayout="inline"
                  className="text-sm font-bold text-fg-primary"
                />
                <span className="text-[11px] text-fg-muted">
                  {pick(
                    "Suggested from keywords — technical diagnosis is confirmed on site.",
                    "বিবরণের ভিত্তিতে প্রস্তাবিত — চূড়ান্ত ত্রুটি সরেজমিনে নির্ণয় করা হয়।",
                  )}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {matches.map(({ service }) => (
                  <Link
                    key={service.id}
                    href={`/services/${service.slug}`}
                    className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-border-subtle bg-canvas p-3.5 transition-all hover:-translate-y-0.5 hover:border-brand hover:shadow-[var(--shadow-sm)]"
                  >
                    <div>
                      <BilingualText
                        as="p"
                        en={service.title}
                        bn={service.titleBn}
                        bothLayout="stacked"
                        className="text-sm font-bold text-fg-primary group-hover:text-brand"
                        bnClassName="mt-0.5 text-xs font-medium text-fg-secondary"
                      />
                    </div>
                    <div className="mt-3 flex items-end justify-between gap-2 pt-2">
                      <LocalizedPrice
                        minBDT={service.estimatedMinBDT}
                        maxBDT={service.estimatedMaxBDT}
                        pricingModel={service.pricingModel}
                      />
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-fg-muted group-hover:text-brand"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-start justify-between gap-3 rounded-[var(--radius-lg)] border border-border-subtle bg-canvas p-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-fg-primary">
                  {pick(
                    "No exact service match found for this description.",
                    "এই বিবরণের সাথে সরাসরি মিল থাকা সেবা পাওয়া যায়নি।",
                  )}
                </p>
                <p className="mt-0.5 text-xs text-fg-secondary">
                  {pick(
                    "Send it as a Custom Service Enquiry and our Sylhet desk will guide you.",
                    "কাস্টম সেবার অনুরোধ হিসেবে পাঠান—আমাদের সিলেট ডেস্ক আপনাকে সহায়তা করবে।",
                  )}
                </p>
              </div>
              <a
                href="#custom-service-request"
                onClick={() => onRequestCustom?.(problemInput)}
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-[var(--radius-md)] bg-brand-button px-4 text-xs font-semibold text-on-brand hover:bg-brand-button-hover"
              >
                <span>{pick("Request Custom Service", "কাস্টম সেবা অনুরোধ")}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      ) : null}
      </div>
    </details>
  );
}
