import { count, eq } from "drizzle-orm";
import { db } from "./client";
import { slots, bookings } from "./schema";
type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

export async function reserveInTransaction(tx: Transaction, slotId: number, student: string) {
  const [slot] = await tx.select().from(slots).where(eq(slots.id, slotId)).for("update");
  if (!slot) throw new Error("Slot does not exist");
  const [existing] = await tx.select({ total: count() }).from(bookings).where(eq(bookings.slotId, slotId));
  if (existing.total >= slot.capacity) throw new Error("Slot is full");
  return tx.insert(bookings).values({ slotId, student }).returning();
}
export function reserve(slotId: number, student: string) {
  return db.transaction(tx => reserveInTransaction(tx, slotId, student));
}

