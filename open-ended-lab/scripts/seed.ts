import { db } from "../db/client.ts";
import { groups } from "../db/schema.ts";
import { count } from "drizzle-orm";

const [{ total }] = await db.select({ total: count() }).from(groups);
if (total === 0) {
  await db.insert(groups).values([
    { course: "Web Engineering", title: "Next.js revision circle", meeting: "Monday · 2 PM · Library", seats: 4, description: "Review App Router pages and practice building forms together." },
    { course: "Database Systems", title: "SQL practice session", meeting: "Tuesday · 11 AM · Lab 2", seats: 3, description: "Work through joins, grouping and normalization exercises." },
    { course: "Operating Systems", title: "Process scheduling prep", meeting: "Wednesday · 3 PM · Library", seats: 5, description: "Solve scheduling examples ahead of the quiz." },
    { course: "Web Engineering", title: "TypeScript study table", meeting: "Thursday · 1 PM · Lab 1", seats: 2, description: "Practice types, interfaces and component props." },
    { course: "Discrete Mathematics", title: "Graph theory review", meeting: "Friday · 10 AM · Library", seats: 6, description: "Discuss trees, paths and proof techniques." },
  ]);
  console.log("Inserted five study groups.");
} else {
  console.log("Seed skipped because the table already contains rows.");
}
await db.$client.close();
