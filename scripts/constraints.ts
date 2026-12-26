import { eq } from "drizzle-orm";
import { db, client } from "../db/client";
import { slots, bookings } from "../db/schema";
function detail(error: unknown): string {
  let e = error as { constraint?: string; message?: string; cause?: unknown };
  while (e) {
    if (e.constraint) return e.constraint;
    if (!e.cause) return e.message ?? "Unknown error";
    e = e.cause as typeof e;
  }
  return "Unknown error";
}
async function expectFailure(label: string, action: () => Promise<unknown>) {
  try { await action(); console.error(label + ": unexpectedly accepted"); process.exitCode = 1; }
  catch (e) { console.log(label + ": " + detail(e)); }
}
const rollback = new Error("Rollback demonstration");
try {
  const [monday] = await db.select().from(slots).where(eq(slots.day, "Monday"));
  if (!monday) throw new Error("Run seed first");
  await db.transaction(async tx => {
    await tx.insert(slots).values({ day: "Valid test", start: "10:00", end: "11:00", room: "Test", capacity: 1 });
    console.log("Valid slot accepted; rolling back test data.");
    throw rollback;
  }).catch(e => { if (e !== rollback) throw e; });
  await expectFailure("Negative capacity", () => db.insert(slots).values({
    day: "Invalid capacity test", start: "10:00", end: "11:00", room: "Test", capacity: -1,
  }));
  await expectFailure("Missing slot", () => db.insert(bookings).values({ slotId: -1, student: "Test" }));
  await expectFailure("Duplicate booking", () => db.transaction(async tx => {
    await tx.insert(bookings).values({ slotId: monday.id, student: "Constraint test" });
    await tx.insert(bookings).values({ slotId: monday.id, student: "Constraint test" });
  }));
} finally { await client.close(); }

