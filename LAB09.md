# Lab 09 — Relational Data with PostgreSQL and Drizzle ORM

## 1. Schema
Slots have a unique day and positive capacity. Bookings reference slots and have a unique slot/student pair. Feedback stores names, messages and timestamps. Drizzle relations load slots with bookings.

## 2. Migrations and seed
The initial migration creates three tables and their constraints. The seed inserted five slots. SQL migrations are in `drizzle/`. The local database is in `data/`.

## 3. Constraints
- `capacity_positive` rejected negative capacity. A slot needs at least one seat.
- `bookings_slot_id_slots_id_fk` rejected a missing slot. Every booking must belong to an existing slot.
- `one_booking_per_student` rejected a duplicate booking. A student can reserve a slot once.

## 4. Transactions
Monday accepted two bookings and rejected the third because its capacity is two. The group test inserted two bookings for Tuesday, then attempted a nonexistent slot. The transaction rolled back and the check found zero group rows. The slot row is locked while capacity is checked and the booking is inserted.

## 5. Index
On 20,000 test feedback rows, the initial plan used a sequential scan and removed 19,999 rows by filtering. Execution time was 14.643 ms. After migration, the plan used an index scan on `feedback_name_idx` with execution time 1.509 ms. These are single local measurements and may vary.

## 6. Queries and page
The N+1 version issued 6 queries for 5 slots. The relational version issued 1 query. The Office Hours page calculates seats left from the current bookings on each request.

## Run locally
Run `npm run db:migrate` and `npm run db:seed`, then `npm run dev`. Open `http://localhost:3000/office-hours`. Stop the server before running the scripts because PGlite allows one process to open the database at a time.

Run the checks with `npx tsx scripts/constraints.ts`, `npx tsx scripts/transaction.ts`, `npx tsx scripts/explain.ts`, and `npx tsx scripts/compare.ts`.


### Recorded query plans

Before the index

```text
Seq Scan on feedback  (cost=0.00..437.00 rows=1 width=44) (actual time=10.897..14.262 rows=1.00 loops=1)
  Filter: (name = 'Lab09 test 12345'::text)
  Rows Removed by Filter: 19999
  Buffers: shared hit=374 dirtied=1 written=1
Planning Time: 2.337 ms
Execution Time: 14.643 ms
```

After the index

```text
Index Scan using feedback_name_idx on feedback  (cost=0.29..8.30 rows=1 width=44) (actual time=0.678..0.776 rows=1.00 loops=1)
  Index Cond: (name = 'Lab09 test 12345'::text)
  Index Searches: 1
  Buffers: shared hit=2 read=1
Planning Time: 1.253 ms
Execution Time: 1.509 ms
```
