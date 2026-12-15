import * as React from "react";
import { TechnicianLayout } from "@/components/technician/technician-layout";
import { TechnicianPortalProvider } from "@/components/technician/technician-portal-context";
import { requirePageRole } from "@/lib/auth/guards";
import { UserRole } from "@/lib/auth/types";

export const dynamic = "force-dynamic";

export default async function TechnicianGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requirePageRole([UserRole.PROVIDER, UserRole.ADMIN], {
    loginPath: "/login/provider",
    requireApprovedProvider: true,
  });

  return (
    <TechnicianPortalProvider>
      <TechnicianLayout>{children}</TechnicianLayout>
    </TechnicianPortalProvider>
  );
}
