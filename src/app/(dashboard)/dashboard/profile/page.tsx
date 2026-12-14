import { redirect } from "next/navigation";

export default function LegacyDashboardProfilePage() {
  redirect("/customer/profile");
}
