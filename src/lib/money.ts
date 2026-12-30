// Prices are whole rupees. \u00A0 is a space that never breaks onto a new line.
export function formatPrice(rupees: number) {
  return `Rs\u00A0${rupees.toLocaleString("en-US")}`;
}

export const DELIVERY_FEE = 250;
export const FREE_DELIVERY_FROM = 1500;

// The only place where totals are worked out. The cart, the checkout and the
// saved order all use it, always with prices that came from the database.
export function calculateTotals(items: { price: number; quantity: number }[]) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const isFree = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM;
  const delivery = isFree ? 0 : DELIVERY_FEE;
  return { subtotal, delivery, total: subtotal + delivery };
}

export function stockMessage(stock: number) {
  if (stock === 0) return "Out of stock";
  if (stock <= 3) return `Only ${stock} left`;
  return `${stock} in stock`;
}
