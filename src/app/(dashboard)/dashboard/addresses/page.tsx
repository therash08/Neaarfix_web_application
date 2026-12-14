import { redirect } from "next/navigation";

export default function LegacyDashboardAddressesPage() {
  redirect("/customer/addresses");
}
