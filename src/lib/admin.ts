import { pool } from "./db";
import type { Order, OrderStatus, OrderSummary } from "./orders";
import type { Product, Variant } from "./products";

// Every number on the admin home page.
export async function getDashboard() {
  const orders = await pool.query<{ waiting: number; counted: number; with_suggestion: number }>(
    `SELECT COUNT(*) FILTER (WHERE status = 'placed')::int     AS waiting,
            COUNT(*) FILTER (WHERE status <> 'cancelled')::int AS counted,
            COUNT(*) FILTER (
              WHERE status <> 'cancelled'
                AND EXISTS (SELECT 1 FROM order_items i
                            WHERE i.order_id = o.id AND i.from_suggestion)
            )::int AS with_suggestion
     FROM orders o`,
  );
  const lowStock = await pool.query<Variant & { product_id: number; name: string }>(
    `SELECT v.id, v.size, v.colour, v.price, v.stock, p.id AS product_id, p.name
     FROM variants v
     JOIN products p ON p.id = v.product_id
     WHERE v.stock <= 3 AND p.is_hidden = FALSE
     ORDER BY v.stock, p.name, v.sort_order`,
  );
  return { ...orders.rows[0], lowStock: lowStock.rows };
}

export async function getAllOrders(status: OrderStatus | null) {
  const { rows } = await pool.query<OrderSummary & Pick<Order, "name" | "area">>(
    `SELECT o.id, o.status, o.total, o.created_at, o.name, o.area,
            SUM(i.quantity)::int AS item_count
     FROM orders o
     JOIN order_items i ON i.order_id = o.id
     WHERE $1::text IS NULL OR o.status = $1
     GROUP BY o.id
     ORDER BY o.id DESC
     LIMIT 100`,
    [status],
  );
  return rows;
}

// Unlike getOrderForUser this finds anyone's order, so only admin pages use it.
export async function getOrderForAdmin(id: number) {
  const { rows } = await pool.query<Order>(
    `SELECT id, status, payment, subtotal, delivery, total, name, phone, area, address, created_at
     FROM orders
     WHERE id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

export async function getAllProducts() {
  const { rows } = await pool.query<{
    id: number;
    name: string;
    image: string;
    is_hidden: boolean;
    category_name: string;
    sizes: number;
    total_stock: number;
  }>(
    `SELECT p.id, p.name, p.image, p.is_hidden, c.name AS category_name,
            COUNT(v.id)::int                AS sizes,
            COALESCE(SUM(v.stock), 0)::int  AS total_stock
     FROM products p
     JOIN categories c ON c.id = p.category_id
     LEFT JOIN variants v ON v.product_id = p.id
     GROUP BY p.id, c.id
     ORDER BY c.sort_order, p.sort_order, p.id`,
  );
  return rows;
}

export type AdminProduct = Omit<Product, "category_name"> & { is_hidden: boolean };

// Hidden products are included, so they can be edited and shown again.
export async function getProductForAdmin(id: number): Promise<AdminProduct | null> {
  const products = await pool.query<Omit<AdminProduct, "variants">>(
    `SELECT p.id, p.slug, p.name, p.also_known_as, p.summary, p.description, p.image, p.image_note,
            p.light, p.watering, p.pet_safe, p.is_hidden, c.slug AS category_slug
     FROM products p
     JOIN categories c ON c.id = p.category_id
     WHERE p.id = $1`,
    [id],
  );
  if (!products.rows[0]) return null;

  const variants = await pool.query<Variant>(
    "SELECT id, size, colour, price, stock FROM variants WHERE product_id = $1 ORDER BY sort_order, id",
    [id],
  );
  return { ...products.rows[0], variants: variants.rows };
}
