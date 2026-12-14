import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { UiShowcaseClient } from "@/components/dev/ui-showcase-client";

export const metadata: Metadata = {
  title: "UI Showcase (Dev Only)",
  robots: { index: false, follow: false },
};

export default function DevUiShowcasePage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <UiShowcaseClient />;
}
