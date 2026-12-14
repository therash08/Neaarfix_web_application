"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { ServiceDiscoveryView } from "@/components/services/service-discovery-view";
import { getCategoryBySlug } from "@/data/mock-services";
import type { ServiceCategorySlug } from "@/types/domain";

export function SearchResultsClient() {
  const searchParams = useSearchParams();
  const rawQuery = searchParams.get("q") ?? "";
  const rawCategory = searchParams.get("category") ?? "";
  const rawArea = searchParams.get("area") ?? undefined;

  const validCategory: ServiceCategorySlug | "all" = getCategoryBySlug(
    rawCategory,
  )
    ? (rawCategory as ServiceCategorySlug)
    : "all";

  return (
    <ServiceDiscoveryView
      initialQuery={rawQuery}
      initialCategory={validCategory}
      initialArea={rawArea}
    />
  );
}
