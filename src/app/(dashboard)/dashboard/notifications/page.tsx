import { redirect } from "next/navigation";

export default function LegacyDashboardNotificationsPage() {
  redirect("/customer/notifications");
}
