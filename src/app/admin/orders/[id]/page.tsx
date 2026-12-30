import { notFound } from "next/navigation";
import { moveOrder } from "@/actions/admin";
import ActionForm from "@/components/ActionForm";
import OrderDetails from "@/components/OrderDetails";
import StatusBadge from "@/components/StatusBadge";
import { getOrderForAdmin } from "@/lib/admin";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/order-text";
import { getOrderItems, nextStatuses, type OrderStatus } from "@/lib/orders";

const buttonText: Partial<Record<OrderStatus, string>> = {
  shipped: "Mark as shipped",
  delivered: "Mark as delivered",
  cancelled: "Cancel and return stock",
};

export default async function AdminOrderPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  if (!/^\d{1,9}$/.test(id)) notFound();
  const order = await getOrderForAdmin(Number(id));
  if (!order) notFound();
  const items = await getOrderItems(order.id);

  return (
    <>
      <h1 className="headline text-4xl sm:text-5xl">Order {order.id}</h1>
      <p className="mt-3 text-soft">{formatDate(order.created_at)}</p>
      <div className="mt-6 mb-12 flex flex-wrap items-center gap-3">
        <StatusBadge status={order.status} />
        {nextStatuses[order.status].map((next) => (
          <ActionForm
            key={next}
            action={moveOrder.bind(null, order.id, next)}
            button={buttonText[next]!}
            buttonClassName={`button-light text-sm ${next === "cancelled" ? "text-error" : ""}`}
          />
        ))}
      </div>
      <OrderDetails order={order} items={items} showSuggestions />
    </>
  );
}
