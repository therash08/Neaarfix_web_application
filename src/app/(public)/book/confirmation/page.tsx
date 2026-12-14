import * as React from "react";
import type { Metadata } from "next";
import { Breadcrumbs, SkeletonCard } from "@/components/ui";
import { BookingConfirmationClient } from "@/components/booking/booking-confirmation-client";

export const metadata: Metadata = {
  title: "Booking Request Confirmation",
  description:
    "Demo booking request confirmation summary for Nearfix home services in Sylhet.",
  robots: { index: false, follow: false },
};

export default function BookingConfirmationPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Book a Service", href: "/book" },
          { label: "Confirmation" },
        ]}
      />

      <div className="mt-6">
        <React.Suspense fallback={<SkeletonCard />}>
          <BookingConfirmationClient />
        </React.Suspense>
      </div>
    </div>
  );
}
