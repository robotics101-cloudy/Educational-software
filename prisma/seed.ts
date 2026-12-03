import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { courseContent } from "../src/lib/course-content";

const db = new PrismaClient();

async function main() {
  const course = await db.course.upsert({
    where: { id: "typepath-foundations" },
    update: { title: "TypePath Foundations", description: "A calm, practical path from your first home-row keys to confident 40 WPM typing." },
    create: { id: "typepath-foundations", title: "TypePath Foundations", description: "A calm, practical path from your first home-row keys to confident 40 WPM typing." },
  });
  for (const [unitIndex, unitSeed] of courseContent.entries()) {
    const unitId = `unit-${String(unitIndex + 1).padStart(2, "0")}`;
    await db.unit.upsert({
      where: { id: unitId },
      update: { order: unitIndex + 1, title: unitSeed.title, description: unitSeed.description, courseId: course.id },
      create: { id: unitId, order: unitIndex + 1, title: unitSeed.title, description: unitSeed.description, courseId: course.id },
    });
    for (const [lessonIndex, lessonSeed] of unitSeed.lessons.entries()) {
      const lessonId = `lesson-${String(unitIndex + 1).padStart(2, "0")}-${String(lessonIndex + 1).padStart(2, "0")}`;
      const lesson = await db.lesson.upsert({
        where: { id: lessonId },
        update: {
          order: lessonIndex + 1, title: lessonSeed.title, objective: lessonSeed.objective,
          teachingCopy: lessonSeed.teachingCopy, fingerGuidance: lessonSeed.fingerGuidance,
          type: lessonSeed.type, targetWpm: lessonSeed.targetWpm, targetAccuracy: 95, unitId,
        },
        create: {
          id: lessonId, order: lessonIndex + 1, title: lessonSeed.title, objective: lessonSeed.objective,
          teachingCopy: lessonSeed.teachingCopy, fingerGuidance: lessonSeed.fingerGuidance,
          type: lessonSeed.type, targetWpm: lessonSeed.targetWpm, targetAccuracy: 95, unitId,
        },
      });
      for (const [drillIndex, drillSeed] of lessonSeed.drills.entries()) {
        const drillId = `${lessonId}-drill-${drillIndex + 1}`;
        await db.drill.upsert({
          where: { id: drillId },
          update: { order: drillIndex + 1, title: drillSeed.title, text: drillSeed.text, lessonId: lesson.id },
          create: { id: drillId, order: drillIndex + 1, title: drillSeed.title, text: drillSeed.text, lessonId: lesson.id },
        });
      }
    }
  }

  const passwordHash = await bcrypt.hash("TypePath123!", 10);
  const demo = await db.user.upsert({
    where: { email: "demo@typepath.app" },
    update: { name: "Alex Morgan", passwordHash, courseId: course.id },
    create: { id: "demo-user", name: "Alex Morgan", email: "demo@typepath.app", passwordHash, courseId: course.id },
  });
  await db.settings.upsert({ where: { userId: demo.id }, update: {}, create: { userId: demo.id } });
  await db.onboarding.upsert({ where: { userId: demo.id }, update: {}, create: { userId: demo.id, currentAbility: "beginner", goalWpm: 40 } });
  await db.userProgress.upsert({
    where: { userId_lessonId: { userId: demo.id, lessonId: "lesson-01-01" } },
    update: { completed: true, bestWpm: 8, bestAccuracy: 98, xpEarned: 20, completedAt: new Date() },
    create: { userId: demo.id, lessonId: "lesson-01-01", completed: true, bestWpm: 8, bestAccuracy: 98, xpEarned: 20, completedAt: new Date() },
  });
  await db.attempt.upsert({
    where: { id: "demo-attempt-01" },
    update: {},
    create: { id: "demo-attempt-01", userId: demo.id, lessonId: "lesson-01-01", wpm: 8, accuracy: 98, errors: 1, correctChars: 49, durationSec: 75, errorsByKey: JSON.stringify({ f: 1 }), completed: true },
  });
  await db.keyStat.upsert({
    where: { userId_key: { userId: demo.id, key: "f" } },
    update: { correct: 42, errors: 2 },
    create: { userId: demo.id, key: "f", correct: 42, errors: 2 },
  });
}

main().then(() => db.$disconnect()).catch(async (error: unknown) => {
  console.error(error);
  await db.$disconnect();
  process.exitCode = 1;
});