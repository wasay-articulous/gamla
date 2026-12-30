// Sends shop events to Google Analytics 4. Only products, prices and order numbers.
// Never a name, email, phone number or address.
export const GA_ID = "G-1J5N3FBEMK";

declare global {
  interface Window {
    gtag?: (command: "event", name: string, details: object) => void;
  }
}

// One product as Google Analytics wants it.
export type TrackedItem = {
  item_id: string;
  item_name: string;
  item_variant: string;
  price: number;
  quantity: number;
};

type Sold = { slug: string; name: string; size: string; colour: string; price: number };

export function toItem(product: Sold, quantity = 1): TrackedItem {
  return {
    item_id: product.slug,
    item_name: product.name,
    item_variant: [product.size, product.colour].filter(Boolean).join(", "),
    price: product.price,
    quantity,
  };
}

type EventName = "view_item" | "add_to_cart" | "begin_checkout" | "purchase";

// gtag is missing on the test site and when a visitor blocks Google Analytics. Then
// nothing is sent and the shop works as usual.
export function track(
  name: EventName,
  items: TrackedItem[],
  order?: { transaction_id: string; shipping: number },
) {
  const value = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  window.gtag?.("event", name, { currency: "PKR", value, items, ...order });
}
