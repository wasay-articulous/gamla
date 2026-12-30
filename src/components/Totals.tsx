import { formatPrice } from "@/lib/money";

type Props = { subtotal: number; delivery: number; total: number };

// Subtotal, delivery and total. Used by the cart, the checkout and the orders.
export default function Totals({ subtotal, delivery, total }: Props) {
  return (
    <dl className="space-y-2">
      <div className="flex justify-between">
        <dt>Items</dt>
        <dd>{formatPrice(subtotal)}</dd>
      </div>
      <div className="flex justify-between">
        <dt>Delivery in Karachi</dt>
        <dd>{delivery === 0 ? "Free" : formatPrice(delivery)}</dd>
      </div>
      <div className="mt-4 flex justify-between border-t border-ink/15 pt-4 text-2xl font-bold tracking-tight">
        <dt>Total</dt>
        <dd>{formatPrice(total)}</dd>
      </div>
    </dl>
  );
}
