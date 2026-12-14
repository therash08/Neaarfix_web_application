import * as React from "react";
import { AdminPortalProvider } from "@/components/admin/admin-portal-context";
import { AdminLayout } from "@/components/admin/admin-layout";

export default function AdminGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminPortalProvider>
      <AdminLayout>{children}</AdminLayout>
    </AdminPortalProvider>
  );
}
