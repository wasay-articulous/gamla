import type { CartLine } from "./cart-lines";
import type { Details } from "./checkout";
import { pool } from "./db";
import { calculateTotals } from "./money";

export type OrderStatus = "placed" | "shipped" | "delivered" | "cancelled";

export type Order = Details & {
  id: number;
  status: OrderStatus;
  payment: "cod" | "paid_test";
  subtotal: number;
  delivery: number;
  total: number;
  created_at: Date;
};

export type OrderItem = {
  id: number;
  product_name: string;
  size: string;
  colour: string;
  price: number;
  quantity: number;
  from_suggestion: boolean;
};

type NewOrder = {
  userId: number;
  checkoutKey: string;
  details: Details;
  payment: "cod" | "paid_test";
  lines: CartLine[];
  suggested: number[];
  seenTotal: number;
};

type LockedVariant = {
  id: number;
  name: string;
  size: string;
  colour: string;
  price: number;
  stock: number;
};

// A reason the order cannot be placed, written for the customer to read.
class OrderProblem extends Error {}

// Saves the order and lowers the stock as one transaction: either everything
// between BEGIN and COMMIT is saved, or none of it is.
export async function createOrder(
  order: NewOrder,
): Promise<{ orderId: number } | { error: string }> {
  const db = await pool.connect();
  try {
    await db.query("BEGIN");

    // FOR UPDATE locks these rows. If two people buy the last plant together, the
    // second waits here until the first is finished, and then sees a stock of 0.
    // ORDER BY makes everyone lock in the same order, so nobody waits forever.
    const { rows: variants } = await db.query<LockedVariant>(
      `SELECT v.id, p.name, v.size, v.colour, v.price, v.stock
       FROM variants v
       JOIN products p ON p.id = v.product_id
       WHERE v.id = ANY($1) AND p.is_hidden = FALSE
       ORDER BY v.id
       FOR UPDATE OF v`,
      [order.lines.map((line) => line.variantId)],
    );

    // A double click sends the same key twice. Give back the order we already made.
    const { rows: existing } = await db.query<{ id: number }>(
      "SELECT id FROM orders WHERE user_id = $1 AND checkout_key = $2",
      [order.userId, order.checkoutKey],
    );
    if (existing[0]) {
      await db.query("ROLLBACK");
      return { orderId: existing[0].id };
    }

    const items = order.lines.map((line) => {
      const variant = variants.find((variant) => variant.id === line.variantId);
      if (!variant) {
        throw new OrderProblem("Something in your cart is no longer sold. Go back to your cart.");
      }
      if (variant.stock === 0) {
        throw new OrderProblem(`Sorry, ${variant.name} has just sold out. No order was made.`);
      }
      if (variant.stock < line.quantity) {
        throw new OrderProblem(
          `Only ${variant.stock} of ${variant.name} left. Lower the quantity in your cart.`,
        );
      }
      return { ...variant, quantity: line.quantity };
    });

    // Prices come from the rows we just read, never from the browser.
    const { subtotal, delivery, total } = calculateTotals(items);
    if (total !== order.seenTotal) {
      throw new OrderProblem("A price has changed. Go back to your cart to see the new total.");
    }

    const { name, phone, area, address } = order.details;
    const { rows: saved } = await db.query<{ id: number }>(
      `INSERT INTO orders
         (user_id, checkout_key, payment, subtotal, delivery, total, name, phone, area, address)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING id`,
      [
        order.userId,
        order.checkoutKey,
        order.payment,
        subtotal,
        delivery,
        total,
        name,
        phone,
        area,
        address,
      ],
    );
    const orderId = saved[0].id;

    for (const item of items) {
      await db.query(
        `INSERT INTO order_items
           (order_id, variant_id, product_name, size, colour, price, quantity, from_suggestion)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          orderId,
          item.id,
          item.name,
          item.size,
          item.colour,
          item.price,
          item.quantity,
          order.suggested.includes(item.id),
        ],
      );
      await db.query("UPDATE variants SET stock = stock - $1 WHERE id = $2", [
        item.quantity,
        item.id,
      ]);
    }

    await db.query("COMMIT");
    return { orderId };
  } catch (error) {
    await db.query("ROLLBACK");
    if (error instanceof OrderProblem) return { error: error.message };
    throw error;
  } finally {
    db.release();
  }
}

// Which way an order can move. Delivered and cancelled are the end of the road,
// so an order can only be cancelled once and its stock only comes back once.
export const nextStatuses: Record<OrderStatus, OrderStatus[]> = {
  placed: ["shipped", "cancelled"],
  shipped: ["delivered", "cancelled"],
  delivered: [],
  cancelled: [],
};

// Cancelling puts the items back in stock, in the same transaction.
export async function changeOrderStatus(orderId: number, newStatus: OrderStatus) {
  const db = await pool.connect();
  try {
    await db.query("BEGIN");

    // The lock makes a second admin, or a second click, wait for this change.
    const { rows } = await db.query<{ status: OrderStatus }>(
      "SELECT status FROM orders WHERE id = $1 FOR UPDATE",
      [orderId],
    );
    const canMove = rows[0] && nextStatuses[rows[0].status].includes(newStatus);
    if (canMove) {
      await db.query("UPDATE orders SET status = $1 WHERE id = $2", [newStatus, orderId]);
    }

    if (canMove && newStatus === "cancelled") {
      const items = await db.query<{ variant_id: number; quantity: number }>(
        "SELECT variant_id, quantity FROM order_items WHERE order_id = $1 ORDER BY variant_id",
        [orderId],
      );
      for (const item of items.rows) {
        await db.query("UPDATE variants SET stock = stock + $1 WHERE id = $2", [
          item.quantity,
          item.variant_id,
        ]);
      }
    }

    await db.query("COMMIT");
    return Boolean(canMove);
  } catch (error) {
    await db.query("ROLLBACK");
    throw error;
  } finally {
    db.release();
  }
}

// The user ID is part of the question, so a customer can never open an order
// that belongs to someone else, even by changing the number in the address bar.
export async function getOrderForUser(id: number, userId: number) {
  const { rows } = await pool.query<Order>(
    `SELECT id, status, payment, subtotal, delivery, total, name, phone, area, address, created_at
     FROM orders
     WHERE id = $1 AND user_id = $2`,
    [id, userId],
  );
  return rows[0] ?? null;
}

export type OrderSummary = Pick<Order, "id" | "status" | "total" | "created_at"> & {
  item_count: number;
};

export async function getOrdersForUser(userId: number) {
  const { rows } = await pool.query<OrderSummary>(
    `SELECT o.id, o.status, o.total, o.created_at, SUM(i.quantity)::int AS item_count
     FROM orders o
     JOIN order_items i ON i.order_id = o.id
     WHERE o.user_id = $1
     GROUP BY o.id
     ORDER BY o.id DESC`,
    [userId],
  );
  return rows;
}

export async function getOrderItems(orderId: number) {
  const { rows } = await pool.query<OrderItem>(
    `SELECT id, product_name, size, colour, price, quantity, from_suggestion
     FROM order_items
     WHERE order_id = $1
     ORDER BY id`,
    [orderId],
  );
  return rows;
}
