import * as React from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { TechnicianOnboardingForm } from "@/components/auth/technician-onboarding-form";

export const metadata: Metadata = {
  title: "Apply as a Service Provider",
  description:
    "Apply to join Nearfix in Sylhet across electrical, plumbing, AC servicing, cleaning, appliance repair, painting, carpentry, or pest control.",
};

export default function TechnicianApplyPage() {
  return (
    <AuthShell
      role="provider"
      eyebrow="Provider Onboarding · Sylhet"
      eyebrowBn="প্রোভাইডার অনবোর্ডিং · সিলেট"
      panelTitle="Steady, well-coordinated jobs in your trade."
      panelTitleBn="আপনার দক্ষতায় সুশৃঙ্খল ও নির্ভরযোগ্য কাজের সুযোগ।"
      panelDescription="Nearfix helps Sylhet electricians, plumbers, AC technicians, carpenters, appliance repairers, and cleaners receive structured visit notes before arriving."
      panelDescriptionBn="সিলেটের ইলেকট্রিশিয়ান, প্লাম্বার, এসি টেকনিশিয়ান, কার্পেন্টার, অ্যাপ্লায়েন্স ও ক্লিনিং কর্মীরা আগে থেকেই কাজের স্পষ্ট বিবরণ নিয়ে ভিজিট করতে পারবেন।"
      imageSrc="/images/home/why-nearfix-craft.jpg"
      imageAlt="Skilled technician inspecting an apartment electrical panel with a multimeter"
      imageAltBn="মাল্টিমিটার দিয়ে ইলেকট্রিক্যাল প্যানেল পরীক্ষা করছেন টেকনিশিয়ান"
      wideForm
    >
      <TechnicianOnboardingForm />
    </AuthShell>
  );
}
