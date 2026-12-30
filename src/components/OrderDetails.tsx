import { formatPrice } from "@/lib/money";
import { paymentLabels } from "@/lib/order-text";
import type { Order, OrderItem } from "@/lib/orders";
import Totals from "./Totals";

type Props = { order: Order; items: OrderItem[]; showSuggestions?: boolean };

// The items, totals and address of one order. Customers and admins both see this.
export default function OrderDetails({ order, items, showSuggestions = false }: Props) {
  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <h2 className="font-sign text-3xl leading-none">Items</h2>
        <ul className="my-4 divide-y-2 divide-ink border-y-2 border-ink text-lg">
          {items.map((item) => (
            <li key={item.id} className="flex justify-between gap-4 py-2">
              <span>
                {item.quantity} x {item.product_name},{" "}
                {[item.size, item.colour].filter(Boolean).join(", ")}
                {showSuggestions && item.from_suggestion && (
                  <span className="block text-base font-semibold text-enamel">
                    Added from a suggestion
                  </span>
                )}
              </span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <Totals subtotal={order.subtotal} delivery={order.delivery} total={order.total} />
      </div>
      <div className="text-lg">
        <h2 className="font-sign text-3xl leading-none">Delivery</h2>
        <address className="mt-4 break-words whitespace-pre-line not-italic">
          {order.name}
          <br />
          {order.phone}
          <br />
          {order.address}
          <br />
          {order.area === "Other area in Karachi" ? "Karachi" : `${order.area}, Karachi`}
        </address>
        <h2 className="mt-8 font-sign text-3xl leading-none">Payment</h2>
        <p className="mt-2">{paymentLabels[order.payment]}</p>
      </div>
    </div>
  );
}
