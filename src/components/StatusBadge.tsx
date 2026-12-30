import { statusLabels } from "@/lib/order-text";
import type { OrderStatus } from "@/lib/orders";

const colours: Record<OrderStatus, string> = {
  placed: "bg-paint text-ink",
  shipped: "bg-enamel text-wall",
  delivered: "bg-board text-wall",
  cancelled: "bg-geru text-wall",
};

export default function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={`inline-block px-3 py-1 font-bold ${colours[status]}`}>
      {statusLabels[status]}
    </span>
  );
}
