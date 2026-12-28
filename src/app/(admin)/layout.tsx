import * as React from "react";
import type { Metadata } from "next";
import { AdminLayout } from "@/components/admin/admin-layout";
import { AdminPortalProvider } from "@/components/admin/admin-portal-context";
import { requirePageRole } from "@/lib/auth/guards";
import { UserRole } from "@/lib/auth/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requirePageRole([UserRole.ADMIN], {
    loginPath: "/login/admin",
  });

  return (
    <AdminPortalProvider>
      <AdminLayout>{children}</AdminLayout>
    </AdminPortalProvider>
  );
}
