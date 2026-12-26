import { migrate } from "drizzle-orm/pglite/migrator";
import { db, client } from "../db/client";
try {
  await migrate(db, { migrationsFolder: "./drizzle" });
  console.log("Migrations applied.");
} finally { await client.close(); }

