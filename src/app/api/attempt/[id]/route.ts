import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/auth";
import { db } from "@/lib/db";
type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: Context) {
  const { user, response } = await requireApiUser();
  if (response || !user) return response;
  const { id } = await context.params;
  const attempt = await db.attempt.findFirst({ where: { id, userId: user.id }, include: { lesson: { include: { unit: true } } } });
  if (!attempt) return NextResponse.json({ error: "That result could not be found." }, { status: 404 });
  const nextLesson = attempt.lesson && attempt.completed ? await db.lesson.findFirst({
    where: {
      unit: { courseId: attempt.lesson.unit.courseId },
      OR: [
        { unit: { order: attempt.lesson.unit.order }, order: { gt: attempt.lesson.order } },
        { unit: { order: { gt: attempt.lesson.unit.order } } },
      ],
    },
    orderBy: [{ unit: { order: "asc" } }, { order: "asc" }], select: { id: true, title: true },
  }) : null;
  return NextResponse.json({ ...attempt, errorsByKey: JSON.parse(attempt.errorsByKey) as Record<string, number>, nextLesson });
}