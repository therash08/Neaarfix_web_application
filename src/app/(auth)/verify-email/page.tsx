import type { Metadata } from "next";
import * as React from "react";
import { AuthLayout } from "@/components/auth/auth-layout";
import { VerifyEmailView } from "@/components/auth/verify-email-view";

export const metadata: Metadata = {
  title: "Verify Your Email",
  description: "Confirm your NearFix account email address.",
};

export default function VerifyEmailPage() {
  return (
    <AuthLayout
      role="customer"
      headlineKey="auth.verifyYourEmail"
      subtitleKey="auth.customerRoleDesc"
      backHref="/"
      backLabelKey="auth.backToHome"
    >
      <React.Suspense fallback={null}>
        <VerifyEmailView />
      </React.Suspense>
    </AuthLayout>
  );
}
