import type { Metadata } from "next";
import * as React from "react";
import { FAQSection } from "@/components/landing/FAQSection";
import { FeaturedServices } from "@/components/landing/FeaturedServices";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { JoinNearFix } from "@/components/landing/JoinNearFix";
import { ServiceCategories } from "@/components/landing/ServiceCategories";
import { ServiceGallery } from "@/components/landing/ServiceGallery";
import { ServiceGuideSection } from "@/components/landing/ServiceGuideSection";
import { ServicesByRoom } from "@/components/landing/ServicesByRoom";
import { SylhetCoverage } from "@/components/landing/SylhetCoverage";
import { WhyNearFix } from "@/components/landing/WhyNearFix";

export const metadata: Metadata = {
  title: {
    absolute: "NearFix | Home Services in Sylhet",
  },
  description:
    "Discover AC servicing, electrical repairs, plumbing, home cleaning, appliance repair, painting, carpentry, and pest control services with NearFix in Sylhet, Bangladesh.",
  openGraph: {
    title: "NearFix | Home Services in Sylhet",
    description:
      "Find reliable AC servicing, electrical repairs, plumbing, cleaning, and household maintenance in Sylhet City, Bangladesh.",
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
      <ServicesByRoom />
      <HowItWorks />
      <WhyNearFix />
      <ServiceGallery />
      <SylhetCoverage />
      <ServiceGuideSection />
      <JoinNearFix />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
