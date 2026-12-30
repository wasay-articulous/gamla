import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
      <h1 className="font-sign text-4xl text-geru">We could not find that page</h1>
      <p className="mt-2 text-lg">The link may be old, or we may have stopped selling that item.</p>
      <Link
        href="/shop"
        className="mt-6 inline-block bg-board px-6 py-3 text-lg font-bold text-wall hover:bg-ink"
      >
        See everything we sell
      </Link>
    </section>
  );
}
