import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "./schema.ts";
import path from "node:path";
import { mkdirSync } from "node:fs";

// One connection per server process, including during development hot reloads.
const globalDb = globalThis as typeof globalThis & { studyDb?: ReturnType<typeof createDb> };
function createDb() {
  const dbPath = process.env.STUDY_DB_PATH || path.join(process.cwd(), "data", "study-db");
  mkdirSync(path.dirname(dbPath), { recursive: true });
  const client = new PGlite(dbPath);
  return drizzle(client, { schema });
}
export const db = globalDb.studyDb ?? createDb();
globalDb.studyDb = db;
