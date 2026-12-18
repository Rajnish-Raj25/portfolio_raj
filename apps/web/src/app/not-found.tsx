import Link from "next/link";

export default function NotFound() {
  return (
    <main className="site-shell not-found">
      <p className="section-kicker">404 · Page not found</p>
      <h1>This page isn&apos;t here.</h1>
      <p>The link may be incorrect, or this page may have moved.</p>
      <Link className="button-primary" href="/">
        Back to home
      </Link>
    </main>
  );
}
