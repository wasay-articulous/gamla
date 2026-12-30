"use client";

import Link from "next/link";
import { readDetails } from "@/lib/checkout-storage";
import { formatPrice } from "@/lib/money";
import { usePlaceOrder } from "@/lib/use-place-order";

// Stands in for a real payment page. There are no card boxes on purpose.
export default function TestPayment({ userId }: { userId: number }) {
  const { lines, cart, failed, error, isDone, isBusy, place } = usePlaceOrder(userId);

  if (isDone) return <p className="text-lg">Payment done. Opening your order now.</p>;
  if (failed) {
    return <p role="alert" className="text-lg">We could not load your cart. Refresh the page to try again.</p>;
  }
  if (!lines || !cart) return <p className="text-lg">Loading your order.</p>;

  const details = readDetails(userId);
  if (lines.length === 0 || !details) {
    return (
      <p className="text-lg">
        There is nothing to pay for yet.{" "}
        <Link href="/checkout" className="font-semibold underline">Go to checkout</Link>
      </p>
    );
  }

  return (
    <div className="space-y-5">
      <p className="text-lg">
        You are paying <strong className="text-2xl">{formatPrice(cart.total)}</strong>, including
        delivery. Choose what should happen.
      </p>
      {error && (
        <div role="alert" className="border-2 border-geru p-4 text-lg">
          <p className="font-semibold text-geru-dark">{error}</p>
          <p className="mt-1">
            Try again below, or{" "}
            <Link href="/checkout" className="font-semibold underline">
              choose cash on delivery
            </Link>
            .
          </p>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <button
          disabled={isBusy}
          onClick={() => place({ details, payment: "paid_test", testResult: "success" })}
          className="bg-board px-6 py-4 text-xl font-bold text-wall hover:bg-ink disabled:cursor-wait disabled:bg-ink/60"
        >
          Payment succeeds
        </button>
        <button
          disabled={isBusy}
          onClick={() => place({ details, payment: "paid_test", testResult: "fail" })}
          className="border-2 border-geru px-6 py-4 text-xl font-bold text-geru-dark hover:bg-geru hover:text-wall disabled:cursor-wait disabled:opacity-50"
        >
          Payment fails
        </button>
      </div>
    </div>
  );
}
