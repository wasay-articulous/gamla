import { pool } from "./db";

export type Category = {
  slug: string;
  name: string;
  description: string;
};

export async function getCategories(): Promise<Category[]> {
  const result = await pool.query<Category>(
    "SELECT slug, name, description FROM categories ORDER BY sort_order",
  );
  return result.rows;
}
