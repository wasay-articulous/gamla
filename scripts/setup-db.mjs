// Creates the tables and fills in the starting catalogue.
// Run with: npm run db:setup
import { readFile } from "node:fs/promises";
import { Client } from "pg";
import { categories, products } from "../db/catalogue.mjs";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is empty. Paste your Neon connection string into .env first.");
  process.exit(1);
}

const client = new Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

try {
  await client.query(await readFile("db/schema.sql", "utf8"));

  // Either the whole catalogue goes in, or none of it does.
  await client.query("BEGIN");

  // DO NOTHING keeps rows that already exist, so running this again
  // never undoes a price or stock change made by the admin.
  for (const [index, [slug, name, description]] of categories.entries()) {
    await client.query(
      `INSERT INTO categories (slug, name, description, sort_order)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (slug) DO NOTHING`,
      [slug, name, description, index + 1],
    );
  }

  for (const [index, product] of products.entries()) {
    const added = await client.query(
      `INSERT INTO products
         (category_id, slug, name, also_known_as, summary, description,
          image, image_note, light, watering, pet_safe, sort_order)
       VALUES
         ((SELECT id FROM categories WHERE slug = $1), $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       ON CONFLICT (slug) DO NOTHING
       RETURNING id`,
      [
        product.category,
        product.slug,
        product.name,
        product.also_known_as ?? "",
        product.summary,
        product.description,
        product.image ?? `/products/${product.slug}.jpg`,
        product.image_note ?? "",
        product.light ?? null,
        product.watering ?? null,
        product.pet_safe ?? null,
        index + 1,
      ],
    );

    // No row came back, so this product was already there. Leave it alone.
    if (added.rows.length === 0) continue;

    for (const [order, variant] of product.variants.entries()) {
      await client.query(
        `INSERT INTO variants (product_id, size, colour, price, stock, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [added.rows[0].id, variant.size, variant.colour ?? "", variant.price, variant.stock, order + 1],
      );
    }
  }

  await client.query("COMMIT");

  const totals = await client.query(
    `SELECT (SELECT COUNT(*) FROM categories) AS categories,
            (SELECT COUNT(*) FROM products)   AS products,
            (SELECT COUNT(*) FROM variants)   AS variants`,
  );
  console.log("Database is ready:", totals.rows[0]);
} catch (error) {
  await client.query("ROLLBACK");
  throw error;
} finally {
  await client.end();
}
