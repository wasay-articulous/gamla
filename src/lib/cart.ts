"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { MAX_QUANTITY, parseCartLines, type CartLine } from "./cart-lines";
import type { PricedCart } from "./cart-prices";
import type { CartSuggestion } from "./suggestions";

// What /api/cart answers.
type CartReply = PricedCart & { suggestions: CartSuggestion[] };

// localStorage keeps text in this browser, so the cart survives a refresh.
const CART_KEY = "gamla-cart";
// IDs of items added from a pot or soil suggestion. Kept apart from the cart.
const SUGGESTED_KEY = "gamla-suggested";

function parse(text: string | null): unknown {
  try {
    return JSON.parse(text ?? "[]");
  } catch {
    return []; // Damaged data counts as an empty cart.
  }
}

function save(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
  // Tells every part of this page that shows the cart to redraw.
  window.dispatchEvent(new Event("cart-changed"));
}

function readCart() {
  return parseCartLines(parse(localStorage.getItem(CART_KEY)));
}

export function readSuggested(): number[] {
  const ids = parse(localStorage.getItem(SUGGESTED_KEY));
  return Array.isArray(ids) ? ids.filter(Number.isInteger) : [];
}

// Setting a quantity of 0 removes the item.
export function setQuantity(variantId: number, quantity: number) {
  const lines = readCart();

  if (quantity <= 0) {
    save(SUGGESTED_KEY, readSuggested().filter((id) => id !== variantId));
    save(CART_KEY, lines.filter((line) => line.variantId !== variantId));
    return;
  }

  const line = lines.find((line) => line.variantId === variantId);
  if (line) line.quantity = Math.min(quantity, MAX_QUANTITY);
  else lines.push({ variantId, quantity });
  save(CART_KEY, lines);
}

export function addToCart(variantId: number, isSuggestion: boolean) {
  const current = readCart().find((line) => line.variantId === variantId)?.quantity ?? 0;
  if (isSuggestion) save(SUGGESTED_KEY, [...new Set([...readSuggested(), variantId])]);
  setQuantity(variantId, current + 1);
}

export function clearCart() {
  save(SUGGESTED_KEY, []);
  save(CART_KEY, []);
}

function subscribe(onChange: () => void) {
  window.addEventListener("cart-changed", onChange);
  window.addEventListener("storage", onChange); // The cart changed in another tab.
  return () => {
    window.removeEventListener("cart-changed", onChange);
    window.removeEventListener("storage", onChange);
  };
}

// Gives a component the cart and redraws it whenever the cart changes.
// It is null while the page is still loading, because the server has no cart.
export function useCart(): CartLine[] | null {
  const text = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(CART_KEY) ?? "[]",
    () => null,
  );
  return useMemo(() => (text === null ? null : parseCartLines(parse(text))), [text]);
}

// Asks the server for the current names, prices, stock and totals.
export function usePricedCart() {
  const lines = useCart();
  const [priced, setPriced] = useState<{ lines: CartLine[]; cart: CartReply } | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!lines) return;
    const request = new AbortController();
    fetch("/api/cart", {
      method: "POST",
      body: JSON.stringify(lines),
      signal: request.signal,
    })
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then((cart: CartReply) => {
        setPriced({ lines, cart });
        setFailed(false);
      })
      .catch(() => {
        if (!request.signal.aborted) setFailed(true);
      });
    // If the cart changes again first, forget the older request.
    return () => request.abort();
  }, [lines]);

  return {
    lines,
    cart: priced?.cart ?? null,
    isUpdating: priced?.lines !== lines,
    failed,
  };
}
