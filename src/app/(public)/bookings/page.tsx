import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui";
import { BookingHistoryClient } from "@/components/booking/booking-history-client";

export const metadata: Metadata = {
  title: "My Demo Bookings — NearFix Sylhet",
  description:
    "Review, reschedule, or cancel your saved local demo home service bookings in Sylhet.",
};

export default function PublicBookingsPage() {
  return (
    <div className="nf-container py-8 sm:py-10 lg:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "My Bookings" },
        ]}
      />

      <header className="mt-4 mb-6 max-w-2xl">
        <h1 className="font-display text-3xl font-semibold leading-tight text-fg-primary sm:text-4xl">
          My Bookings
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-fg-secondary sm:text-base">
          View, reschedule, or cancel your guest demo bookings saved in this
          browser.
        </p>
      </header>

      <BookingHistoryClient />
    </div>
  );
}
