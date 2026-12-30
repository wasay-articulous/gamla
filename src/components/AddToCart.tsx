"use client";

import Link from "next/link";
import { useState } from "react";
import { track, type TrackedItem } from "@/lib/analytics";
import { addToCart, useCart } from "@/lib/cart";
import { MAX_QUANTITY } from "@/lib/cart-lines";

type Props = {
  variantId: number;
  stock: number;
  item: TrackedItem; // What Google Analytics is told when it is added.
  // True when the button sits on a pot or soil suggestion.
  isSuggestion?: boolean;
};

export default function AddToCart({ variantId, stock, item, isSuggestion = false }: Props) {
  const lines = useCart() ?? [];
  const [wasAdded, setWasAdded] = useState(false);
  const inCart = lines.find((line) => line.variantId === variantId)?.quantity ?? 0;
  const canAdd = inCart < Math.min(stock, MAX_QUANTITY);

  function handleClick() {
    addToCart(variantId, isSuggestion);
    track("add_to_cart", [item]);
    setWasAdded(true);
  }

  let label = isSuggestion ? "Add this too" : "Add to cart";
  if (stock === 0) label = "Out of stock";
  else if (!canAdd) label = "All in your cart";

  return (
    <div>
      <button
        onClick={handleClick}
        disabled={!canAdd}
        className={`rounded-full font-semibold transition-colors disabled:cursor-not-allowed ${
          isSuggestion
            ? "bg-tile px-5 py-2.5 hover:bg-forest hover:text-wall disabled:text-soft disabled:hover:bg-tile"
            : "w-full bg-forest px-8 py-4 text-wall hover:bg-leaf disabled:bg-soft"
        }`}
      >
        {label}
      </button>
      <p role="status" className="text-sm">
        {wasAdded && inCart > 0 && (
          <span className="fade-in mt-2 block">
            {inCart} in your cart.{" "}
            <Link href="/cart" className="font-semibold underline underline-offset-4">
              View cart
            </Link>
          </span>
        )}
      </p>
    </div>
  );
}
