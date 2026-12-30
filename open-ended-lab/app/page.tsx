import Link from "next/link";
import { desc } from "drizzle-orm";
import { db } from "../db/client";
import { groups } from "../db/schema";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const rows = await db.select().from(groups).orderBy(desc(groups.createdAt), desc(groups.id));
  return (
    <>
      <section className="hero">
        <div className="eyebrow">CAMPUS BOARD</div>
        <h1>Find your study circle.</h1>
        <p>Meet classmates, review course material, and learn together.</p>
        <Link className="button" href="/groups/new">Post a study group <span aria-hidden="true">→</span></Link>
      </section>
      <section className="board">
        <div className="section-head">
          <div><div className="eyebrow muted">GROUP DIRECTORY</div><h2>Available groups</h2></div>
          <span className="count">{rows.length} {rows.length === 1 ? "group" : "groups"}</span>
        </div>
        {rows.length === 0 ? <p className="empty">No groups yet. Be the first to post one.</p> : (
          <div className="cards">
            {rows.map((row) => (
              <article className="card" key={row.id}>
                <span className="tag">{row.course}</span>
                <h3><Link href={`/groups/${row.id}`}>{row.title}</Link></h3>
                <p>{row.description}</p>
                <div className="card-bottom"><span>{row.seats} open seats</span><Link href={`/groups/${row.id}`}>View group →</Link></div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
