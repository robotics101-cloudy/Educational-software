import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { CourseMap } from "@/components/course-map";
import { getCurrentUser } from "@/lib/auth";
export default async function CoursePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!user.onboarding) redirect("/onboarding");
  return <AppShell name={user.name}><CourseMap /></AppShell>;
}