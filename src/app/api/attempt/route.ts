import { NextResponse } from "next/server";
import { z } from "zod";
import { requireApiUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { calculateMetrics } from "@/lib/typing";

const counts = z.record(z.string().min(1).max(12), z.number().int().min(0).max(10000));
const schema = z.object({
  lessonId: z.string().optional(), correctByKey: counts, errorsByKey: counts,
  durationSec: z.number().int().min(0).max(3600), finished: z.boolean(),
});

export async function POST(request: Request) {
  const { user, response } = await requireApiUser();
  if (response || !user) return response;
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Attempt data is incomplete or invalid." }, { status: 400 });
  const input = parsed.data;
  if (Object.keys(input.correctByKey).length + Object.keys(input.errorsByKey).length > 120) {
    return NextResponse.json({ error: "This attempt contains too many key groups." }, { status: 400 });
  }
  const correctChars = Object.values(input.correctByKey).reduce((sum, value) => sum + value, 0);
  const errors = Object.values(input.errorsByKey).reduce((sum, value) => sum + value, 0);
  const metrics = calculateMetrics(correctChars, errors, input.durationSec);
  let lesson: { id: string; targetAccuracy: number; unitId: string; unit: { courseId: string; order: number }; order: number } | null = null;
  if (input.lessonId) {
    lesson = await db.lesson.findUnique({
      where: { id: input.lessonId },
      select: { id: true, targetAccuracy: true, unitId: true, order: true, unit: { select: { courseId: true, order: true } } },
    });
    if (!lesson) return NextResponse.json({ error: "Lesson not found." }, { status: 404 });
    const previous = await db.lesson.findMany({
      where: { unit: { courseId: lesson.unit.courseId }, OR: [{ unit: { order: { lt: lesson.unit.order } } }, { unitId: lesson.unitId, order: { lt: lesson.order } }] },
      include: { progress: { where: { userId: user.id } } },
    });
    if (previous.some((item) => !item.progress[0]?.completed)) return NextResponse.json({ error: "Complete the previous lesson to unlock this one." }, { status: 403 });
  }

  const passed = Boolean(lesson && input.finished && metrics.accuracy >= lesson.targetAccuracy);
  const xpEarned = passed ? 10 + Math.round(metrics.wpm) + (metrics.accuracy >= 98 ? 5 : 0) : 0;
  const attempt = await db.$transaction(async (tx) => {
    const saved = await tx.attempt.create({
      data: {
        userId: user.id, lessonId: lesson?.id, wpm: metrics.wpm, accuracy: metrics.accuracy,
        errors: metrics.errors, correctChars, durationSec: input.durationSec,
        errorsByKey: JSON.stringify(input.errorsByKey), completed: passed,
      },
    });
    for (const key of new Set([...Object.keys(input.correctByKey), ...Object.keys(input.errorsByKey)])) {
      await tx.keyStat.upsert({
        where: { userId_key: { userId: user.id, key } },
        update: { correct: { increment: input.correctByKey[key] ?? 0 }, errors: { increment: input.errorsByKey[key] ?? 0 } },
        create: { userId: user.id, key, correct: input.correctByKey[key] ?? 0, errors: input.errorsByKey[key] ?? 0 },
      });
    }
    if (lesson && passed) {
      const current = await tx.userProgress.findUnique({ where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } } });
      await tx.userProgress.upsert({
        where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } },
        update: {
          completed: true, bestWpm: Math.max(current?.bestWpm ?? 0, metrics.wpm),
          bestAccuracy: Math.max(current?.bestAccuracy ?? 0, metrics.accuracy),
          xpEarned: (current?.xpEarned ?? 0) + xpEarned, completedAt: new Date(),
        },
        create: { userId: user.id, lessonId: lesson.id, completed: true, bestWpm: metrics.wpm, bestAccuracy: metrics.accuracy, xpEarned, completedAt: new Date() },
      });
    } else if (lesson) {
      const current = await tx.userProgress.findUnique({ where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } } });
      if (current) await tx.userProgress.update({ where: { id: current.id }, data: { bestWpm: Math.max(current.bestWpm, metrics.wpm), bestAccuracy: Math.max(current.bestAccuracy, metrics.accuracy) } });
    }
    return saved;
  });
  const nextLesson = lesson && passed ? await db.lesson.findFirst({
    where: {
      unit: { courseId: lesson.unit.courseId },
      OR: [{ unit: { order: lesson.unit.order }, order: { gt: lesson.order } }, { unit: { order: { gt: lesson.unit.order } } }],
    },
    orderBy: [{ unit: { order: "asc" } }, { order: "asc" }], select: { id: true, title: true },
  }) : null;
  return NextResponse.json({ attemptId: attempt.id, ...metrics, xpEarned, passed, targetAccuracy: lesson?.targetAccuracy ?? null, errorsByKey: input.errorsByKey, nextLesson }, { status: 201 });
}