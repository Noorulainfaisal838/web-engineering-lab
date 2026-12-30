import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Study Circle | Campus group finder",
  description: "Find and post course study groups on campus.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="shell nav">
            <Link className="brand" href="/"><span className="brand-mark">SC</span> Study Circle</Link>
            <nav aria-label="Main navigation">
              <Link href="/">Explore groups</Link>
              <Link className="nav-cta" href="/groups/new">Post a group</Link>
            </nav>
          </div>
        </header>
        <main className="shell main">{children}</main>
        <footer className="shell footer">Study Circle · Campus study group board</footer>
      </body>
    </html>
  );
}
