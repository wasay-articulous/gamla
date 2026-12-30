import { pool } from "./db";

export const MAX_MESSAGES = 5;

// Counts one message from this IP address, and returns how many it sent this hour.
// It is one statement, so messages sent at the same moment are all counted.
export async function countMessage(ip: string) {
  await pool.query("DELETE FROM message_counts WHERE started < now() - interval '1 hour'");
  const { rows } = await pool.query<{ sent: number }>(
    `INSERT INTO message_counts (ip) VALUES ($1)
     ON CONFLICT (ip) DO UPDATE SET sent = message_counts.sent + 1
     RETURNING sent`,
    [ip],
  );
  return rows[0].sent;
}

export type Message = {
  id: number;
  email: string;
  order_number: number | null;
  order_exists: boolean;
  message: string;
  created_at: Date;
};

// Everyone's messages, so only the admin page uses it.
export async function getMessages() {
  const { rows } = await pool.query<Message>(
    `SELECT m.id, m.email, m.order_number, m.message, m.created_at,
            o.id IS NOT NULL AS order_exists
     FROM messages m
     LEFT JOIN orders o ON o.id = m.order_number
     ORDER BY m.id DESC
     LIMIT 100`,
  );
  return rows;
}
