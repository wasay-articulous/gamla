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
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-sign text-5xl leading-none text-board">Hello, {user.name}</h1>
      <p className="mt-2 text-lg break-words">Signed in as {user.email}</p>
      {user.role === "admin" && (
        <Link href="/admin" className="mt-4 inline-block bg-board px-5 py-3 text-lg font-bold text-wall hover:bg-ink">
          Open the admin area
        </Link>
      )}
      <div className="mt-4">
        <ActionForm
          action={signOut}
          button="Sign out"
          buttonClassName="border-2 border-ink px-4 py-2 font-bold hover:bg-paint"
        />
      </div>

      <h2 className="mt-12 font-sign text-3xl leading-none">Your orders</h2>
      {orders.length === 0 ? (
        <p className="mt-4 text-lg">
          You have not ordered anything yet.{" "}
          <Link href="/shop" className="font-semibold underline">
            Find a plant
          </Link>
        </p>
      ) : (
        <ul className="mt-4 divide-y-2 divide-ink border-y-2 border-ink">
          {orders.map((order) => (
            <li key={order.id}>
              <Link
                href={`/orders/${order.id}`}
                className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-lg hover:bg-paint"
              >
                <span>
                  <span className="block font-bold underline">Order {order.id}</span>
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
