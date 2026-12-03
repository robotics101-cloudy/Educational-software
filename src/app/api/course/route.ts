import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/auth";
import { db } from "@/lib/db";
export async function GET() {
  const { user, response } = await requireApiUser();
  if (response || !user) return response;
  const course = await db.course.findFirst({
    where: { users: { some: { id: user.id } } },
    include: { units: { orderBy: { order: "asc" }, include: { lessons: { orderBy: { order: "asc" }, include: { progress: { where: { userId: user.id } } } } } } },
  });
  if (!course) return NextResponse.json({ error: "No course is assigned to this account." }, { status: 404 });
  return NextResponse.json(course);
}