import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Staff only", robots: { index: false } };

export default function NoAccessPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="font-sign text-5xl leading-none text-geru">Staff only</h1>
      <p className="mt-4 text-lg">
        Access refused. Your account is a customer account, and this page is for people who run the
        shop.
      </p>
      <Link href="/account" className="mt-6 inline-block text-lg font-semibold underline">
        Go to my account
      </Link>
    </div>
  );
}
