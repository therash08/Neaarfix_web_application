import * as React from "react";
import type { Metadata } from "next";
import { SkeletonCard } from "@/components/ui";
import { AllServicesHeader } from "@/components/services/services-page-headers";
import { SearchResultsClient } from "@/components/services/search-results-client";

export const metadata: Metadata = {
  title: "Home Services Marketplace in Sylhet",
  description:
    "Everything your home needs in Sylhet — browse 30 household service categories including electrical, fan repair, AC servicing, plumbing, bathroom, kitchen, appliances, cleaning, carpentry, security, IT, shifting, and handyman care.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Everything Your Home Needs in Sylhet | NearFix",
    description:
      "Discover 30 household service categories with multilingual English, Bengali, and Banglish search in Sylhet City.",
    type: "website",
  },
};

export default function AllServicesPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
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
