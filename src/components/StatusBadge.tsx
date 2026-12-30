import { statusLabels } from "@/lib/order-text";
import type { OrderStatus } from "@/lib/orders";

const colours: Record<OrderStatus, string> = {
  placed: "bg-ink/10 text-ink",
  shipped: "bg-leaf text-wall",
  delivered: "bg-forest text-wall",
  cancelled: "bg-error/10 text-error",
};

export default function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${colours[status]}`}>
      {statusLabels[status]}
    </span>
  );
}
