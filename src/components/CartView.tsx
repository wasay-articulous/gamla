"use client";

import Image from "next/image";
import Link from "next/link";
import { setQuantity, usePricedCart } from "@/lib/cart";
import { MAX_QUANTITY } from "@/lib/cart-lines";
import { FREE_DELIVERY_FROM, formatPrice, stockMessage } from "@/lib/money";
import Totals from "./Totals";

const roundButton =
  "size-11 border-2 border-ink text-2xl leading-none font-bold hover:bg-paint disabled:cursor-not-allowed disabled:opacity-40";

export default function CartView() {
  const { lines, cart, isUpdating, failed } = usePricedCart();

  if (failed) {
    return <p role="alert" className="text-lg">We could not load your cart. Refresh the page to try again. Nothing was lost.</p>;
  }
  if (!lines || !cart) return <p className="text-lg">Loading your cart.</p>;
  if (lines.length === 0) {
    return (
      <div className="text-lg">
        <p>Your cart is empty.</p>
        <Link href="/shop" className="mt-4 inline-block bg-board px-6 py-3 font-bold text-wall hover:bg-ink">
          Find a plant
        </Link>
      </div>
    );
  }

  // Lines the server did not send back belong to products we stopped selling.
  const notSold = isUpdating
    ? []
    : lines.filter((line) => !cart.items.some((item) => item.variant_id === line.variantId));
  const hasTooMany = cart.items.some((item) => item.quantity > item.stock);
  const canCheckOut = !isUpdating && !hasTooMany && notSold.length === 0;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
      <div>
        {notSold.length > 0 && (
          <div role="alert" className="mb-4 border-2 border-geru p-4 text-lg">
            <p>Something in your cart is no longer sold.</p>
            <button
              onClick={() => notSold.forEach((line) => setQuantity(line.variantId, 0))}
              className="mt-2 font-bold underline"
            >
              Remove it
            </button>
          </div>
        )}
        <ul className="divide-y-2 divide-ink border-y-2 border-ink">
          {cart.items.map((item) => {
            const quantity =
              lines.find((line) => line.variantId === item.variant_id)?.quantity ?? 0;
            if (quantity === 0) return null;
            const options = [item.size, item.colour].filter(Boolean).join(", ");

            return (
              <li key={item.variant_id} className="flex gap-4 py-4">
                <Image
                  src={item.image}
                  alt=""
                  width={112}
                  height={112}
                  className="size-20 shrink-0 object-cover sm:size-28"
                />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/product/${item.slug}?variant=${item.variant_id}`}
                    className="font-sign text-2xl leading-none hover:underline"
                  >
                    {item.name}
                  </Link>
                  <p>
                    {options}, {formatPrice(item.price)} each
                  </p>
                  {quantity >= item.stock && (
                    <p className="font-bold text-geru">
                      {stockMessage(item.stock)}
                      {quantity > item.stock && ". Lower the quantity to check out."}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <button
                      aria-label={`One less ${item.name}, ${options}`}
                      disabled={quantity === 1}
                      onClick={() => setQuantity(item.variant_id, quantity - 1)}
                      className={roundButton}
                    >
                      -
                    </button>
                    <span className="min-w-6 text-center text-xl font-bold">{quantity}</span>
                    <button
                      aria-label={`One more ${item.name}, ${options}`}
                      disabled={quantity >= Math.min(item.stock, MAX_QUANTITY)}
                      onClick={() => setQuantity(item.variant_id, quantity + 1)}
                      className={roundButton}
                    >
                      +
                    </button>
                    <button
                      aria-label={`Remove ${item.name}, ${options}`}
                      onClick={() => setQuantity(item.variant_id, 0)}
                      className="px-1 py-2 font-semibold underline"
                    >
                      Remove
                    </button>
                    <span className="ml-auto text-lg font-bold">{formatPrice(item.price * quantity)}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-2 border-ink p-5 lg:self-start">
        <div aria-live="polite" className={isUpdating ? "opacity-50" : ""}>
          <Totals subtotal={cart.subtotal} delivery={cart.delivery} total={cart.total} />
          {cart.delivery > 0 && (
            <p className="mt-2">
              Spend {formatPrice(FREE_DELIVERY_FROM - cart.subtotal)} more for free delivery.
            </p>
          )}
        </div>
        {canCheckOut ? (
          <Link
            href="/checkout"
            className="mt-5 block bg-board px-6 py-4 text-center text-xl font-bold text-wall hover:bg-ink"
          >
            Check out
          </Link>
        ) : (
          <p className="mt-5 bg-ink/60 px-6 py-4 text-center text-xl font-bold text-wall">Check out</p>
        )}
      </div>
    </div>
  );
}
