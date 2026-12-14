import * as React from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Password Recovery",
  description:
    "Recover access to your Nearfix Sylhet account prototype via Bangladesh mobile OTP or email.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      role="customer"
      eyebrow="Account Recovery · Sylhet"
      eyebrowBn="অ্যাকাউন্ট পুনরুদ্ধার · সিলেট"
      panelTitle="Clear, low-friction account recovery."
      panelTitleBn="সহজ ও ঝামেলামুক্ত অ্যাকাউন্ট পুনরুদ্ধার।"
      panelDescription="Reset access quickly using your verified Bangladesh mobile number or email address."
      panelDescriptionBn="আপনার মোবাইল নম্বর বা ইমেইলের মাধ্যমে সহজে পাসওয়ার্ড পুনরুদ্ধার করুন।"
      imageSrc="/images/home/service-ac-repair.jpg"
      imageAlt="Technician performing split AC maintenance cleanly inside a home"
      imageAltBn="ঘরের স্প্লিট এসি সার্ভিসিং করছেন টেকনিশিয়ান"
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
