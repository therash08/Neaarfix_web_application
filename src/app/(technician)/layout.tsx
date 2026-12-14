import * as React from "react";
import { TechnicianPortalProvider } from "@/components/technician/technician-portal-context";
import { TechnicianLayout } from "@/components/technician/technician-layout";

export default function TechnicianGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <TechnicianPortalProvider>
      <TechnicianLayout>{children}</TechnicianLayout>
    </TechnicianPortalProvider>
  );
}
