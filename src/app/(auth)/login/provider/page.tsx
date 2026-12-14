import * as React from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { ProviderLoginForm } from "@/components/auth/provider-login-form";

export const metadata: Metadata = {
  title: "Provider Login",
  description:
    "Sign in to the Nearfix Service Provider portal to manage assigned jobs, daily schedules, and field updates in Sylhet.",
};

export default function ProviderLoginPage() {
  return (
    <AuthShell
      role="provider"
      eyebrow="Service Provider Portal · Sylhet"
      eyebrowBn="সার্ভিস প্রোভাইডার পোর্টাল · সিলেট"
      panelTitle="Organized field work, built for skilled trades."
      panelTitleBn="দক্ষ টেকনিশিয়ানদের জন্য সুশৃঙ্খল কাজের ব্যবস্থাপনা।"
      panelDescription="Review assigned Sylhet home visits, update job progress step by step, and keep your weekly availability organized from one place."
      panelDescriptionBn="সিলেটের নির্ধারিত কাজের বিবরণ দেখুন, ধাপে ধাপে কাজের অবস্থা আপডেট করুন এবং সাপ্তাহিক সময়সূচি সহজে পরিচালনা করুন।"
      imageSrc="/images/home/why-nearfix-craft.jpg"
      imageAlt="Technician inspecting a household electrical panel with a multimeter"
      imageAltBn="মাল্টিমিটার দিয়ে ঘরের ইলেকট্রিক্যাল প্যানেল পরীক্ষা করছেন টেকনিশিয়ান"
    >
      <ProviderLoginForm />
    </AuthShell>
  );
}
