import { eq } from "drizzle-orm";
import { db, client, counter } from "../db/client";
import { slots, bookings } from "../db/schema";
try {
  counter.queries = 0;
  const all = await db.select().from(slots);
  for (const slot of all) await db.select().from(bookings).where(eq(bookings.slotId, slot.id));
  console.log("N+1 queries:", counter.queries);
  counter.queries = 0;
  const rows = await db.query.slots.findMany({ with: { bookings: true } });
  console.log("Relational queries:", counter.queries, "Slots:", rows.length);
} finally { await client.close(); }

