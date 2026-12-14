import { redirect } from "next/navigation";

export default function LegacyTechnicianRequestsRedirect() {
  redirect("/provider/requests");
}
