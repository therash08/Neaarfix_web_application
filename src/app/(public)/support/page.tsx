import type { Metadata } from "next";
import { SupportPageClient } from "@/components/support/support-page-client";

export const metadata: Metadata = {
  title: "Help & Support — Nearfix Sylhet",
  description:
    "Get friendly booking assistance, payment guidance, service complaint support, and provider help for Nearfix in Sylhet, Bangladesh.",
};

export default function SupportPage() {
  return <SupportPageClient />;
}
