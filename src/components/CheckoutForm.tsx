"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { checkDetails, KARACHI_AREAS, type Details } from "@/lib/checkout";
import { readDetails, saveDetails } from "@/lib/checkout-storage";
import type { PricedCart } from "@/lib/cart-prices";
import { formatPrice } from "@/lib/money";
import { usePlaceOrder } from "@/lib/use-place-order";
import Field from "./Field";
import Totals from "./Totals";

type Props = { userId: number; userName: string };

// Loads the cart first. The form itself is only shown when there is one.
export default function CheckoutForm({ userId, userName }: Props) {
  const order = usePlaceOrder(userId);

  if (order.isDone) return <p className="text-lg">Your order is placed. Opening it now.</p>;
  if (order.failed) {
    return <p role="alert" className="text-lg">We could not load your cart. Refresh the page to try again.</p>;
  }
  if (!order.lines || !order.cart) return <p className="text-lg">Loading your cart.</p>;
  if (order.lines.length === 0) {
    return (
      <p className="text-lg">
        Your cart is empty. <Link href="/shop" className="font-semibold underline">Find a plant</Link>
      </p>
    );
  }
  return <Form userId={userId} userName={userName} order={order} cart={order.cart} />;
}

type FormProps = Props & { order: ReturnType<typeof usePlaceOrder>; cart: PricedCart };

function Form({ userId, userName, order, cart }: FormProps) {
  const router = useRouter();
  const { error, setError, isBusy, place } = order;
  // Filled in already if they come back here from the test payment page.
  const [saved] = useState(() => readDetails(userId));
  const [payment, setPayment] = useState<"cod" | "paid_test">("cod");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const typed = Object.fromEntries(new FormData(event.currentTarget)) as Partial<Details>;
    const checked = checkDetails(typed);
    if ("error" in checked) return setError(checked.error);

    if (payment === "paid_test") {
      saveDetails(userId, checked.details);
      router.push("/checkout/pay");
      return;
    }
    place({ details: checked.details, payment });
  }

  const boxStyle = "mt-1 block w-full border-2 border-ink bg-wall px-3 font-normal";

  return (
    <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-5">
        <h2 className="font-sign text-3xl leading-none">Where to deliver</h2>
        <Field
          label="Name"
          name="name"
          autoComplete="name"
          defaultValue={saved?.name ?? userName}
          maxLength={80}
          required
        />
        <Field
          label="Mobile number"
          hint="A Pakistani number, like 0300 1234567."
          name="phone"
          type="tel"
          autoComplete="tel"
          defaultValue={saved?.phone}
          maxLength={20}
          required
        />
        <label className="block text-lg font-semibold">
          Area
          <span className="block text-base font-normal">We only deliver in Karachi.</span>
          <select name="area" defaultValue={saved?.area ?? ""} required className={`${boxStyle} h-12`}>
            <option value="" disabled>
              Choose your area
            </option>
            {KARACHI_AREAS.map((area) => (
              <option key={area}>{area}</option>
            ))}
          </select>
        </label>
        <label className="block text-lg font-semibold">
          Address
          <span className="block text-base font-normal">
            Flat or house number, building, street and a landmark.
          </span>
          <textarea
            name="address"
            autoComplete="street-address"
            defaultValue={saved?.address}
            rows={3}
            maxLength={300}
            required
            className={`${boxStyle} py-2`}
          />
        </label>

        <fieldset className="space-y-3">
          <legend className="font-sign text-3xl leading-none">How to pay</legend>
          <PaymentOption
            title="Cash on delivery"
            text="Pay the rider when your order arrives."
            isChosen={payment === "cod"}
            onChoose={() => setPayment("cod")}
          />
          <PaymentOption
            title="Pay now (test)"
            text="Opens a practice payment page. It never asks for a card."
            isChosen={payment === "paid_test"}
            onChoose={() => setPayment("paid_test")}
          />
        </fieldset>
      </div>

      <div className="border-2 border-ink p-5 lg:self-start">
        <h2 className="font-sign text-3xl leading-none">Your order</h2>
        <ul className="my-4 space-y-2">
          {cart.items.map((item) => (
            <li key={item.variant_id} className="flex justify-between gap-4">
              <span>
                {item.quantity} x {item.name}, {[item.size, item.colour].filter(Boolean).join(", ")}
              </span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <Totals subtotal={cart.subtotal} delivery={cart.delivery} total={cart.total} />
        {error && (
          <p role="alert" className="mt-4 border-2 border-geru p-3 text-lg font-semibold text-geru-dark">
            {error}
          </p>
        )}
        <button
          disabled={isBusy}
          className="mt-5 w-full bg-board px-6 py-4 text-xl font-bold text-wall hover:bg-ink disabled:cursor-wait disabled:bg-ink/60"
        >
          {isBusy ? "Please wait" : payment === "cod" ? "Place order" : "Go to test payment"}
        </button>
        <Link href="/cart" className="mt-4 block text-center font-semibold underline">
          Back to cart
        </Link>
      </div>
    </form>
  );
}

type OptionProps = { title: string; text: string; isChosen: boolean; onChoose: () => void };

function PaymentOption({ title, text, isChosen, onChoose }: OptionProps) {
  return (
    <label
      className={`flex cursor-pointer gap-3 border-2 border-ink p-4 text-lg ${isChosen ? "bg-paint" : ""}`}
    >
      <input type="radio" checked={isChosen} onChange={onChoose} className="size-5 accent-board" />
      <span>
        <span className="block leading-tight font-bold">{title}</span>
        {text}
      </span>
    </label>
  );
}
