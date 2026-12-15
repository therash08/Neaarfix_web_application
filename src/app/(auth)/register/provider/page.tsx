import type { Metadata } from "next";
import * as React from "react";
import { AuthLayout } from "@/components/auth/auth-layout";
import { ProviderOnboardingWizard } from "@/components/auth/provider-onboarding-wizard";

export const metadata: Metadata = {
  title: "Become a NearFix Professional",
  description:
    "Apply as a NearFix Service Provider in Sylhet through our guided 6-step onboarding flow.",
};

export default function ProviderRegisterPage() {
  return (
    <AuthLayout
      role="provider"
      headlineKey="auth.becomeProfessional"
      subtitleKey="auth.providerRoleDesc"
      backHref="/register"
      wideForm
    >
      <ProviderOnboardingWizard />
    </AuthLayout>
  );
}
