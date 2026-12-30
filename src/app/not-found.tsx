import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page">
      <h1 className="headline max-w-3xl text-5xl sm:text-7xl">We could not find that page</h1>
      <p className="mt-5 max-w-sm text-soft">
        The link may be old, or we may have stopped selling that item.
      </p>
      <Link href="/shop" className="button mt-8">
        See everything we sell
      </Link>
    </section>
  );
}
