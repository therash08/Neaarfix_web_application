import type { Metadata } from "next";
import * as React from "react";
import { FeaturedServices } from "@/components/landing/FeaturedServices";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { JoinNearFix } from "@/components/landing/JoinNearFix";
import { ServiceCategories } from "@/components/landing/ServiceCategories";
import { WhyNearFix } from "@/components/landing/WhyNearFix";

export const metadata: Metadata = {
  title: {
    absolute: "NearFix | Home Services in Sylhet",
  },
  description:
    "Find the right help for your home in Sylhet. Explore electrical, plumbing, AC servicing, home cleaning, appliance repair, painting, carpentry, and pest control services.",
  openGraph: {
    title: "NearFix | Home Services in Sylhet",
    description:
      "Home services, made simple. Explore everyday repairs, cleaning, and household maintenance in Sylhet City, Bangladesh.",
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
 * Redesign Phase R03 — Simple, warm 6-section public homepage between the R02
 * Navbar and Footer: Hero, Categories, Featured Services, How It Works,
 * Why NearFix, and Get Started (Customer & Provider entry).
 */
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD),
        }}
      />
      <HeroSection />
      <ServiceCategories />
      <FeaturedServices />
      <HowItWorks />
      <WhyNearFix />
      <JoinNearFix />
    </>
  );
}
