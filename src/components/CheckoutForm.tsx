"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toItem, track } from "@/lib/analytics";
import { checkDelivery, KARACHI_AREAS } from "@/lib/checkout";
import { isNewCheckout, readSavedDelivery, saveDelivery } from "@/lib/checkout-storage";
import type { CartLine } from "@/lib/cart-lines";
import type { PricedCart } from "@/lib/cart-prices";
import { formatPrice } from "@/lib/money";
import { FormErrors, useFormErrors } from "@/lib/use-form-errors";
import { usePlaceOrder } from "@/lib/use-place-order";
import Field, { SelectField } from "./Field";
import Totals from "./Totals";

type Props = { userId: number; userName: string };

// Loads the cart first. The form itself is only shown when there is one.
export default function CheckoutForm({ userId, userName }: Props) {
  const order = usePlaceOrder(userId);

  if (order.isDone) return <p>Your order is placed. Opening it now.</p>;
  if (order.failed) {
    return <p role="alert">We could not load your cart. Refresh the page to try again.</p>;
  }
  if (!order.lines || !order.cart) return <p>Loading your cart.</p>;
  if (order.lines.length === 0) {
    return (
      <p>
        Your cart is empty. <Link href="/shop" className="text-link">Find a plant</Link>
      </p>
    );
  }
  return <Form userId={userId} userName={userName} order={order} lines={order.lines} cart={order.cart} />;
}

type FormProps = Props & {
  order: ReturnType<typeof usePlaceOrder>;
  lines: CartLine[];
  cart: PricedCart;
};

function Form({ userId, userName, order, lines, cart }: FormProps) {
  const router = useRouter();
  const { error, setError, isBusy, place } = order;
  const { errors, formProps, checkAll } = useFormErrors(checkDelivery);
  // Filled in already if they come back here from the test payment page.
  const [saved] = useState(() => readSavedDelivery(userId));
  const [payment, setPayment] = useState<"cod" | "paid_test">("cod");

  // Counted once for each checkout, not again after a refresh or a failed payment.
  useEffect(() => {
    if (!isNewCheckout(lines)) return;
    track("begin_checkout", cart.items.map((item) => toItem(item, item.quantity)));
  }, [lines, cart]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!checkAll(event.currentTarget)) return;
    const delivery = Object.fromEntries(new FormData(event.currentTarget));

    if (payment === "paid_test") {
      saveDelivery(userId, delivery);
      router.push("/checkout/pay");
      return;
    }
    place({ delivery, payment });
  }

  return (
    <form
      {...formProps}
      onSubmit={handleSubmit}
      className="grid gap-12 lg:grid-cols-[1fr_24rem] lg:gap-20"
    >
      <div>
        <FormErrors value={errors}>
          <h2 className="text-2xl font-bold tracking-tight">Where to deliver</h2>
          <p className="mt-1 text-sm text-soft">We only deliver in Karachi.</p>
          <div className="mt-6 grid gap-x-5 gap-y-3 sm:grid-cols-2">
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
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="0300 1234567"
              defaultValue={saved?.phone}
              maxLength={20}
              required
            />
            <SelectField
              label="Area"
              name="area"
              placeholder="Choose your area"
              options={KARACHI_AREAS.map((area) => [area, area])}
              defaultValue={saved?.area}
              required
            />
            <Field
              label="Flat or house number"
              name="flat"
              defaultValue={saved?.flat}
              maxLength={40}
              required
            />
            <Field
              label="Building name"
              name="building"
              defaultValue={saved?.building}
              maxLength={80}
            />
            <Field
              label="Street or block"
              name="street"
              autoComplete="address-line1"
              defaultValue={saved?.street}
              maxLength={100}
              required
            />
            <Field
              label="Nearby landmark"
              name="landmark"
              defaultValue={saved?.landmark}
              maxLength={80}
            />
          </div>
        </FormErrors>

        <fieldset className="mt-10 space-y-3">
          <legend className="mb-5 text-2xl font-bold tracking-tight">How to pay</legend>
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

      {/* On a laptop this starts beside the headline and stays on screen while the form
          scrolls. It is never taller than the window: a long list of items scrolls inside
          it, so the button is always in view. */}
      <div className="rounded-2xl bg-tile p-6 sm:p-8 lg:sticky lg:top-10 lg:-mt-30 lg:flex lg:max-h-[calc(100vh-5rem)] lg:flex-col lg:self-start lg:p-6">
        <h2 className="text-2xl font-bold tracking-tight">Your order</h2>
        <ul className="my-5 space-y-2 text-sm lg:overflow-y-auto">
          {cart.items.map((item) => (
            <li key={item.variant_id} className="flex justify-between gap-4">
              <span>
                {item.quantity} x {item.name}, {[item.size, item.colour].filter(Boolean).join(", ")}
              </span>
              <span className="whitespace-nowrap">{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <Totals subtotal={cart.subtotal} delivery={cart.delivery} total={cart.total} />
        {error && (
          <p role="alert" className="alert mt-5">
            {error}
          </p>
        )}
        <button disabled={isBusy} className="button mt-6 w-full">
          {isBusy ? "Please wait" : payment === "cod" ? "Place order" : "Go to test payment"}
        </button>
        <Link href="/cart" className="mt-5 block text-center text-sm underline underline-offset-4 hover:text-leaf">
          Back to cart
        </Link>
      </div>
    </form>
  );
}

type OptionProps = { title: string; text: string; isChosen: boolean; onChoose: () => void };

function PaymentOption({ title, text, isChosen, onChoose }: OptionProps) {
  return (
    <label className={`flex cursor-pointer gap-4 rounded-xl p-5 transition-colors ${isChosen ? "bg-ink/10" : "bg-tile"}`}>
      <input type="radio" checked={isChosen} onChange={onChoose} className="mt-0.5 size-5 shrink-0 accent-forest" />
      <span>
        <span className="block font-semibold">{title}</span>
        <span className="text-sm text-soft">{text}</span>
      </span>
    </label>
  );
}
