"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toItem, track } from "@/lib/analytics";
import { DELIVERY_FEE, FREE_DELIVERY_FROM, formatPrice, stockMessage } from "@/lib/money";
import type { Variant } from "@/lib/products";
import type { Suggestion } from "@/lib/suggestions";
import AddToCart from "./AddToCart";
import ProductPicture from "./ProductPicture";

type Props = {
  slug: string;
  productName: string;
  variants: Variant[];
  startWith: Variant;
  suggestions: Record<string, Suggestion[]>;
};

// One row of choices, such as every size or every colour.
function Choices(props: {
  label: string;
  options: string[];
  chosen: string;
  onChoose: (option: string) => void;
}) {
  return (
    <fieldset className="mt-8">
      <legend className="text-sm font-semibold">{props.label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {props.options.map((option) => (
          <label
            key={option}
            className="cursor-pointer rounded-full bg-tile px-6 py-3 font-medium transition-colors hover:bg-ink/15 has-checked:bg-forest has-checked:text-wall has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-leaf"
          >
            <input
              type="radio"
              name={props.label}
              checked={option === props.chosen}
              onChange={() => props.onChoose(option)}
              className="sr-only"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function VariantPicker({ slug, productName, variants, startWith, suggestions }: Props) {
  const [selected, setSelected] = useState(startWith);

  // Counted once when the page opens, not again for every size they press.
  const [opened] = useState({ ...startWith, slug, name: productName });
  useEffect(() => track("view_item", [toItem(opened)]), [opened]);

  // A Set removes repeats, because each size appears once per colour.
  const sizes = [...new Set(variants.map((variant) => variant.size))];
  const colours = variants
    .filter((variant) => variant.size === selected.size && variant.colour !== "")
    .map((variant) => variant.colour);

  // Keep the chosen colour if the new size has it. Otherwise take the first one.
  function choose(size: string, colour: string) {
    const sameSize = variants.filter((variant) => variant.size === size);
    setSelected(sameSize.find((variant) => variant.colour === colour) ?? sameSize[0]);
  }

  const matching = suggestions[selected.size] ?? [];

  return (
    <>
      <Choices
        label="Size"
        options={sizes}
        chosen={selected.size}
        onChoose={(size) => choose(size, selected.colour)}
      />
      {colours.length > 0 && (
        <Choices
          label="Colour"
          options={colours}
          chosen={selected.colour}
          onChoose={(colour) => choose(selected.size, colour)}
        />
      )}

      <div aria-live="polite" className="mt-8">
        <p className="text-3xl font-bold tracking-tight">{formatPrice(selected.price)}</p>
        <p className={`mt-1 text-sm ${selected.stock <= 3 ? "text-error" : "text-soft"}`}>
          {stockMessage(selected.stock)}
        </p>
      </div>

      {/* On phones this is a bar fixed to the bottom of the screen, near the thumb. */}
      <div className="buy-bar mt-6 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-20 max-md:mt-0 max-md:flex max-md:items-center max-md:gap-5 max-md:border-t max-md:border-ink/10 max-md:bg-paper max-md:px-5 max-md:py-3">
        <p className="font-bold md:hidden">{formatPrice(selected.price)}</p>
        <div className="flex-1">
          {/* The key starts a fresh button, without the old message, for each size. */}
          <AddToCart
            key={selected.id}
            variantId={selected.id}
            stock={selected.stock}
            item={toItem({ ...selected, slug, name: productName })}
          />
        </div>
      </div>
      <p className="mt-4 text-sm text-soft">
        {selected.price >= FREE_DELIVERY_FROM
          ? "Free delivery in Karachi."
          : `Delivery in Karachi is ${formatPrice(DELIVERY_FEE)}, or free from ${formatPrice(FREE_DELIVERY_FROM)}.`}
      </p>

      {matching.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-bold tracking-tight">
            Fits a {selected.size.toLowerCase()} {productName.toLowerCase()}
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-4">
            {matching.map((item) => (
              <li key={item.variant_id} className="flex flex-col text-sm">
                <Link href={`/product/${item.slug}?variant=${item.variant_id}`} className="group block">
                  <ProductPicture
                    image={item.image}
                    alt=""
                    sizes="(min-width: 768px) 230px, 50vw"
                    className="aspect-square"
                  />
                  <strong className="mt-3 block font-semibold">{item.name}</strong>
                  <span className="block text-soft">
                    {[item.size, item.colour].filter(Boolean).join(", ")}, {formatPrice(item.price)}
                  </span>
                  <span className="mt-2 block">{item.reason}</span>
                </Link>
                <div className="mt-auto pt-3">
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
      )}
    </>
  );
}
