"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { placeOrder } from "@/actions/checkout";
import { toItem, track } from "./analytics";
import { clearCart, readSuggested, usePricedCart } from "./cart";
import type { CheckoutRequest } from "./checkout";
import { callAction } from "./forms";
import { clearCheckout, getCheckoutKey } from "./checkout-storage";

type Choice = Pick<CheckoutRequest, "delivery" | "payment" | "testResult">;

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
      const result = await callAction(() =>
        placeOrder({
          ...choice,
          lines,
          suggested: readSuggested(),
          checkoutKey: getCheckoutKey(lines),
          seenTotal: cart.total,
        }),
      );

      if ("error" in result) {
        setError(result.error); // The cart is left exactly as it was.
        return;
      }
      setIsDone(true);
      // Sent here, at the one moment the order is saved. The order page sends nothing,
      // so refreshing it cannot count the same order twice.
      track(
        "purchase",
        cart.items.map((item) => toItem(item, item.quantity)),
        { transaction_id: String(result.orderId), shipping: cart.delivery },
      );
      clearCheckout(userId);
      clearCart(); // Only now, when the order is safely saved.
      router.push(`/orders/${result.orderId}?placed=1`);
    });
  }

  return { lines, cart, failed, error, setError, isDone, isBusy: isSending || isUpdating, place };
}
