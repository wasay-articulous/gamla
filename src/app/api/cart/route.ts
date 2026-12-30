import { parseCartLines } from "@/lib/cart-lines";
import { priceCart } from "@/lib/cart-prices";

// The browser sends IDs and quantities. We answer with real prices and totals.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  return Response.json(await priceCart(parseCartLines(body)));
}
