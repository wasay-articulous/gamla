"use client";

import type { CartLine } from "./cart-lines";
import type { Details } from "./checkout";

// The address is remembered only in this tab, for the step between the checkout
// and the test payment page. The user ID keeps two people on one computer apart.
const detailsName = (userId: number) => `gamla-details-${userId}`;

export function saveDetails(userId: number, details: Details) {
  sessionStorage.setItem(detailsName(userId), JSON.stringify(details));
}

export function readDetails(userId: number): Details | null {
  return JSON.parse(sessionStorage.getItem(detailsName(userId)) ?? "null");
}

// One key for each checkout. The same cart gives the same key, so pressing the
// button twice is recognised as one order. A changed cart gives a new key.
export function getCheckoutKey(lines: CartLine[]): string {
  const cart = JSON.stringify(lines);
  const saved = JSON.parse(localStorage.getItem("gamla-checkout") ?? "null");
  if (saved?.cart === cart) return saved.key;

  const key = crypto.randomUUID();
  localStorage.setItem("gamla-checkout", JSON.stringify({ cart, key }));
  return key;
}

export function clearCheckout(userId: number) {
  sessionStorage.removeItem(detailsName(userId));
  localStorage.removeItem("gamla-checkout");
}
