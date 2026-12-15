import type { Metadata } from "next";
import * as React from "react";
import { AdminSecurityManager } from "@/components/admin/admin-security-manager";

export const metadata: Metadata = {
  title: "Security & Invitations — Admin",
  description: "Configure administrator TOTP MFA and manage single-use admin invitations.",
};

export default function AdminSecurityPage() {
  return <AdminSecurityManager />;
}
