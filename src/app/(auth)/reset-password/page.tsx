import type { Metadata } from "next";
import * as React from "react";
import { AuthLayout } from "@/components/auth/auth-layout";
import { ResetPasswordRealForm } from "@/components/auth/reset-password-real-form";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Set a new password for your NearFix account.",
};

export default function ResetPasswordPage() {
  return (
    <AuthLayout
      role="customer"
      headlineKey="auth.resetPassword"
      subtitleKey="auth.customerLoginSubtitle"
      backHref="/login"
    >
      <React.Suspense fallback={null}>
        <ResetPasswordRealForm />
      </React.Suspense>
    </AuthLayout>
  );
}
