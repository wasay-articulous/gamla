import { cache } from "react";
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

export const getCategory = cache(async (slug: string): Promise<Category | null> => {
  const result = await pool.query<Category>(
    "SELECT slug, name, description FROM categories WHERE slug = $1",
    [slug],
  );
  return result.rows[0] ?? null;
});

export function isPlantCategory(slug: string) {
  return slug.endsWith("-plants");
}
