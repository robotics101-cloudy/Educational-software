import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { createSession } from "@/lib/auth";
import { db } from "@/lib/db";

const schema = z.object({ name: z.string().trim().min(2).max(60), email: z.email().max(254), password: z.string().min(8).max(100) });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Enter a name, valid email, and password with at least 8 characters." }, { status: 400 });
  const email = parsed.data.email.toLowerCase();
  if (await db.user.findUnique({ where: { email }, select: { id: true } })) return NextResponse.json({ error: "An account with that email already exists." }, { status: 409 });
  const course = await db.course.findUnique({ where: { id: "typepath-foundations" } });
  if (!course) return NextResponse.json({ error: "Course content is not initialized. Run the database seed command." }, { status: 503 });
  const user = await db.user.create({
    data: { name: parsed.data.name, email, passwordHash: await bcrypt.hash(parsed.data.password, 12), courseId: course.id, settings: { create: {} } },
    select: { id: true },
  });
  await createSession(user.id);
  return NextResponse.json({ ok: true }, { status: 201 });
}