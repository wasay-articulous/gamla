import { cache } from "react";
import { pool } from "./db";

export type ProductSummary = {
  slug: string;
  name: string;
  summary: string;
  image: string;
  light: string | null;
  watering: string | null;
  pet_safe: boolean | null;
  price_from: number;
  total_stock: number;
};

export type Variant = {
  id: number;
  size: string;
  colour: string;
  price: number;
  stock: number;
};

export type Product = {
  id: number;
  slug: string;
  name: string;
  also_known_as: string;
  summary: string;
  description: string;
  image: string;
  image_note: string;
  light: string | null;
  watering: string | null;
  pet_safe: boolean | null;
  category_slug: string;
  category_name: string;
  variants: Variant[];
};

export type Filters = {
  category?: string;
  search?: string;
  light?: string;
  watering?: string;
  petSafe?: boolean;
};

// Used by the shop page, the category pages and the home page.
// Each filter is skipped when its value is NULL, so one query covers every mix.
export async function getProducts(filters: Filters): Promise<ProductSummary[]> {
  const result = await pool.query<ProductSummary>(
    `SELECT p.slug, p.name, p.summary, p.image, p.light, p.watering, p.pet_safe,
            MIN(v.price)      AS price_from,
            SUM(v.stock)::int AS total_stock
     FROM products p
     JOIN categories c ON c.id = p.category_id
     JOIN variants v ON v.product_id = p.id
     WHERE p.is_hidden = FALSE
       AND ($1::text IS NULL OR c.slug = $1)
       AND ($2::text IS NULL
            OR strpos(lower(concat_ws(' ', p.name, p.also_known_as, p.summary, c.name)), lower($2)) > 0)
       AND ($3::text IS NULL OR p.light = $3)
       AND ($4::text IS NULL OR p.watering = $4)
       AND ($5::boolean IS NULL OR p.pet_safe = $5)
     GROUP BY p.id
     -- When searching, products with the word in their name come first.
     ORDER BY ($2::text IS NOT NULL AND strpos(lower(p.name), lower($2)) > 0) DESC,
              p.sort_order, p.id`,
    [
      filters.category || null,
      filters.search || null,
      filters.light || null,
      filters.watering || null,
      filters.petSafe || null,
    ],
  );
  return result.rows;
}

// cache() lets the page and its <title> share one lookup during a request.
export const getProduct = cache(async (slug: string): Promise<Product | null> => {
  const products = await pool.query<Omit<Product, "variants">>(
    `SELECT p.id, p.slug, p.name, p.also_known_as, p.summary, p.description, p.image, p.image_note,
            p.light, p.watering, p.pet_safe,
            c.slug AS category_slug, c.name AS category_name
     FROM products p
     JOIN categories c ON c.id = p.category_id
     WHERE p.slug = $1 AND p.is_hidden = FALSE`,
    [slug],
  );
  const product = products.rows[0];
  if (!product) return null;

  const variants = await pool.query<Variant>(
    `SELECT id, size, colour, price, stock
     FROM variants
     WHERE product_id = $1
     ORDER BY sort_order, id`,
    [product.id],
  );
  return { ...product, variants: variants.rows };
});
