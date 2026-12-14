import { redirect } from "next/navigation";

export default async function LegacyDashboardBookingDetailsPage({
  params,
}: {
  params: Promise<{ ref: string }>;
}) {
  const { ref } = await params;
  redirect(`/customer/bookings/${encodeURIComponent(ref)}`);
}
