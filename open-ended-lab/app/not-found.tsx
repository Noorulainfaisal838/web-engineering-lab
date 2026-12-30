import Link from "next/link";
export default function NotFound() {
  return <div className="narrow panel"><div className="eyebrow muted">404</div><h1>Group not found</h1><p>The group ID is invalid or the group does not exist.</p><Link className="button" href="/">Back to groups</Link></div>;
}
