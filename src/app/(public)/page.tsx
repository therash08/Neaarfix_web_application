import * as React from "react";
import { HeroSection } from "@/components/home/hero-section";
import { RoleSelectionSection } from "@/components/home/role-selection-section";
import { BenefitsSection } from "@/components/home/benefits-section";
import { PopularServicesSection } from "@/components/home/popular-services-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { SylhetSection } from "@/components/home/sylhet-section";
import { WhyChooseSection } from "@/components/home/why-choose-section";
import { CustomerExperienceSection } from "@/components/home/customer-experience-section";
import { FaqSection } from "@/components/home/faq-section";
import { FinalCtaSection } from "@/components/home/final-cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <RoleSelectionSection />
      <BenefitsSection />
      <PopularServicesSection />
      <HowItWorksSection />
      <SylhetSection />
      <WhyChooseSection />
      <CustomerExperienceSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
