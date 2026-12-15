import type { Metadata } from "next";
import * as React from "react";
import { AuthLayout } from "@/components/auth/auth-layout";
import { RoleLoginForm } from "@/components/auth/role-login-form";

export const metadata: Metadata = {
  title: "Administrator Login",
  description: "Authorized NearFix platform administration login.",
};

export default function AdminLoginPage() {
  return (
    <AuthLayout
      role="admin"
      headlineKey="auth.adminPortalTitle"
      subtitleKey="auth.adminPortalSubtitle"
      backHref="/login"
    >
      <React.Suspense fallback={null}>
        <RoleLoginForm role="admin" />
      </React.Suspense>
    </AuthLayout>
  );
}
