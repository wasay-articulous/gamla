import { parseCartLines } from "@/lib/cart-lines";
import { priceCart } from "@/lib/cart-prices";
import { getCartSuggestions } from "@/lib/suggestions";

// The browser sends IDs and quantities. We answer with real prices and totals, and the
// pot or soil that is still missing.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const cart = await priceCart(parseCartLines(body));
  return Response.json({ ...cart, suggestions: await getCartSuggestions(cart.items) });
}
