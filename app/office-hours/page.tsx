import { asc } from "drizzle-orm";
import { db } from "../../db/client";
import { slots } from "../../db/schema";
export const dynamic = "force-dynamic";
export default async function OfficeHours() {
  const rows = await db.query.slots.findMany({ with: { bookings: true }, orderBy: [asc(slots.id)] });
  return <main>
    <p className="eyebrow">Web Engineering · Lab 09</p>
    <h1>Office Hours</h1>
    <p>Current availability from PostgreSQL.</p>
    <table><thead><tr><th>Day</th><th>Time</th><th>Room</th><th>Capacity</th><th>Seats left</th></tr></thead>
      <tbody>{rows.map(slot => <tr key={slot.id}><td>{slot.day}</td><td>{slot.start}–{slot.end}</td>
        <td>{slot.room}</td><td>{slot.capacity}</td><td>{Math.max(0, slot.capacity - slot.bookings.length)}</td></tr>)}</tbody>
    </table>
  </main>;
}

