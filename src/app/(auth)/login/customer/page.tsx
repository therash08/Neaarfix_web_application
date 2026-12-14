import * as React from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Customer Login",
  description:
    "Sign in to your Nearfix customer account to follow home service bookings and visit updates in Sylhet.",
};

export default function CustomerLoginPage() {
  return (
    <AuthShell
      role="customer"
      eyebrow="Customer Portal · Sylhet"
      eyebrowBn="কাস্টমার পোর্টাল · সিলেট"
      panelTitle="One account for every home visit."
      panelTitleBn="বাসার প্রতিটি সার্ভিসের জন্য একটি অ্যাকাউন্ট।"
      panelDescription="Review active requests, keep your Sylhet neighborhood addresses organized, and follow updates from request to completion."
      panelDescriptionBn="আপনার চলমান সার্ভিস রিকোয়েস্ট দেখুন, সিলেটের ঠিকানা সংরক্ষণ করুন এবং প্রতিটি ধাপের আপডেট জানুন।"
      imageSrc="/images/home/hero-technician.jpg"
      imageAlt="Nearfix technician inspecting a wall-mounted split AC in a sunlit home"
      imageAltBn="আলো-বাতাসপূর্ণ ঘরে স্প্লিট এসি পরীক্ষা করছেন টেকনিশিয়ান"
    >
      <LoginForm />
    </AuthShell>
  );
}
