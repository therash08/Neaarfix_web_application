import * as React from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { VerifyOtpForm } from "@/components/auth/verify-otp-form";
import { SkeletonText } from "@/components/ui";

export const metadata: Metadata = {
  title: "OTP Verification",
  description:
    "Enter your 6-digit verification code in the Nearfix Sylhet frontend prototype.",
  robots: { index: false, follow: false },
};

export default function VerifyOtpPage() {
  return (
    <AuthShell
      role="customer"
      eyebrow="OTP Verification · Sylhet"
      eyebrowBn="ওটিপি যাচাই · সিলেট"
      panelTitle="Quick, paste-friendly verification."
      panelTitleBn="সহজ ও দ্রুত কোড যাচাই।"
      panelDescription="Supports pasting 6-digit codes directly and full keyboard navigation across every digit."
      panelDescriptionBn="৬-সংখ্যার কোড সরাসরি পেস্ট করা এবং কীবোর্ডের মাধ্যমে সহজে পূরণের সুবিধা।"
      imageSrc="/images/home/service-plumbing.jpg"
      imageAlt="Technician adjusting a stainless kitchen faucet cleanly"
      imageAltBn="রান্নাঘরের কল ও পাইপলাইন ঠিক করছেন টেকনিশিয়ান"
    >
      <React.Suspense fallback={<SkeletonText lines={5} />}>
        <VerifyOtpForm />
      </React.Suspense>
    </AuthShell>
  );
}
