import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "./schema";

function connect() {
  const directory = join(process.cwd(), "data");
  mkdirSync(directory, { recursive: true });
  const client = new PGlite(join(directory, "pgdata"));
  const counter = { queries: 0 };
  const db = drizzle(client, { schema, logger: { logQuery() { counter.queries++; } } });
  return { client, db, counter };
}
const globalDb = globalThis as typeof globalThis & { officeHoursDb?: ReturnType<typeof connect> };
export const connection = globalDb.officeHoursDb ?? connect();
globalDb.officeHoursDb = connection;
export const { db, client, counter } = connection;

