import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { LessonPlayer } from "@/components/lesson-player";
import { getCurrentUser } from "@/lib/auth";
export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!user.onboarding) redirect("/onboarding");
  const { id } = await params;
  return <AppShell name={user.name}><LessonPlayer lessonId={id} /></AppShell>;
}