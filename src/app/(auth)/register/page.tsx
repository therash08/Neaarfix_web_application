import * as React from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create Customer Account",
  description:
    "Create a Nearfix customer account prototype to manage Sylhet home service bookings and addresses.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      role="customer"
      eyebrow="Customer Registration · Sylhet"
      eyebrowBn="কাস্টমার নিবন্ধন · সিলেট"
      panelTitle="Faster bookings across Sylhet."
      panelTitleBn="সিলেটে সহজ ও দ্রুত সার্ভিস বুকিং।"
      panelDescription="Set up a customer account prototype to keep your preferred Sylhet sample area and follow every home visit update."
      panelDescriptionBn="আপনার পছন্দের সিলেটের এলাকা সংরক্ষণ করুন এবং প্রতিটি সার্ভিস ভিজিটের আপডেট সহজে অনুসরণ করুন।"
      imageSrc="/images/home/service-cleaning.jpg"
      imageAlt="Bright contemporary kitchen counter organized neatly"
      imageAltBn="পরিচ্ছন্ন আধুনিক রান্নাঘরের কাউন্টার"
    >
      <RegisterForm />
    </AuthShell>
  );
}
