import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Practice } from "@/components/practice";
import { getCurrentUser } from "@/lib/auth";
export default async function PracticePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!user.onboarding) redirect("/onboarding");
  return <AppShell name={user.name}><Practice /></AppShell>;
}