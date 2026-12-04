import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const { user, response } = await requireApiUser();
  if (response || !user) return response;
  const [totalLessons, progress, attempts, streakAttempts, keyStats] = await Promise.all([
    db.lesson.count(),
    db.userProgress.findMany({ where: { userId: user.id }, include: { lesson: { include: { unit: true } } } }),
    db.attempt.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 8, include: { lesson: { select: { title: true } } } }),
    db.attempt.findMany({
      where: { userId: user.id, createdAt: { gte: new Date(Date.now() - 366 * 24 * 60 * 60 * 1000) } },
      orderBy: { createdAt: "desc" },
      select: { createdAt: true },
      take: 10000,
    }),
    db.keyStat.findMany({ where: { userId: user.id } }),
  ]);
  const successful = progress.filter((item) => item.completed);
  const done = new Set(successful.map((item) => item.lessonId));
  const lessons = await db.lesson.findMany({ orderBy: [{ unit: { order: "asc" } }, { order: "asc" }], include: { unit: true } });
  const nextLesson = lessons.find((lesson) => !done.has(lesson.id)) ?? null;
  const dates = new Set(streakAttempts.map((attempt) => attempt.createdAt.toISOString().slice(0, 10)));
  let streak = 0;
  const date = new Date();
  if (!dates.has(date.toISOString().slice(0, 10))) date.setDate(date.getDate() - 1);
  while (dates.has(date.toISOString().slice(0, 10))) { streak += 1; date.setDate(date.getDate() - 1); }
  const weakKeys = keyStats.map((item) => ({
    key: item.key, errors: item.errors, total: item.correct + item.errors,
    accuracy: item.correct + item.errors ? item.correct / (item.correct + item.errors) : 1,
  })).filter((item) => item.total >= 2).sort((a, b) => a.accuracy - b.accuracy || b.errors - a.errors).slice(0, 4);
  return NextResponse.json({
    user: { name: user.name, email: user.email },
    course: {
      totalLessons, completedLessons: successful.length,
      progressPercent: totalLessons ? Math.round((successful.length / totalLessons) * 100) : 0,
      xp: successful.reduce((sum, item) => sum + item.xpEarned, 0), streak,
    },
    nextLesson, recentAttempts: attempts, weakKeys,
  });
}