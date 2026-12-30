import type { Metadata } from "next";
import Link from "next/link";
import { signOut } from "@/actions/auth";
import ActionForm from "@/components/ActionForm";
import StatusBadge from "@/components/StatusBadge";
import { requireUser } from "@/lib/auth";
import { formatPrice } from "@/lib/money";
import { formatDate } from "@/lib/order-text";
import { getOrdersForUser } from "@/lib/orders";

export const metadata: Metadata = { title: "My account", robots: { index: false } };

export default async function AccountPage() {
  const user = await requireUser();
  const orders = await getOrdersForUser(user.id);

  return (
    <div className="page max-w-4xl">
      <h1 className="headline text-5xl break-words sm:text-7xl">Hello, {user.name}</h1>
      <p className="mt-5 break-words text-soft">Signed in as {user.email}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {user.role === "admin" && (
          <Link href="/admin" className="button px-5 py-2.5">
            Open the admin area
          </Link>
        )}
        <ActionForm action={signOut} button="Sign out" buttonClassName="button-light" />
      </div>

      <h2 className="mt-16 text-3xl font-bold tracking-tight">Your orders</h2>
      {orders.length === 0 ? (
        <p className="mt-4">
          You have not ordered anything yet.{" "}
          <Link href="/shop" className="text-link">
            Find a plant
          </Link>
        </p>
      ) : (
        <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
          {orders.map((order) => (
            <li key={order.id}>
              <Link
                href={`/orders/${order.id}`}
                className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 transition-colors hover:text-leaf"
              >
                <span>
                  <span className="block font-semibold underline underline-offset-4">Order {order.id}</span>
                  {formatDate(order.created_at)}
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
    </div>
  );
}
