import { redirect } from "next/navigation";

export default function LegacyTechnicianScheduleRedirect() {
  redirect("/provider/schedule");
}
