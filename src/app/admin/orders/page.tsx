import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import { getAllOrders } from "@/lib/admin";
import { requireAdmin } from "@/lib/auth";
import type { SearchParams } from "@/lib/filters";
import { formatPrice } from "@/lib/money";
import { formatDate, statusLabels } from "@/lib/order-text";
import type { OrderStatus } from "@/lib/orders";

export default async function AdminOrdersPage({ searchParams }: { searchParams: SearchParams }) {
  await requireAdmin();
  const chosen = String((await searchParams).status ?? "");
  const status = Object.hasOwn(statusLabels, chosen) ? (chosen as OrderStatus) : null;
  const orders = await getAllOrders(status);

  return (
    <>
      <h1 className="font-sign text-5xl leading-none text-board">Orders</h1>
      <ul className="mt-6 flex flex-wrap gap-2 font-bold">
        {[["", "All"], ...Object.entries(statusLabels)].map(([value, label]) => (
          <li key={value}>
            <Link
              href={value ? `/admin/orders?status=${value}` : "/admin/orders"}
              aria-current={value === (status ?? "") ? "page" : undefined}
              className="block border-2 border-ink px-4 py-2 hover:bg-paint aria-[current=page]:bg-ink aria-[current=page]:text-wall"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
      {orders.length === 0 ? (
        <p className="mt-6 text-lg">No orders here.</p>
      ) : (
        <ul className="mt-6 divide-y-2 divide-ink border-y-2 border-ink text-lg">
          {orders.map((order) => (
            <li key={order.id}>
              <Link
                href={`/admin/orders/${order.id}`}
                className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 hover:bg-paint"
              >
                <span className="min-w-0">
                  <span className="block font-bold break-words underline">
                    Order {order.id}, {order.name}
                  </span>
                  {order.area}, {formatDate(order.created_at)}
                </span>
                <span>
                  {order.item_count} {order.item_count === 1 ? "item" : "items"},{" "}
                  {formatPrice(order.total)}
                </span>
                <StatusBadge status={order.status} />
              </Link>
            </li>
          ))}
        </ul>
      )}
      {orders.length === 100 && <p className="mt-4">Showing the newest 100 orders.</p>}
    </>
  );
}
