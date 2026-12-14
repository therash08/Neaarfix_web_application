import * as React from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Set a new password in the Nearfix Sylhet frontend prototype.",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <AuthShell
      role="customer"
      eyebrow="Password Reset · Sylhet"
      eyebrowBn="পাসওয়ার্ড রিসেট · সিলেট"
      panelTitle="Protect your household account."
      panelTitleBn="আপনার বাসার অ্যাকাউন্ট সুরক্ষিত রাখুন।"
      panelDescription="Use a unique passphrase or your password manager to keep saved Sylhet addresses and booking history tidy."
      panelDescriptionBn="সংরক্ষিত সিলেটের ঠিকানা ও বুকিং তথ্য সুরক্ষিত রাখতে শক্তিশালী পাসওয়ার্ড ব্যবহার করুন।"
      imageSrc="/images/home/service-appliance.jpg"
      imageAlt="Technician inspecting a washing machine cleanly in a utility area"
      imageAltBn="ইউটিলিটি অংশে ওয়াশিং মেশিন পরীক্ষা করছেন টেকনিশিয়ান"
    >
      <ResetPasswordForm />
    </AuthShell>
  );
}
