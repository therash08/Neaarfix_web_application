import { redirect } from "next/navigation";

export default function LegacyTechnicianProfileRedirect() {
  redirect("/provider/settings");
}
