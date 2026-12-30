"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function CartLink() {
  const lines = useCart() ?? [];
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <Link href="/cart" className="bg-paint px-3 py-2 font-bold text-ink hover:bg-wall">
      Cart ({count})
    </Link>
  );
}
