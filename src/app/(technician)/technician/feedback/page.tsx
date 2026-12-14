import { redirect } from "next/navigation";

export default function LegacyTechnicianFeedbackRedirect() {
  redirect("/provider/reviews");
}
