import type { Metadata } from "next";
import * as React from "react";
import { AuthLayout } from "@/components/auth/auth-layout";
import { CustomerRegisterForm } from "@/components/auth/customer-register-form";

export const metadata: Metadata = {
  title: "Create Customer Account",
  description: "Create a NearFix customer account to book and manage home services in Sylhet.",
};

export default function CustomerRegisterPage() {
  return (
    <AuthLayout
      role="customer"
      headlineKey="auth.createYourAccount"
      subtitleKey="auth.customerRoleDesc"
      backHref="/register"
    >
      <React.Suspense fallback={null}>
        <CustomerRegisterForm />
      </React.Suspense>
    </AuthLayout>
  );
}
