"use server";

import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { parseCartLines } from "@/lib/cart-lines";
import { checkDelivery, readDelivery, type CheckoutRequest } from "@/lib/checkout";
import { createOrder } from "@/lib/orders";

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

// Used by both ways of paying. Everything in the request came from a browser,
// so nothing in it is trusted until it has been checked here.
export async function placeOrder(
  request: CheckoutRequest,
): Promise<{ orderId: number } | { error: string }> {
  const user = await getUser();
  if (!user) redirect("/sign-in?next=/checkout");

  const [error] = Object.values(checkDelivery(request?.delivery));
  if (error) return { error };

  const lines = parseCartLines(request.lines);
  if (lines.length === 0) return { error: "Your cart is empty." };
  if (!UUID.test(String(request.checkoutKey))) {
    return { error: "Something went wrong. Refresh the page and try again." };
  }

  if (request.payment !== "cod" && request.payment !== "paid_test") {
    return { error: "Choose how you want to pay." };
  }
  // A failed payment stops here, before anything is written to the database.
  if (request.payment === "paid_test" && request.testResult !== "success") {
    return {
      error: "The payment did not go through. No order was made and your cart is saved.",
    };
  }

  return createOrder({
    userId: user.id,
    checkoutKey: request.checkoutKey,
    details: readDelivery(request.delivery),
    payment: request.payment,
    lines,
    suggested: Array.isArray(request.suggested) ? request.suggested : [],
    seenTotal: request.seenTotal,
  });
}
