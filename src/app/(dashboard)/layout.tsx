import * as React from "react";
import type { Metadata } from "next";
import { CustomerPortalProvider } from "@/components/dashboard/customer-portal-context";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { requirePageRole } from "@/lib/auth/guards";
import { UserRole } from "@/lib/auth/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function DashboardGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requirePageRole([UserRole.CUSTOMER, UserRole.ADMIN], {
    loginPath: "/login/customer",
  });

  return (
    <CustomerPortalProvider>
      <DashboardLayout>{children}</DashboardLayout>
    </CustomerPortalProvider>
  );
}
