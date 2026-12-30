import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "../../../../db/client";
import { groups } from "../../../../db/schema";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[1-9]\d{0,8}$/.test(id)) return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
  const [group] = await db.select().from(groups).where(eq(groups.id, Number(id))).limit(1);
  if (!group) return NextResponse.json({ error: "Group not found." }, { status: 404 });
  return NextResponse.json(group);
}
