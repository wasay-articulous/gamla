import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Staff only", robots: { index: false } };

export default function NoAccessPage() {
  return (
    <div className="page">
      <h1 className="headline text-5xl sm:text-7xl">Staff only</h1>
      <p className="mt-5 max-w-sm text-soft">
        Access refused. Your account is a customer account, and this page is for people who run the
        shop.
      </p>
      <Link href="/account" className="button mt-8">
        Go to my account
      </Link>
    </div>
  );
}
