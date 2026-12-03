import { NextResponse } from "next/server";
import { z } from "zod";
import { requireApiUser } from "@/lib/auth";
import { db } from "@/lib/db";
const schema = z.object({ theme: z.enum(["light", "dark", "system"]), sound: z.boolean(), fingerHints: z.boolean(), targetWpm: z.number().int().min(20).max(120) });

export async function GET() {
  const { user, response } = await requireApiUser();
  if (response || !user) return response;
  return NextResponse.json(await db.settings.findUnique({ where: { userId: user.id } }));
}
export async function PUT(request: Request) {
  const { user, response } = await requireApiUser();
  if (response || !user) return response;
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Settings are invalid." }, { status: 400 });
  const settings = await db.settings.upsert({ where: { userId: user.id }, update: parsed.data, create: { userId: user.id, ...parsed.data } });
  return NextResponse.json(settings);
}