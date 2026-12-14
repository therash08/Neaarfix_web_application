import { redirect } from "next/navigation";

export default function LegacyTechnicianDashboardRedirect() {
  redirect("/provider/dashboard");
}
