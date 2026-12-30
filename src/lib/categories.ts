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

// Each category has its own paint colour across the site.
const colours: Record<string, string> = {
  "low-light-plants": "bg-board text-wall",
  "bright-light-plants": "bg-paint text-ink",
  pots: "bg-geru text-wall",
  "soil-and-care": "bg-enamel text-wall",
};

export function categoryColours(slug: string) {
  return colours[slug] ?? "bg-ink text-wall";
}

export function isPlantCategory(slug: string) {
  return slug.endsWith("-plants");
}
