"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { DELIVERY_FEE, FREE_DELIVERY_FROM, formatPrice, stockMessage } from "@/lib/money";
import type { Variant } from "@/lib/products";
import type { Suggestion } from "@/lib/suggestions";
import AddToCart from "./AddToCart";

type Props = {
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
    <fieldset className="mt-5">
      <legend className="text-lg font-bold">{props.label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {props.options.map((option) => (
          <label
            key={option}
            className="cursor-pointer border-2 border-ink px-4 py-2 text-lg font-semibold has-checked:bg-board has-checked:text-wall has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-enamel"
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

export default function VariantPicker({ productName, variants, startWith, suggestions }: Props) {
  const [selected, setSelected] = useState(startWith);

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

      <div aria-live="polite" className="mt-6">
        <p className="font-sign text-5xl leading-none text-geru">{formatPrice(selected.price)}</p>
        <p className={`mt-1 text-lg font-bold ${selected.stock === 0 ? "text-geru" : "text-board"}`}>
          {stockMessage(selected.stock)}
        </p>
      </div>
      <p className="mt-1">
        {selected.price >= FREE_DELIVERY_FROM
          ? "Free delivery in Karachi."
          : `Delivery in Karachi is ${formatPrice(DELIVERY_FEE)}, or free from ${formatPrice(FREE_DELIVERY_FROM)}.`}
      </p>

      <div className="mt-5">
        {/* The key starts a fresh button, without the old message, for each size. */}
        <AddToCart key={selected.id} variantId={selected.id} stock={selected.stock} />
      </div>

      {matching.length > 0 && (
        <section className="mt-8 bg-enamel p-4 text-wall sm:p-5">
          <h2 className="font-sign text-2xl leading-tight text-paint">
            Fits a {selected.size.toLowerCase()} {productName.toLowerCase()}
          </h2>
          <ul className="mt-3 space-y-3">
            {matching.map((item) => (
              <li key={item.variant_id} className="bg-wall p-2 text-ink">
                <Link
                  href={`/product/${item.slug}?variant=${item.variant_id}`}
                  className="group flex gap-3"
                >
                  <Image
                    src={item.image}
                    alt=""
                    width={96}
                    height={96}
                    className="size-24 shrink-0 object-cover"
                  />
                  <span className="leading-snug">
                    <strong className="group-hover:underline">{item.name}</strong>
                    <span className="block">
                      {[item.size, item.colour].filter(Boolean).join(", ")}, {formatPrice(item.price)}
                    </span>
                    <span className="mt-1 block text-[0.95rem]">{item.reason}</span>
                  </span>
                </Link>
                <div className="mt-2">
                  <AddToCart variantId={item.variant_id} stock={item.stock} isSuggestion />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
