"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { placeOrder } from "@/actions/checkout";
import { clearCart, readSuggested, usePricedCart } from "./cart";
import type { CheckoutRequest } from "./checkout";
import { clearCheckout, getCheckoutKey } from "./checkout-storage";

type Choice = Pick<CheckoutRequest, "details" | "payment" | "testResult">;

// Shared by the checkout form and the test payment page.
export function usePlaceOrder(userId: number) {
  const router = useRouter();
  const { lines, cart, isUpdating, failed } = usePricedCart();
  const [error, setError] = useState("");
  const [isDone, setIsDone] = useState(false);
  const [isSending, startSending] = useTransition();

  function place(choice: Choice) {
    if (!lines || !cart) return;
    startSending(async () => {
      const result = await placeOrder({
        ...choice,
        lines,
        suggested: readSuggested(),
        checkoutKey: getCheckoutKey(lines),
        seenTotal: cart.total,
      }).catch(() => ({
        error: "We could not reach the store. Try again. You will not be charged twice.",
      }));

      if ("error" in result) {
        setError(result.error); // The cart is left exactly as it was.
        return;
      }
      setIsDone(true);
      clearCheckout(userId);
      clearCart(); // Only now, when the order is safely saved.
      router.push(`/orders/${result.orderId}?placed=1`);
    });
  }

  return { lines, cart, failed, error, setError, isDone, isBusy: isSending || isUpdating, place };
}
