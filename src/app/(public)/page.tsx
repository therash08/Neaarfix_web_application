import type { Metadata } from "next";
import * as React from "react";
import { AccountTypeSection } from "@/components/landing/AccountTypeSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { WelcomeFeatureShowcase } from "@/components/landing/WelcomeFeatureShowcase";
import { WelcomeSplash } from "@/components/landing/WelcomeSplash";
import { WhyNearFix } from "@/components/landing/WhyNearFix";

export const metadata: Metadata = {
  title: {
    absolute: "NearFix | Home Services in Sylhet",
  },
  description:
    "Find reliable home repair and maintenance services for your home in Sylhet. Explore AC servicing, electrical, plumbing, and home cleaning.",
  openGraph: {
    title: "NearFix | Home Services in Sylhet",
    description:
      "Home services, made simple. Find reliable home repair and maintenance services for your home in Sylhet.",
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
 * NearFix Welcome & Role-Based Entry Page:
 * 1. First-visit ~1.05s session BrandLogo splash
 * 2. Warm editorial Welcome Hero + integrated multilingual search
 * 3. Compact genuine-photography service feature showcase
 * 4. Three role-based Account Entry cards (Customer, Service Provider, Admin)
 * 5. Concise How It Works (#how-it-works) & Why NearFix (#about) sections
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
      <WelcomeSplash />
      <HeroSection />
      <WelcomeFeatureShowcase />
      <AccountTypeSection />
      <HowItWorks />
      <WhyNearFix />
    </>
  );
}
