import { NextRequest, NextResponse } from "next/server";
import { desc, ilike } from "drizzle-orm";
import { db } from "../../../db/client";
import { groups } from "../../../db/schema";

export const dynamic = "force-dynamic";
export async function GET(request: NextRequest) {
  const course = request.nextUrl.searchParams.get("course")?.trim();
  if (course !== undefined && (!course || course.length > 60))
    return NextResponse.json({ error: "Course must contain 1 to 60 characters." }, { status: 400 });
  const rows = await db.select().from(groups)
    .where(course ? ilike(groups.course, `%${course}%`) : undefined)
    .orderBy(desc(groups.createdAt), desc(groups.id));
  return NextResponse.json(rows, { status: 200 });
}
