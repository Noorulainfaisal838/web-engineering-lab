import { migrate } from "drizzle-orm/pglite/migrator";
import { db } from "../db/client.ts";

await migrate(db, { migrationsFolder: "./drizzle" });
await db.$client.close();
console.log("Migrations applied.");
