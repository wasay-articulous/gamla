import type { Metadata } from "next";
import CartView from "@/components/CartView";

export const metadata: Metadata = { title: "Your cart", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="page">
      <h1 className="headline mb-10 text-5xl sm:mb-14 sm:text-7xl">Your cart</h1>
      <CartView />
    </div>
  );
}
