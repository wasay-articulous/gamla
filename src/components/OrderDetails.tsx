import { formatPrice } from "@/lib/money";
import { paymentLabels } from "@/lib/order-text";
import type { Order, OrderItem } from "@/lib/orders";
import Totals from "./Totals";

type Props = { order: Order; items: OrderItem[]; showSuggestions?: boolean };

// The items, totals and address of one order. Customers and admins both see this.
export default function OrderDetails({ order, items, showSuggestions = false }: Props) {
  return (
    <div className="grid gap-12 md:grid-cols-2 lg:gap-20">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Items</h2>
        <ul className="my-5 divide-y divide-ink/10 border-y border-ink/10">
          {items.map((item) => (
            <li key={item.id} className="flex justify-between gap-4 py-3">
              <span>
                {item.quantity} x {item.product_name},{" "}
                {[item.size, item.colour].filter(Boolean).join(", ")}
                {showSuggestions && item.from_suggestion && (
                  <span className="block text-sm font-semibold text-leaf">
                    Added from a suggestion
                  </span>
                )}
              </span>
              <span className="whitespace-nowrap">{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <Totals subtotal={order.subtotal} delivery={order.delivery} total={order.total} />
      </div>
      <div className="min-w-0">
        <h2 className="text-2xl font-bold tracking-tight">Delivery</h2>
        <address className="mt-5 break-words whitespace-pre-line not-italic">
          {order.name}
          <br />
          {order.phone}
          <br />
          {order.address}
          <br />
          {order.area === "Other area in Karachi" ? "Karachi" : `${order.area}, Karachi`}
        </address>
        <h2 className="mt-10 text-2xl font-bold tracking-tight">Payment</h2>
        <p className="mt-3">{paymentLabels[order.payment]}</p>
      </div>
    </div>
  );
}
