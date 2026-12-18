"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("A page failed to render.", error);
  }, [error]);

  return (
    <main className="site-shell not-found" role="alert">
      <p className="section-kicker">Something went wrong</p>
      <h1>This page could not be loaded.</h1>
      <p>Please retry, or return to the homepage.</p>
      <div className="hero-actions">
        <button className="button-primary" onClick={reset} type="button">
          Try again
        </button>
        <Link className="button-secondary" href="/">
          Back to home
        </Link>
      </div>
    </main>
  );
}
