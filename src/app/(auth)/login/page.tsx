import * as React from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Customer Login",
  description:
    "Sign in to your Nearfix customer account to track home service bookings and Sylhet arrival updates.",
};

export default function LoginPage() {
  return (
    <AuthShell
      role="customer"
      eyebrow="Customer Portal · Sylhet"
      eyebrowBn="কাস্টমার পোর্টাল · সিলেট"
      panelTitle="One account for every home visit."
      panelTitleBn="বাসার প্রতিটি সার্ভিসের জন্য একটি অ্যাকাউন্ট।"
      panelDescription="Track requests, review sample BDT estimates, and keep your Sylhet household addresses organized."
      panelDescriptionBn="সার্ভিস রিকোয়েস্ট ট্র্যাক করুন, আনুমানিক খরচের বিবরণ দেখুন এবং সিলেটের ঠিকানা সংরক্ষণ করুন।"
      imageSrc="/images/home/hero-technician.jpg"
      imageAlt="Nearfix technician inspecting a wall-mounted split AC in a sunlit living room"
      imageAltBn="আলো-বাতাসপূর্ণ বসার ঘরে স্প্লিট এসি পরীক্ষা করছেন টেকনিশিয়ান"
    >
      <LoginForm />
    </AuthShell>
  );
}
