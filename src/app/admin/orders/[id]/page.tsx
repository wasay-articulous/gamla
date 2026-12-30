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
      <h1 className="font-sign text-5xl leading-none text-board">Order {order.id}</h1>
      <p className="mt-2 text-lg">{formatDate(order.created_at)}</p>
      <div className="mt-4 mb-8 flex flex-wrap items-start gap-4 text-lg">
        <StatusBadge status={order.status} />
        {nextStatuses[order.status].map((next) => (
          <ActionForm
            key={next}
            action={moveOrder.bind(null, order.id, next)}
            button={buttonText[next]!}
            buttonClassName={`border-2 border-ink px-4 py-1 font-bold hover:bg-ink hover:text-wall ${next === "cancelled" ? "text-geru-dark" : ""}`}
          />
        ))}
      </div>
      <OrderDetails order={order} items={items} showSuggestions />
    </>
  );
}
