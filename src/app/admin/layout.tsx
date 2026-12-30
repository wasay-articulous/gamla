import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

// The pages check the role as well, because a layout is not run again each time
// someone moves from one admin page to the next.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <nav aria-label="Admin" className="mb-8 flex flex-wrap gap-x-6 border-b-2 border-ink text-lg font-bold">
        <Link href="/admin" className="py-2 underline">Overview</Link>
        <Link href="/admin/orders" className="py-2 underline">Orders</Link>
        <Link href="/admin/products" className="py-2 underline">Products and stock</Link>
      </nav>
      {children}
    </div>
  );
}
