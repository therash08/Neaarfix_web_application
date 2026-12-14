import * as React from "react";
import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/auth/admin-login-form";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = {
  title: "Admin Login",
  description:
    "Operations administrator sign-in prototype for Nearfix Sylhet platform management.",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <AuthShell
      role="admin"
      eyebrow="Operations Console · Sylhet"
      eyebrowBn="অপারেশনস কনসোল · সিলেট"
      panelTitle="Platform coordination & governance."
      panelTitleBn="প্ল্যাটফর্ম সমন্বয় ও পরিচালনা।"
      panelDescription="UI prototype for Nearfix administrators. Real access control and authorization will be enforced by backend services."
      panelDescriptionBn="Nearfix অ্যাডমিনদের জন্য ফ্রন্টএন্ড প্রিভিউ। প্রকৃত অ্যাক্সেস নিয়ন্ত্রণ ভবিষ্যৎ ব্যাকএন্ড সার্ভিসের মাধ্যমে কার্যকর হবে।"
    >
      <AdminLoginForm />
    </AuthShell>
  );
}
