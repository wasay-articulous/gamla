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
      <h1 className="headline text-4xl sm:text-5xl">Orders</h1>
      <ul className="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
        {[["", "All"], ...Object.entries(statusLabels)].map(([value, label]) => (
          <li key={value}>
            <Link
              href={value ? `/admin/orders?status=${value}` : "/admin/orders"}
              aria-current={value === (status ?? "") ? "page" : undefined}
              className="block rounded-full bg-tile px-4 py-2 transition-colors hover:bg-ink/15 aria-[current=page]:bg-forest aria-[current=page]:text-wall"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
      {orders.length === 0 ? (
        <p className="mt-8">No orders here.</p>
      ) : (
        <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
          {orders.map((order) => (
            <li key={order.id}>
              <Link
                href={`/admin/orders/${order.id}`}
                className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 transition-colors hover:text-leaf"
              >
                <span className="min-w-0">
                  <span className="block font-semibold break-words underline underline-offset-4">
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
      {orders.length === 100 && <p className="mt-4 text-sm text-soft">Showing the newest 100 orders.</p>}
    </>
  );
}
