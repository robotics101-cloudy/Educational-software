import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { SettingsForm } from "@/components/settings-form";
import { getCurrentUser } from "@/lib/auth";
export default async function SettingsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!user.onboarding) redirect("/onboarding");
  return <AppShell name={user.name}><SettingsForm /></AppShell>;
}