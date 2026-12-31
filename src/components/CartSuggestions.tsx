import Link from "next/link";
import { toItem } from "@/lib/analytics";
import { formatPrice } from "@/lib/money";
import type { CartSuggestion } from "@/lib/suggestions";
import AddToCart from "./AddToCart";
import ProductPicture from "./ProductPicture";

// The pot or soil that is still missing, shown under the items in the cart.
export default function CartSuggestions({ suggestions }: { suggestions: CartSuggestion[] }) {
  if (suggestions.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold tracking-tight">Suggested for your plant</h2>
      <ul className="mt-4 grid gap-6 sm:grid-cols-2">
        {suggestions.map((item) => (
          <li key={item.variant_id} className="flex gap-4 text-sm">
            <ProductPicture
              image={item.image}
              alt=""
              sizes="80px"
              className="aspect-4/5 w-20 shrink-0 self-start"
            />
            <div className="min-w-0 flex-1">
              <Link
                href={`/product/${item.slug}?variant=${item.variant_id}`}
                className="font-semibold underline-offset-4 hover:underline"
              >
                {item.name}
              </Link>
              <p className="text-soft">
                {[item.size, item.colour].filter(Boolean).join(", ")}, {formatPrice(item.price)}
              </p>
              <p className="mt-1 mb-3">
                Fits your {item.plant}. {item.reason}
              </p>
              <AddToCart
                variantId={item.variant_id}
                stock={item.stock}
                item={toItem(item)}
                isSuggestion
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
