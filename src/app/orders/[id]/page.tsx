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
    <div className="page max-w-5xl">
      {isJustPlaced && (
        <div role="status" className="mb-12 rounded-2xl bg-forest p-6 text-wall sm:p-8">
          <p className="text-2xl leading-tight font-bold tracking-tight">Thank you. Your order is placed.</p>
          <p className="mt-2">
            {order.payment === "cod"
              ? `Please keep ${formatPrice(order.total)} in cash ready for the rider.`
              : "The test payment went through. No real money was taken."}
          </p>
        </div>
      )}
      <h1 className="headline text-5xl sm:text-7xl">Order {order.id}</h1>
      <p className="mt-5 text-soft">{formatDate(order.created_at)}</p>
      <p className="mt-6 mb-12">
        <StatusBadge status={order.status} />
        <span className="mt-3 block">{statusNotes[order.status]}</span>
      </p>
      <OrderDetails order={order} items={items} />
      <Link href="/account" className="text-link mt-14 inline-block">
        My account
      </Link>
    </div>
  );
}
