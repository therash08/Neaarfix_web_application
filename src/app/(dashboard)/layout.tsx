import * as React from "react";
import { CustomerPortalProvider } from "@/components/dashboard/customer-portal-context";
import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function DashboardGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CustomerPortalProvider>
      <DashboardLayout>{children}</DashboardLayout>
    </CustomerPortalProvider>
  );
}
