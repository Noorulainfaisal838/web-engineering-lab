import { eq, inArray } from "drizzle-orm";
import { db, client } from "../db/client";
import { slots, bookings } from "../db/schema";
import { reserve, reserveInTransaction } from "../db/booking";
try {
  const [monday] = await db.select().from(slots).where(eq(slots.day, "Monday"));
  if (!monday) throw new Error("Run seed first");
  for (const student of ["Lab 09 student A", "Lab 09 student B", "Lab 09 student C"]) {
    try { await reserve(monday.id, student); console.log(student + ": booked"); }
    catch (e) { console.log(student + ": " + (e as Error).message); }
  }
  const [tuesday] = await db.select().from(slots).where(eq(slots.day, "Tuesday"));
  if (!tuesday) throw new Error("Run seed first");
  const names = ["Group test A", "Group test B"];
  try {
    await db.transaction(async tx => {
      await reserveInTransaction(tx, tuesday.id, names[0]);
      await reserveInTransaction(tx, tuesday.id, names[1]);
      await reserveInTransaction(tx, -1, "Group test C");
    });
  } catch (e) { console.log("Group rolled back: " + (e as Error).message); }
  const remaining = await db.select().from(bookings).where(inArray(bookings.student, names));
  console.log("Group rows remaining:", remaining.length);
  console.table(await db.select().from(bookings).where(eq(bookings.slotId, monday.id)));
} finally { await client.close(); }


