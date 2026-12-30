"use client";

import Link from "next/link";
import { readSavedDelivery } from "@/lib/checkout-storage";
import { formatPrice } from "@/lib/money";
import { usePlaceOrder } from "@/lib/use-place-order";

// Stands in for a real payment page. There are no card boxes on purpose.
export default function TestPayment({ userId }: { userId: number }) {
  const { lines, cart, failed, error, isDone, isBusy, place } = usePlaceOrder(userId);

  if (isDone) return <p>Payment done. Opening your order now.</p>;
  if (failed) {
    return <p role="alert">We could not load your cart. Refresh the page to try again.</p>;
  }
  if (!lines || !cart) return <p>Loading your order.</p>;

  const delivery = readSavedDelivery(userId);
  if (lines.length === 0 || !delivery) {
    return (
      <p>
        There is nothing to pay for yet.{" "}
        <Link href="/checkout" className="text-link">Go to checkout</Link>
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <p>
        You are paying <strong>{formatPrice(cart.total)}</strong>, including delivery.
        Choose what should happen.
      </p>
      {error && (
        <div role="alert" className="alert">
          <p>{error}</p>
          <p className="mt-1">
            Try again below, or{" "}
            <Link href="/checkout" className="underline underline-offset-4">
              choose cash on delivery
            </Link>
            .
          </p>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <button
          disabled={isBusy}
          onClick={() => place({ delivery, payment: "paid_test", testResult: "success" })}
          className="button"
        >
          Payment succeeds
        </button>
        <button
          disabled={isBusy}
          onClick={() => place({ delivery, payment: "paid_test", testResult: "fail" })}
          className="button-light py-4"
        >
          Payment fails
        </button>
      </div>
    </div>
  );
}
