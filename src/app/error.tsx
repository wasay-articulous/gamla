"use client";

// Shown when a page fails to load, for example if the database is unreachable.
export default function ErrorPage() {
  return (
    <section className="page">
      <h1 className="headline max-w-3xl text-5xl sm:text-7xl">This page did not load</h1>
      <p className="mt-5 max-w-sm text-soft">
        We could not reach our stock list. Wait a few seconds, then try again.
      </p>
      <button onClick={() => window.location.reload()} className="button mt-8">
        Try again
      </button>
    </section>
  );
}
