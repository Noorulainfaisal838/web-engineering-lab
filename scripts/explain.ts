import { sql } from "drizzle-orm";
import { db, client } from "../db/client";
import { feedback } from "../db/schema";
try {
  const result = await db.execute(sql`select count(*)::int as total from feedback where name like 'Lab09 test %'`);
  const total = Number((result.rows[0] as { total: number }).total);
  if (total < 20000) {
    await db.execute(sql`insert into feedback (name, message) select 'Lab09 test ' || n, 'Sample feedback' from generate_series(1, 20000) n`);
    await db.execute(sql`analyze feedback`);
  }
  const plan = await db.execute(sql`explain (analyze, buffers) select * from feedback where name = 'Lab09 test 12345'`);
  for (const row of plan.rows) console.log((row as { "QUERY PLAN": string })["QUERY PLAN"]);
} finally { await client.close(); }

