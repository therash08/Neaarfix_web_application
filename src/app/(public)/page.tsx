import type { Metadata } from "next";
import * as React from "react";
import { BrowseByRoom } from "@/components/landing/BrowseByRoom";
import { FeaturedServices } from "@/components/landing/FeaturedServices";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PromoBanner } from "@/components/landing/PromoBanner";
import { WelcomeSplash } from "@/components/landing/WelcomeSplash";

export const metadata: Metadata = {
  title: {
    absolute: "NearFix | Home Services in Sylhet",
  },
  description:
    "Home repairs, made easy. Find the right help for your home in Sylhet. From everyday repairs to professional cleaning.",
  openGraph: {
    title: "NearFix | Home Services in Sylhet",
    description:
      "Home repairs, made easy. Find the right help for your home in Sylhet. From everyday repairs to professional cleaning.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    siteName: "NearFix",
  },
};

const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "NearFix",
  description:
    "Home service marketplace for Sylhet City, Bangladesh connecting households with electrical, plumbing, AC servicing, cleaning, appliance repair, painting, carpentry, and pest control services.",
  areaServed: {
    "@type": "City",
    name: "Sylhet",
    addressCountry: "BD",
  },
  availableLanguage: ["English", "Bengali"],
};

/**
 * NearFix Phase 1 Homepage Order:
 * 1. Animated splash screen (3.5s, first visit per tab session)
 * 2. Sticky navbar (provided by PublicLayout)
 * 3. Hero section with primary search
 * 4. Colourful circular service categories
 * 5. Popular services (6 compact cards)
 * 6. Compact promotional banner (AC servicing)
 * 7. Browse by room (4 functional room cards)
 * 8. How it works (3 pastel steps)
 * 9. Footer & Mobile bottom navigation (provided by PublicLayout)
 */
export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/nearfix/technician-avatar.webp"
        type="image/webp"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD),
        }}
      />
      <WelcomeSplash />
      <HeroSection />
      <FeaturedServices />
      <PromoBanner />
      <BrowseByRoom />
      <HowItWorks />
    </>
  );
}
