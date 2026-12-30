"use client";

import type { CartLine } from "./cart-lines";
import type { Typed } from "./checks";

// What they typed is remembered only in this tab, for the step between the checkout
// and the test payment page. The user ID keeps two people on one computer apart.
const deliveryName = (userId: number) => `gamla-delivery-${userId}`;

export function saveDelivery(userId: number, delivery: Typed) {
  sessionStorage.setItem(deliveryName(userId), JSON.stringify(delivery));
}

export function readSavedDelivery(userId: number): Record<string, string> | null {
  return JSON.parse(sessionStorage.getItem(deliveryName(userId)) ?? "null");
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

// True the first time a checkout is opened in this tab, so it is counted once.
export function isNewCheckout(lines: CartLine[]) {
  const key = getCheckoutKey(lines);
  if (sessionStorage.getItem("gamla-counted") === key) return false;
  sessionStorage.setItem("gamla-counted", key);
  return true;
}

export function clearCheckout(userId: number) {
  sessionStorage.removeItem(deliveryName(userId));
  localStorage.removeItem("gamla-checkout");
}
