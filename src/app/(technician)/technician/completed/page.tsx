import { redirect } from "next/navigation";

export default function LegacyTechnicianCompletedRedirect() {
  redirect("/provider/completed");
}
