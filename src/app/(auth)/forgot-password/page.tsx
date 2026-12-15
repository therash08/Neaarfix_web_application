import type { Metadata } from "next";
import * as React from "react";
import { AuthLayout } from "@/components/auth/auth-layout";
import { ForgotPasswordRealForm } from "@/components/auth/forgot-password-real-form";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Recover access to your NearFix account.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthLayout
      role="customer"
      headlineKey="auth.forgotPassword"
      subtitleKey="auth.customerLoginSubtitle"
      backHref="/login"
    >
      <ForgotPasswordRealForm />
    </AuthLayout>
  );
}
