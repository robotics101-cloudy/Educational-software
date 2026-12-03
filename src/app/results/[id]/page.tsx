import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Results } from "@/components/results";
import { getCurrentUser } from "@/lib/auth";
export default async function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!user.onboarding) redirect("/onboarding");
  const { id } = await params;
  return <AppShell name={user.name}><Results attemptId={id} /></AppShell>;
}