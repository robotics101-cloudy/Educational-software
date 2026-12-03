import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Dashboard } from "@/components/dashboard";
import { getCurrentUser } from "@/lib/auth";
export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!user.onboarding) redirect("/onboarding");
  return <AppShell name={user.name}><Dashboard /></AppShell>;
}