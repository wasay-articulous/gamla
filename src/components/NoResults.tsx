import Link from "next/link";

export default function NoResults() {
  return (
    <div className="border-2 border-ink p-6 text-lg">
      <p className="font-bold">Nothing matches that.</p>
      <p className="mt-1">
        Try a shorter word such as &quot;palm&quot;, remove a filter, or{" "}
        <Link href="/shop" className="font-semibold underline">
          see everything we sell
        </Link>
        .
      </p>
    </div>
  );
}
