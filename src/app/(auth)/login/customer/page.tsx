import type { Metadata } from "next";
import * as React from "react";
import { AuthLayout } from "@/components/auth/auth-layout";
import { RoleLoginForm } from "@/components/auth/role-login-form";

export const metadata: Metadata = {
  title: "Customer Login",
  description: "Sign in to your NearFix customer account to manage home services in Sylhet.",
};

export default function CustomerLoginPage() {
  return (
    <AuthLayout
      role="customer"
      headlineKey="auth.welcomeBack"
      subtitleKey="auth.customerLoginSubtitle"
      backHref="/login"
    >
      <React.Suspense fallback={null}>
        <RoleLoginForm role="customer" />
      </React.Suspense>
    </AuthLayout>
  );
}
