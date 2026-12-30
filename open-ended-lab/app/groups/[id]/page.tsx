import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "../../../db/client";
import { groups } from "../../../db/schema";

export const dynamic = "force-dynamic";

export default async function GroupPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[1-9]\d{0,8}$/.test(id)) notFound();
  const [group] = await db.select().from(groups).where(eq(groups.id, Number(id))).limit(1);
  if (!group) notFound();
  return (
    <div className="narrow">
      <Link className="back" href="/">← Back to groups</Link>
      <article className="panel">
        <span className="tag">{group.course}</span>
        <h1>{group.title}</h1>
        <p className="lead">{group.description}</p>
        <dl className="facts">
          <div><dt>Meeting</dt><dd>{group.meeting}</dd></div>
          <div><dt>Open seats</dt><dd>{group.seats}</dd></div>
          <div><dt>Posted</dt><dd>{group.createdAt.toISOString().slice(0, 10)}</dd></div>
        </dl>
      </article>
    </div>
  );
}
