import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/auth";
import { db } from "@/lib/db";
type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: Context) {
  const { user, response } = await requireApiUser();
  if (response || !user) return response;
  const { id } = await context.params;
  const lesson = await db.lesson.findUnique({ where: { id }, include: { unit: true, drills: { orderBy: { order: "asc" } }, progress: { where: { userId: user.id } } } });
  if (!lesson) return NextResponse.json({ error: "Lesson not found." }, { status: 404 });
  const previous = await db.lesson.findMany({
    where: { unit: { courseId: lesson.unit.courseId }, OR: [{ unit: { order: { lt: lesson.unit.order } } }, { unitId: lesson.unitId, order: { lt: lesson.order } }] },
    include: { progress: { where: { userId: user.id } } },
  });
  if (previous.some((item) => !item.progress[0]?.completed)) return NextResponse.json({ error: "Complete the previous lesson to unlock this one." }, { status: 403 });
  return NextResponse.json(lesson);
}