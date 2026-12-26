import { db, client } from "../db/client";
import { slots } from "../db/schema";
try {
  await db.insert(slots).values([
    { day: "Monday", start: "10:00", end: "11:00", room: "A-101", capacity: 2 },
    { day: "Tuesday", start: "11:00", end: "12:00", room: "A-102", capacity: 3 },
    { day: "Wednesday", start: "09:00", end: "10:00", room: "B-201", capacity: 4 },
    { day: "Thursday", start: "14:00", end: "15:00", room: "B-202", capacity: 3 },
    { day: "Friday", start: "13:00", end: "14:00", room: "A-103", capacity: 2 },
  ]).onConflictDoNothing();
  console.table(await db.select().from(slots));
} finally { await client.close(); }

