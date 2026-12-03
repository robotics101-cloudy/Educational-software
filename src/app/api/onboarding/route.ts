import { NextResponse } from "next/server";
import { z } from "zod";
import { requireApiUser } from "@/lib/auth";
import { db } from "@/lib/db";

const schema = z.object({ currentAbility: z.enum(["beginner", "some-practice", "comfortable"]), goalWpm: z.number().int().min(20).max(120) });
const placement = { beginner: 0, "some-practice": 3, comfortable: 9 } satisfies Record<z.infer<typeof schema>["currentAbility"], number>;

export async function POST(request: Request) {
  const { user, response } = await requireApiUser();
  if (response || !user) return response;
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Choose an experience level and a goal between 20 and 120 WPM." }, { status: 400 });
  const lessons = await db.lesson.findMany({ orderBy: [{ unit: { order: "asc" } }, { order: "asc" }] });
  const startingIndex = placement[parsed.data.currentAbility];
  await db.$transaction([
    db.onboarding.upsert({
      where: { userId: user.id },
      update: { currentAbility: parsed.data.currentAbility, goalWpm: parsed.data.goalWpm },
      create: { userId: user.id, currentAbility: parsed.data.currentAbility, goalWpm: parsed.data.goalWpm },
    }),
    ...lessons.slice(0, startingIndex).map((lesson) => db.userProgress.upsert({
      where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } }, update: {},
      create: { userId: user.id, lessonId: lesson.id, completed: true, bestAccuracy: lesson.targetAccuracy },
    })),
  ]);
  return NextResponse.json({ ok: true, startingLessonId: lessons[startingIndex]?.id ?? lessons[0]?.id });
}