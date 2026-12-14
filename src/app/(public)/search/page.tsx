import * as React from "react";
import type { Metadata } from "next";
import { SkeletonCard } from "@/components/ui";
import { SearchResultsClient } from "@/components/services/search-results-client";
import { SearchPageHeader } from "@/components/services/services-page-headers";

export const metadata: Metadata = {
  title: "Search Services in Sylhet",
  description:
    "Search Nearfix home repair, cleaning, electrical, plumbing, AC, painting, carpentry, and pest control services in Sylhet.",
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <SearchPageHeader />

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
