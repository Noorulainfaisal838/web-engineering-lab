# Study Circle

A campus study group board built with Next.js App Router, TypeScript, Drizzle ORM and PGlite.

## Run in VS Code

Install Node.js 24 LTS or newer, open this folder in VS Code, and open the integrated terminal.

~~~powershell
npm ci
npm run db:migrate
npm run db:seed
npm run dev
~~~

Visit http://localhost:3000. The database is created in `data/study-db`. Stop the server before running migration or seed commands because PGlite uses a local database directory. The seed script skips an already populated table.

## Pages and API

- `/` lists all groups newest first.
- `/groups/new` posts a group using a Server Action.
- `/groups/[id]` displays a group and returns a 404 for an invalid or unknown ID.
- `GET /api/groups` returns JSON. Add `?course=Web` to filter by course.
- `GET /api/groups/[id]` returns one group, a 400 for an invalid ID, or a 404 for an unknown ID.

## Database

The checked-in SQL migration in `drizzle/` was generated with `npm run db:generate` from `db/schema.ts`. Run `npm run db:migrate` to apply it. The table requires all fields and limits seats to 1 through 20 with a database check constraint.

## Verify

~~~powershell
npm run build
npm start
~~~

Open the directory, view a group, and submit the form. An empty submission should show an error. A valid submission should open the new group's detail page. Try `/groups/abc` for the 404 page and `/api/groups?course=` for a 400 response.

See `AI-USAGE.md` for the assistance declaration.
