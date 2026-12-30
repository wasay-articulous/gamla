import Link from "next/link";

export default function NoResults() {
  return (
    <div className="rounded-2xl bg-tile p-8 sm:p-12">
      <p className="text-xl font-bold">Nothing matches that.</p>
      <p className="mt-2 max-w-md">
        Try a shorter word such as &quot;palm&quot;, remove a filter, or{" "}
        <Link href="/shop" className="text-link">
          see everything we sell
        </Link>
        .
      </p>
    </div>
  );
}
