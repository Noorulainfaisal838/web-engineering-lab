"use client";
import { useActionState } from "react";
import { createGroup, type FormState } from "../../actions";

const initial: FormState = { error: "" };
export default function GroupForm() {
  const [state, action, pending] = useActionState(createGroup, initial);
  return (
    <form action={action} className="form" key={state.error}>
      {state.error && <p role="alert" className="error">{state.error}</p>}
      <label>Course <input name="course" maxLength={60} defaultValue={state.values?.course} placeholder="e.g. Web Engineering" /></label>
      <label>Group title <input name="title" maxLength={80} defaultValue={state.values?.title} placeholder="e.g. Next.js revision circle" /></label>
      <label>Meeting details <input name="meeting" maxLength={100} defaultValue={state.values?.meeting} placeholder="Day, time and location" /></label>
      <label>Open seats <input name="seats" type="number" min="1" max="20" step="1" defaultValue={state.values?.seats ?? "4"} /></label>
      <label>Description <textarea name="description" maxLength={400} rows={4} defaultValue={state.values?.description} placeholder="What will the group study?" /></label>
      <button className="button" type="submit" disabled={pending}>{pending ? "Saving…" : "Publish group"}</button>
    </form>
  );
}
