import * as React from "react";
import type { Metadata } from "next";
import { Breadcrumbs, SkeletonCard } from "@/components/ui";
import { BookingFlowClient } from "@/components/booking/booking-flow-client";

export const metadata: Metadata = {
  title: "Book a Home Service in Sylhet",
  description:
    "Request electrical, plumbing, AC repair, appliance, cleaning, painting, carpentry, or pest control services in Sylhet.",
};

export default function BookServicePage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Book a Service" },
        ]}
      />

      <header className="mt-5 mb-8 max-w-2xl">
        <h1 className="font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl">
          Book a home service in Sylhet
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-fg-secondary sm:text-base">
          Complete your demo request across seven clear steps. Sample Sylhet
          neighborhoods help illustrate the flow, and exact scope is always
          confirmed before work begins.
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
