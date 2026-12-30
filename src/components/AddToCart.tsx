"use client";

import Link from "next/link";
import { useState } from "react";
import { addToCart, useCart } from "@/lib/cart";
import { MAX_QUANTITY } from "@/lib/cart-lines";

type Props = {
  variantId: number;
  stock: number;
  // True when the button sits on a pot or soil suggestion.
  isSuggestion?: boolean;
};

export default function AddToCart({ variantId, stock, isSuggestion = false }: Props) {
  const lines = useCart() ?? [];
  const [wasAdded, setWasAdded] = useState(false);
  const inCart = lines.find((line) => line.variantId === variantId)?.quantity ?? 0;
  const canAdd = inCart < Math.min(stock, MAX_QUANTITY);

  function handleClick() {
    addToCart(variantId, isSuggestion);
    setWasAdded(true);
  }

  let label = isSuggestion ? "Add this too" : "Add to cart";
  if (stock === 0) label = "Out of stock";
  else if (!canAdd) label = "All in your cart";

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <button
        onClick={handleClick}
        disabled={!canAdd}
        className={`bg-board font-bold text-wall hover:bg-ink disabled:cursor-not-allowed disabled:bg-ink/60 ${
          isSuggestion ? "px-4 py-2" : "px-8 py-4 text-xl"
        }`}
      >
        {label}
      </button>
      <span role="status">
        {wasAdded && inCart > 0 && (
          <>
            {inCart} in your cart.{" "}
            <Link href="/cart" className="font-bold underline">
              View cart
            </Link>
          </>
        )}
      </span>
    </div>
  );
}
