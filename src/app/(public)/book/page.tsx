import * as React from "react";
import type { Metadata } from "next";
import { Breadcrumbs, SkeletonCard } from "@/components/ui";
import { BookingFlowClient } from "@/components/booking/booking-flow-client";

export const metadata: Metadata = {
  title: "Book a Home Service in Sylhet",
  description:
    "Complete a 3-step guest demo booking request for home repairs, cleaning, AC, plumbing, and electrical services in Sylhet.",
};

export default function BookServicePage() {
  return (
    <div className="nf-container py-8 sm:py-10 lg:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Book a Service" },
        ]}
      />

      <header className="mt-4 mb-6 max-w-2xl">
        <h1 className="font-display text-3xl font-semibold leading-tight text-fg-primary sm:text-4xl">
          Book a home service in Sylhet
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-fg-secondary sm:text-base">
          Complete your guest demo booking in three simple steps — no login,
          advance payment, or real personal details required.
        </p>
      </header>

      <React.Suspense
        fallback={
          <div aria-busy="true" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SkeletonCard />
            </div>
            <div className="lg:col-span-4">
              <SkeletonCard />
            </div>
          </div>
        }
      >
        <BookingFlowClient />
      </React.Suspense>
    </div>
  );
}
