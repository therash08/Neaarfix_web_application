import type { Metadata } from "next";
import * as React from "react";
import { AuthLayout } from "@/components/auth/auth-layout";
import { ProviderStatusView } from "@/components/auth/provider-status-view";

export const metadata: Metadata = {
  title: "Provider Application Status",
  description: "Check the live review status of your NearFix Service Provider application.",
};

export default function ProviderApplicationStatusPage() {
  return (
    <AuthLayout
      role="provider"
      headlineKey="auth.applicationStatus"
      subtitleKey="auth.providerLoginSubtitle"
      backHref="/"
      backLabelKey="auth.backToHome"
    >
      <ProviderStatusView />
    </AuthLayout>
  );
}
