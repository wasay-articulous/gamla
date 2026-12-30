import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import OrderDetails from "@/components/OrderDetails";
import StatusBadge from "@/components/StatusBadge";
import { requireUser } from "@/lib/auth";
import type { SearchParams } from "@/lib/filters";
import { formatPrice } from "@/lib/money";
import { formatDate, statusNotes } from "@/lib/order-text";
import { getOrderForUser, getOrderItems } from "@/lib/orders";

export const metadata: Metadata = { title: "Your order", robots: { index: false } };

type Props = { params: Promise<{ id: string }>; searchParams: SearchParams };

export default async function OrderPage({ params, searchParams }: Props) {
  const user = await requireUser();
  const { id } = await params;
  if (!/^\d{1,9}$/.test(id)) notFound();

  const order = await getOrderForUser(Number(id), user.id);
  if (!order) notFound();
  const items = await getOrderItems(order.id);
  const isJustPlaced = (await searchParams).placed === "1" && order.status === "placed";

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      {isJustPlaced && (
        <div role="status" className="mb-8 bg-paint p-5 text-lg">
          <p className="font-sign text-3xl leading-none">Thank you. Your order is placed.</p>
          <p className="mt-2">
            {order.payment === "cod"
              ? `Please keep ${formatPrice(order.total)} in cash ready for the rider.`
              : "The test payment went through. No real money was taken."}
          </p>
        </div>
      )}
      <h1 className="font-sign text-5xl leading-none text-board">Order {order.id}</h1>
      <p className="mt-2 text-lg">{formatDate(order.created_at)}</p>
      <p className="mt-4 mb-8 text-lg">
        <StatusBadge status={order.status} />
        <span className="mt-2 block">{statusNotes[order.status]}</span>
      </p>
      <OrderDetails order={order} items={items} />
      <Link href="/account" className="mt-10 inline-block text-lg font-semibold underline">
        My account
      </Link>
    </div>
  );
}
