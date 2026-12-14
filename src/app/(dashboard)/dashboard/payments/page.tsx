import { redirect } from "next/navigation";

export default function LegacyDashboardPaymentsPage() {
  redirect("/customer/payments");
}
