"use client";

import Link from "next/link";
import { setQuantity, usePricedCart } from "@/lib/cart";
import { MAX_QUANTITY } from "@/lib/cart-lines";
import { FREE_DELIVERY_FROM, formatPrice, stockMessage } from "@/lib/money";
import CartSuggestions from "./CartSuggestions";
import ProductPicture from "./ProductPicture";
import Totals from "./Totals";

const roundButton =
  "size-11 cursor-pointer rounded-full bg-tile text-xl leading-none font-semibold transition-colors hover:bg-ink/15 disabled:cursor-not-allowed disabled:opacity-40";

export default function CartView() {
  const { lines, cart, isUpdating, failed } = usePricedCart();

  if (failed) {
    return <p role="alert">We could not load your cart. Refresh the page to try again. Nothing was lost.</p>;
  }
  if (!lines || !cart) return <p>Loading your cart.</p>;
  if (lines.length === 0) {
    return (
      <div>
        <p>Your cart is empty.</p>
        <Link href="/shop" className="button mt-6">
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
  // A suggestion disappears as soon as it is added, without waiting for the server.
  const suggestions = cart.suggestions.filter(
    (item) => !lines.some((line) => line.variantId === item.variant_id),
  );

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_24rem] lg:gap-20">
      <div>
        {notSold.length > 0 && (
          <div role="alert" className="alert mb-6">
            <p>Something in your cart is no longer sold.</p>
            <button
              onClick={() => notSold.forEach((line) => setQuantity(line.variantId, 0))}
              className="mt-1 cursor-pointer font-semibold underline underline-offset-4"
            >
              Remove it
            </button>
          </div>
        )}
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {cart.items.map((item) => {
            const quantity =
              lines.find((line) => line.variantId === item.variant_id)?.quantity ?? 0;
            if (quantity === 0) return null;
            const options = [item.size, item.colour].filter(Boolean).join(", ");

            return (
              <li key={item.variant_id} className="flex gap-4 py-5 sm:gap-6">
                <ProductPicture
                  image={item.image}
                  alt=""
                  sizes="112px"
                  className="aspect-4/5 w-20 shrink-0 self-start sm:w-28"
                />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/product/${item.slug}?variant=${item.variant_id}`}
                    className="text-lg leading-tight font-semibold underline-offset-4 hover:underline"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm text-soft">
                    {options}, {formatPrice(item.price)} each
                  </p>
                  {quantity >= item.stock && (
                    <p className="mt-1 text-sm font-semibold text-error">
                      {stockMessage(item.stock)}
                      {quantity > item.stock && ". Lower the quantity to check out."}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      aria-label={`One less ${item.name}, ${options}`}
                      disabled={quantity === 1}
                      onClick={() => setQuantity(item.variant_id, quantity - 1)}
                      className={roundButton}
                    >
                      -
                    </button>
                    <span className="min-w-6 text-center font-semibold">{quantity}</span>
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
                      className="cursor-pointer px-2 py-2.5 text-sm underline underline-offset-4 hover:text-leaf"
                    >
                      Remove
                    </button>
                    <span className="ml-auto font-semibold">{formatPrice(item.price * quantity)}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <CartSuggestions suggestions={suggestions} />
      </div>

      <div className="rounded-2xl bg-tile p-6 sm:p-8 lg:self-start">
        <div aria-live="polite" className={isUpdating ? "opacity-50" : ""}>
          <Totals subtotal={cart.subtotal} delivery={cart.delivery} total={cart.total} />
          {cart.delivery > 0 && (
            <p className="mt-3 text-sm text-soft">
              Spend {formatPrice(FREE_DELIVERY_FROM - cart.subtotal)} more for free delivery.
            </p>
          )}
        </div>
        {/* On phones this is a bar fixed to the bottom of the screen, as on the product page. */}
        <div className="buy-bar mt-6 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-20 max-md:mt-0 max-md:flex max-md:items-center max-md:gap-5 max-md:border-t max-md:border-ink/10 max-md:bg-paper max-md:px-5 max-md:py-3">
          <p className="text-sm text-soft md:hidden">
            Total
            <span className="block text-base font-bold text-ink">{formatPrice(cart.total)}</span>
          </p>
          {canCheckOut ? (
            <Link href="/checkout" className="button w-full flex-1">
              Check out
            </Link>
          ) : (
            <p className="flex-1 rounded-full bg-soft px-8 py-4 text-center font-semibold text-wall">
              Check out
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
