import type { Metadata } from "next";
import * as React from "react";
import { AccountTypeSection } from "@/components/landing/AccountTypeSection";
import { FeaturedServices } from "@/components/landing/FeaturedServices";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { ServiceCategories } from "@/components/landing/ServiceCategories";
import { WelcomeFeatureShowcase } from "@/components/landing/WelcomeFeatureShowcase";
import { WelcomeSplash } from "@/components/landing/WelcomeSplash";
import { WhyNearFix } from "@/components/landing/WhyNearFix";

export const metadata: Metadata = {
  title: {
    absolute: "NearFix | Home Services in Sylhet",
  },
  description:
    "Your Home. Our Expertise. From everyday repairs to complete home care, find the services you need in Sylhet.",
  openGraph: {
    title: "NearFix | Home Services in Sylhet",
    description:
      "Your Home. Our Expertise. From everyday repairs to complete home care, find the services you need in Sylhet.",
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
 * NearFix Modern Warm & Colourful Animated Marketplace Homepage:
 * 1. First-visit ~3.5s session-scoped BrandLogo splash screen
 * 2. Two-column animated Welcome Hero with genuine technician photo
 * 3. Compact colourful 4-photo feature showcase (enters at 650ms)
 * 4. Three colourful role-based Account Entry cards (Get Started with NearFix)
 * 5. Colourful 8-category Browse Services grid
 * 6. Modern compact Featured Services cards (3 desktop / 2 mobile)
 * 7. GSAP ScrollTrigger animated 3-step How It Works workflow
 * 8. Warm editorial Why NearFix highlights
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
      <ServiceCategories />
      <FeaturedServices />
      <HowItWorks />
      <WhyNearFix />
    </>
  );
}
