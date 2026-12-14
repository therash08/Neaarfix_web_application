import { redirect } from "next/navigation";

export default async function LegacyTechnicianJobDetailRedirect({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/provider/jobs/${id}`);
}
