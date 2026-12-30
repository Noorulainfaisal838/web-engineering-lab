import Link from "next/link";
import GroupForm from "./group-form";
export default function NewGroupPage() {
  return (
    <div className="narrow">
      <Link className="back" href="/">← Back to groups</Link>
      <section className="panel">
        <div className="eyebrow muted">NEW POST</div>
        <h1>Post a study group</h1>
        <p className="lead">Share the details so classmates can find your session.</p>
        <GroupForm />
      </section>
    </div>
  );
}
