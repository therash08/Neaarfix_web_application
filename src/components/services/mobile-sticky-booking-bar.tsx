"use client";

import * as React from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { LinkButton } from "@/components/ui";
import { getAreaById } from "@/data/mock-areas";
import {
  formatServiceItemPrice,
  PRICING_MODEL_LABELS,
} from "@/data/service-pricing";
import { isQuoteOnlyService } from "@/lib/pricing";
import type { ServiceItem } from "@/types/domain";

export interface MobileStickyBookingBarProps {
  service: ServiceItem;
}

/**
 * Mobile-only sticky booking bar on individual service details pages.
 * Positioned strictly ABOVE MobileBottomNav (64px + safe-area) so the two bars never overlap.
 */
export function MobileStickyBookingBar({
  service,
}: MobileStickyBookingBarProps) {
  const { locale, pick } = useLanguage();
  const { selectedAreaId } = usePublicShell();
  const activeArea = getAreaById(selectedAreaId);
  const areaLabel = locale === "bn" ? activeArea.nameBn : activeArea.name;
  const isQuote = isQuoteOnlyService(service);
  const bookHref = `/book?service=${encodeURIComponent(service.slug)}&area=${encodeURIComponent(selectedAreaId)}`;

  return (
    <div className="fixed inset-x-0 bottom-[calc(64px+env(safe-area-inset-bottom))] z-30 border-t border-border-subtle bg-surface/96 px-4 py-2.5 shadow-[0_-4px_12px_rgba(23,43,67,0.06)] backdrop-blur-sm lg:hidden">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="block truncate text-[11px] text-fg-muted">
            {PRICING_MODEL_LABELS[service.pricingModel][locale]} · {areaLabel}
          </span>
          <span className="font-mono text-[15px] font-semibold tabular-nums text-fg-primary">
            {formatServiceItemPrice(service, locale)}
          </span>
        </div>

        <LinkButton
          href={bookHref}
          size="md"
          rightIcon={<ArrowRight size={15} aria-hidden={true} />}
        >
          {isQuote
            ? pick("Request Quote", "কোটেশন")
            : pick("Book Now", "বুক করুন")}
        </LinkButton>
      </div>
    </div>
  );
}
