import * as React from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { VerifyPhoneForm } from "@/components/auth/verify-phone-form";

export const metadata: Metadata = {
  title: "Verify Phone Number",
  description:
    "Verify your Bangladesh mobile number in the Nearfix Sylhet frontend prototype.",
};

export default function VerifyPhonePage() {
  return (
    <AuthShell
      role="customer"
      eyebrow="Mobile Verification · Sylhet"
      eyebrowBn="মোবাইল যাচাই · সিলেট"
      panelTitle="Verified mobile coordination."
      panelTitleBn="মোবাইল নম্বরের মাধ্যমে সহজ সমন্বয়।"
      panelDescription="Your Bangladesh phone number helps our Sylhet coordination team share clear arrival timing updates."
      panelDescriptionBn="সঠিক মোবাইল নম্বরের মাধ্যমে সিলেটের টিম আপনাকে সময়মতো আপডেট জানাতে পারবে।"
      imageSrc="/images/home/service-electrical.jpg"
      imageAlt="Technician aligning a modular wall switchboard cleanly"
      imageAltBn="ওয়াল সুইচবোর্ড পরীক্ষা ও সংযোগ করছেন টেকনিশিয়ান"
    >
      <VerifyPhoneForm />
    </AuthShell>
  );
}
