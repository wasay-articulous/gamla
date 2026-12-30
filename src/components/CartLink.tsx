"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function CartLink() {
  const lines = useCart() ?? [];
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <Link href="/cart" className="rounded-full bg-wall px-4 py-2 text-sm font-semibold whitespace-nowrap text-forest transition-colors hover:bg-tile">
      Cart ({count})
    </Link>
  );
}
