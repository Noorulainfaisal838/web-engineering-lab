"use server";

import { redirect } from "next/navigation";
import { db } from "../db/client";
import { groups } from "../db/schema";

export type FormState = { error: string; values?: { course: string; title: string; meeting: string; seats: string; description: string } };

export async function createGroup(_previous: FormState, form: FormData): Promise<FormState> {
  const read = (key: string) => String(form.get(key) ?? "").trim();
  const values = {
    course: read("course"), title: read("title"), meeting: read("meeting"),
    seats: read("seats"), description: read("description"),
  };
  const fail = (error: string): FormState => ({ error, values });
  if (!values.course || !values.title || !values.meeting || !values.seats || !values.description)
    return fail("Please complete every field.");
  if (values.course.length > 60 || values.title.length > 80 || values.meeting.length > 100 || values.description.length > 400)
    return fail("One or more fields exceed the length limit.");
  if (!/^\d+$/.test(values.seats) || Number(values.seats) < 1 || Number(values.seats) > 20)
    return fail("Open seats must be a whole number from 1 to 20.");
  const [created] = await db.insert(groups).values({ ...values, seats: Number(values.seats) }).returning({ id: groups.id });
  redirect(`/groups/${created.id}`);
}
