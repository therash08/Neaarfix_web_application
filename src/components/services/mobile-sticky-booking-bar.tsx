"use client";

import * as React from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { Button } from "@/components/ui";
import { getAreaById } from "@/data/mock-areas";
import { formatBDTRange } from "@/lib/format";
import type { ServiceItem } from "@/types/domain";

export interface MobileStickyBookingBarProps {
  service: ServiceItem;
}

/**
 * Mobile-only sticky booking bar on individual service details pages.
 */
export function MobileStickyBookingBar({
  service,
}: MobileStickyBookingBarProps) {
  const { locale, pick } = useLanguage();
  const { openBooking, selectedAreaId } = usePublicShell();
  const activeArea = getAreaById(selectedAreaId);
  const areaLabel = locale === "bn" ? activeArea.nameBn : activeArea.name;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border-default bg-surface/95 px-4 py-3 backdrop-blur-sm lg:hidden">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="block truncate text-[11px] text-fg-muted">
            {pick(
              `Sample estimate · ${areaLabel}, Sylhet`,
              `নমুনা খরচ · ${areaLabel}, সিলেট`,
            )}
          </span>
          <span className="font-mono text-base font-medium tabular-nums text-fg-primary">
            {formatBDTRange(service.estimatedMinBDT, service.estimatedMaxBDT)}
          </span>
        </div>

        <Button
          size="md"
          rightIcon={<ArrowRight size={15} aria-hidden={true} />}
          onClick={() => openBooking({ serviceId: service.id })}
        >
          {pick("Book service", "বুক করুন")}
        </Button>
      </div>
    </div>
  );
}
