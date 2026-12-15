import type { Metadata } from "next";
import * as React from "react";
import { ProviderApplicationsManager } from "@/components/admin/provider-applications-manager";

export const metadata: Metadata = {
  title: "Provider Applications — Admin",
  description: "Review, approve, reject, or suspend NearFix Service Provider applications.",
};

export default function AdminProviderApplicationsPage() {
  return <ProviderApplicationsManager />;
}
