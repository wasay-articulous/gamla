// Creates the tables and adds the four categories.
// Run with: npm run db:setup
import { readFile } from "node:fs/promises";
import { Client } from "pg";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is empty. Paste your Neon connection string into .env first.");
  process.exit(1);
}

const categories = [
  ["low-light-plants", "Low light plants", "For rooms that never get direct sun."],
  ["bright-light-plants", "Bright light plants", "For balconies and sunny windows."],
  ["pots", "Pots", "Ceramic, terracotta, hanging and self-watering."],
  ["soil-and-care", "Soil and care", "Potting mix, plant food and neem oil."],
];

const client = new Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

try {
  await client.query(await readFile("db/schema.sql", "utf8"));

  for (const [index, [slug, name, description]] of categories.entries()) {
    // ON CONFLICT updates the row, so running this twice never makes duplicates.
    await client.query(
      `INSERT INTO categories (slug, name, description, sort_order)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (slug) DO UPDATE
       SET name = $2, description = $3, sort_order = $4`,
      [slug, name, description, index + 1],
    );
  }

  const result = await client.query("SELECT COUNT(*)::int AS total FROM categories");
  console.log(`Database is ready. Categories: ${result.rows[0].total}`);
} finally {
  await client.end();
}
