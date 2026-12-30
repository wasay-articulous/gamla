"use client";

// Shown when a page fails to load, for example if the database is unreachable.
export default function ErrorPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
      <h1 className="font-sign text-4xl text-geru">This page did not load</h1>
      <p className="mt-2 text-lg">
        We could not reach our stock list. Wait a few seconds, then try again.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="mt-6 bg-board px-6 py-3 text-lg font-bold text-wall hover:bg-ink"
      >
        Try again
      </button>
    </section>
  );
}
