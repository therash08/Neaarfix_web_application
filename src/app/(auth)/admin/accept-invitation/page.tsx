import type { Metadata } from "next";
import * as React from "react";
import { AdminInviteAcceptView } from "@/components/auth/admin-invite-accept-view";
import { AuthLayout } from "@/components/auth/auth-layout";

export const metadata: Metadata = {
  title: "Administrator Invitation",
  description: "Accept an authorized NearFix administrator invitation.",
};

export default function AdminAcceptInvitationPage() {
  return (
    <AuthLayout
      role="admin"
      headlineKey="auth.adminPortalTitle"
      subtitleKey="auth.adminPortalSubtitle"
      backHref="/login/admin"
    >
      <React.Suspense fallback={null}>
        <AdminInviteAcceptView />
      </React.Suspense>
    </AuthLayout>
  );
}
