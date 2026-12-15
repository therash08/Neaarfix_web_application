"use client";

import * as React from "react";
import Link from "next/link";
import { Clock, Trash2, ArrowUpRight } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { LocalizedPrice } from "@/components/shared/localized-price";
import { getServiceById } from "@/data/mock-services";
import type { ServiceItem } from "@/types/domain";

const STORAGE_KEY = "nearfix_recent_services_v1";
const MAX_RECENT = 6;

/**
 * Stores ONLY non-sensitive public service IDs in browser localStorage.
 * Never stores personal addresses, phone numbers, or authentication details.
 */
export function recordRecentlyViewedService(serviceId: string): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const prev: string[] = raw ? (JSON.parse(raw) as string[]) : [];
    const next = [serviceId, ...prev.filter((id) => id !== serviceId)].slice(
      0,
      MAX_RECENT,
    );
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota / private mode errors cleanly
  }
}

export function RecentlyViewedServices({
  excludeServiceId,
}: {
  excludeServiceId?: string;
}) {
  const { pick } = useLanguage();
  const [ids, setIds] = React.useState<string[]>([]);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setIds(parsed.filter((x): x is string => typeof x === "string"));
        }
      }
    } catch {
      setIds([]);
    }
  }, []);

  const services = React.useMemo(
    () =>
      ids
        .filter((id) => id !== excludeServiceId)
        .map((id) => getServiceById(id))
        .filter((s): s is ServiceItem => Boolean(s)),
    [ids, excludeServiceId],
  );

  const handleClear = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setIds([]);
  };

  if (services.length === 0) return null;

  return (
    <section
      aria-labelledby="recently-viewed-heading"
      className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-brand" aria-hidden="true" />
          <BilingualText
            as="h2"
            en="Recently Viewed Services"
            bn="সম্প্রতি দেখা সেবাসমূহ"
            bothLayout="inline"
            className="text-base font-bold text-fg-primary"
          />
        </div>
        <button
          type="button"
          onClick={handleClear}
          className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-[var(--radius-md)] px-2.5 text-xs font-semibold text-fg-muted transition-colors hover:bg-subtle hover:text-fg-primary"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{pick("Clear history", "ইতিহাস মুছুন")}</span>
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Link
            key={service.id}
            href={`/services/${service.slug}`}
            className="group flex items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-border-subtle bg-canvas p-3.5 transition-colors hover:border-brand-border hover:bg-brand-wash/30"
          >
            <div className="min-w-0">
              <BilingualText
                as="p"
                en={service.title}
                bn={service.titleBn}
                bothLayout="stacked"
                className="truncate text-sm font-bold text-fg-primary group-hover:text-brand"
                bnClassName="truncate text-xs font-medium text-fg-secondary"
              />
              <div className="mt-1">
                <LocalizedPrice
                  minBDT={service.estimatedMinBDT}
                  maxBDT={service.estimatedMaxBDT}
                  pricingModel={service.pricingModel}
                />
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-fg-muted group-hover:text-brand"
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
