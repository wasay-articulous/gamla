import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

// The pages check the role as well, because a layout is not run again each time
// someone moves from one admin page to the next.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <div className="mx-auto max-w-5xl px-5 pt-6 pb-24 sm:px-8">
      <nav aria-label="Admin" className="mb-10 flex flex-wrap gap-x-6 border-b border-ink/10 pb-3 text-sm font-semibold">
        <Link href="/admin" className="py-2 hover:text-leaf">Overview</Link>
        <Link href="/admin/orders" className="py-2 hover:text-leaf">Orders</Link>
        <Link href="/admin/products" className="py-2 hover:text-leaf">Products and stock</Link>
        <Link href="/admin/messages" className="py-2 hover:text-leaf">Messages</Link>
      </nav>
      {children}
    </div>
  );
}
