import type { CartLine } from "./cart-lines";
import { pool } from "./db";
import { calculateTotals } from "./money";

export type PricedItem = {
  variant_id: number;
  slug: string;
  name: string;
  image: string;
  size: string;
  colour: string;
  price: number;
  stock: number;
  quantity: number;
  category_slug: string;
  watering: string | null; // Only filled in for plants.
};

export type PricedCart = {
  items: PricedItem[];
  subtotal: number;
  delivery: number;
  total: number;
};

// Looks up every price in the database. The browser only sent IDs and quantities.
// Hidden products are left out, so they cannot be bought.
export async function priceCart(lines: CartLine[]): Promise<PricedCart> {
  const result = await pool.query<Omit<PricedItem, "quantity">>(
    `SELECT v.id AS variant_id, p.slug, p.name, p.image, v.size, v.colour, v.price, v.stock,
            p.watering, c.slug AS category_slug
     FROM variants v
     JOIN products p ON p.id = v.product_id
     JOIN categories c ON c.id = p.category_id
     WHERE v.id = ANY($1) AND p.is_hidden = FALSE`,
    [lines.map((line) => line.variantId)],
  );

  const items: PricedItem[] = [];
  for (const line of lines) {
    const row = result.rows.find((row) => row.variant_id === line.variantId);
    if (row) items.push({ ...row, quantity: line.quantity });
  }
  return { items, ...calculateTotals(items) };
}
