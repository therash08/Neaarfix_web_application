import type { Metadata } from "next";
import * as React from "react";
import { AuthLayout } from "@/components/auth/auth-layout";
import { RoleLoginForm } from "@/components/auth/role-login-form";

export const metadata: Metadata = {
  title: "Service Provider Login",
  description: "Sign in to your NearFix Service Provider account to manage applications and jobs.",
};

export default function ProviderLoginPage() {
  return (
    <AuthLayout
      role="provider"
      headlineKey="auth.welcomeBackProvider"
      subtitleKey="auth.providerLoginSubtitle"
      backHref="/login"
    >
      <React.Suspense fallback={null}>
        <RoleLoginForm role="provider" />
      </React.Suspense>
    </AuthLayout>
  );
}
