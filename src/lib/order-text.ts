import type { OrderStatus } from "./orders";

export const statusLabels: Record<OrderStatus, string> = {
  placed: "Placed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const statusNotes: Record<OrderStatus, string> = {
  placed: "We have your order and are packing it.",
  shipped: "Your order is with the rider.",
  delivered: "Your order has arrived. Enjoy your plants.",
  cancelled: "This order was cancelled. Nothing will be delivered.",
};

export const paymentLabels = {
  cod: "Cash on delivery",
  paid_test: "Paid online (test payment)",
};

// Always Karachi time, wherever the server is.
export function formatDate(date: Date) {
  return date.toLocaleString("en-GB", {
    timeZone: "Asia/Karachi",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}
