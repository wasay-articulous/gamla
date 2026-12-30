// The only two things the cart remembers about each item. No names, no prices.
export type CartLine = { variantId: number; quantity: number };

export const MAX_QUANTITY = 20;

// Cart data comes from the browser, where anyone can edit it. This keeps only
// sensible lines and is used in the browser and again on the server.
export function parseCartLines(input: unknown): CartLine[] {
  if (!Array.isArray(input)) return [];

  const quantities = new Map<number, number>();
  for (const line of input.slice(0, 50)) {
    const variantId = Number(line?.variantId);
    const quantity = Number(line?.quantity);
    const isValid =
      Number.isInteger(variantId) &&
      variantId > 0 &&
      variantId < 2_000_000_000 &&
      Number.isInteger(quantity) &&
      quantity > 0;
    if (!isValid) continue;

    // If the same item is listed twice, add the two quantities together.
    const total = (quantities.get(variantId) ?? 0) + quantity;
    quantities.set(variantId, Math.min(total, MAX_QUANTITY));
  }
  return [...quantities].map(([variantId, quantity]) => ({ variantId, quantity }));
}
