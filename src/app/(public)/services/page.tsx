import * as React from "react";
import type { Metadata } from "next";
import { SkeletonCard } from "@/components/ui";
import { AllServicesHeader } from "@/components/services/services-page-headers";
import { SearchResultsClient } from "@/components/services/search-results-client";

export const metadata: Metadata = {
  title: "Home Services in Sylhet",
  description:
    "Browse electrical, plumbing, AC repair, home cleaning, appliance repair, painting, carpentry, and pest control services in Sylhet with sample BDT estimates.",
};

export default function AllServicesPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <AllServicesHeader />

      <div className="mt-8">
        <React.Suspense
          fallback={
            <div
              aria-busy="true"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          }
        >
          <SearchResultsClient />
        </React.Suspense>
      </div>
    </div>
  );
}
