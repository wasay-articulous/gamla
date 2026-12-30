"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import sharp from "sharp";
import { requireAdmin } from "@/lib/auth";
import { lightLevels, wateringLevels } from "@/lib/care";
import { getCategory, isPlantCategory } from "@/lib/categories";
import { pool } from "@/lib/db";
import { readText, type FormResult } from "@/lib/forms";
import { changeOrderStatus, type OrderStatus } from "@/lib/orders";

// These actions can be called by anyone who knows their address, not only from
// the admin pages. That is why each one starts by checking the role again.

export async function moveOrder(orderId: number, newStatus: OrderStatus): Promise<FormResult> {
  await requireAdmin();
  const moved = await changeOrderStatus(orderId, newStatus);
  refresh();
  if (!moved) return { error: "This order was already changed. The page now shows its real status." };
}

// Makes the photo square and small, and saves it in the database.
async function savePhoto(file: File) {
  const data = await sharp(Buffer.from(await file.arrayBuffer()))
    .rotate() // Phone photos can be stored sideways.
    .resize(1000, 1000, { fit: "cover" })
    .jpeg({ quality: 80 })
    .toBuffer()
    .catch(() => null);
  if (!data) return null;

  const { rows } = await pool.query<{ id: string }>(
    "INSERT INTO images (data) VALUES ($1) RETURNING id",
    [data],
  );
  return `/images/${rows[0].id}`;
}

// Adds a product when productId is null, and edits it otherwise.
export async function saveProduct(
  productId: number | null,
  formData: FormData,
): Promise<FormResult> {
  await requireAdmin();

  const name = readText(formData, "name");
  const summary = readText(formData, "summary");
  const description = readText(formData, "description");
  const category = await getCategory(readText(formData, "category"));
  if (!category) return { error: "Choose a category." };
  if (name.length < 2 || name.length > 80) return { error: "Enter a name, up to 80 letters." };
  if (summary.length < 10 || summary.length > 160) {
    return { error: "Write a short description between 10 and 160 letters." };
  }
  if (description.length < 20) return { error: "Write a full description of at least 20 letters." };

  // Only plants have a tag. Pots and soil keep these three empty.
  const isPlant = isPlantCategory(category.slug);
  const light = isPlant ? readText(formData, "light") : null;
  const watering = isPlant ? readText(formData, "watering") : null;
  const petSafe = isPlant ? readText(formData, "pet_safe") : null;
  if (isPlant && !(light! in lightLevels && watering! in wateringLevels && petSafe)) {
    return { error: "Choose the light, water and pet safety for this plant." };
  }

  const file = formData.get("photo");
  const hasPhoto = file instanceof File && file.size > 0;
  if (!productId && !hasPhoto) return { error: "Choose a photo." };
  const photo = hasPhoto ? await savePhoto(file) : null;
  if (hasPhoto && !photo) return { error: "We cannot read that photo. Use a JPG, PNG or WebP file." };

  const values = [
    name,
    summary,
    description,
    category.slug,
    light,
    watering,
    petSafe === null ? null : petSafe === "yes",
    readText(formData, "also_known_as"),
    readText(formData, "image_note"),
    photo,
  ];

  if (productId) {
    // COALESCE keeps the old photo when no new one was chosen.
    await pool.query(
      `UPDATE products
       SET name = $1, summary = $2, description = $3,
           category_id = (SELECT id FROM categories WHERE slug = $4),
           light = $5, watering = $6, pet_safe = $7,
           also_known_as = $8, image_note = $9, image = COALESCE($10, image)
       WHERE id = $11`,
      [...values, productId],
    );
    refresh();
    return;
  }

  // "Peace Lily" becomes the web address /product/peace-lily.
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (!slug) return { error: "Use English letters or numbers in the name." };

  // A new product stays hidden until it has a size with a price.
  const { rows } = await pool.query<{ id: number }>(
    `INSERT INTO products
       (name, summary, description, category_id, light, watering, pet_safe,
        also_known_as, image_note, image, slug, is_hidden, sort_order)
     VALUES ($1, $2, $3, (SELECT id FROM categories WHERE slug = $4), $5, $6, $7,
             $8, $9, $10, $11, TRUE, 1000)
     ON CONFLICT (slug) DO NOTHING
     RETURNING id`,
    [...values, slug],
  );
  if (!rows[0]) return { error: "There is already a product with this name." };
  redirect(`/admin/products/${rows[0].id}`);
}

export async function setHidden(productId: number, isHidden: boolean): Promise<FormResult> {
  await requireAdmin();
  const { rowCount } = await pool.query(
    `UPDATE products SET is_hidden = $1
     WHERE id = $2 AND ($1 OR EXISTS (SELECT 1 FROM variants WHERE product_id = $2))`,
    [isHidden, productId],
  );
  refresh();
  if (!rowCount) return { error: "Add at least one size and price first." };
}

// Adds a size when variantId is null, and edits it otherwise.
// shownStock is the stock the admin was looking at when typing the new number.
export async function saveVariant(
  productId: number,
  variantId: number | null,
  shownStock: number,
  formData: FormData,
): Promise<FormResult> {
  await requireAdmin();

  const size = readText(formData, "size");
  const colour = readText(formData, "colour");
  const price = Number(readText(formData, "price"));
  const stock = Number(readText(formData, "stock"));
  if (!size || size.length > 40 || colour.length > 40) return { error: "Enter a size." };
  if (!Number.isInteger(price) || price < 1 || price > 1_000_000) {
    return { error: "Enter a price in whole rupees." };
  }
  if (!Number.isInteger(stock) || stock < 0 || stock > 10_000) {
    return { error: "Enter the stock as a whole number, 0 or more." };
  }

  const twin = await pool.query(
    `SELECT 1 FROM variants
     WHERE product_id = $1 AND size = $2 AND colour = $3 AND id IS DISTINCT FROM $4`,
    [productId, size, colour, variantId],
  );
  if (twin.rowCount) return { error: "This size and colour is already listed." };

  if (!variantId) {
    await pool.query(
      `INSERT INTO variants (product_id, size, colour, price, stock, sort_order)
       VALUES ($1, $2, $3, $4, $5,
               (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM variants WHERE product_id = $1))`,
      [productId, size, colour, price, stock],
    );
    refresh();
    return;
  }

  // Changing 10 to 15 adds 5. If one was sold while the admin was typing,
  // the result is 14, so that sale is not forgotten.
  const { rowCount } = await pool.query(
    `UPDATE variants
     SET size = $1, colour = $2, price = $3, stock = stock + $4
     WHERE id = $5 AND product_id = $6 AND stock + $4 >= 0`,
    [size, colour, price, stock - shownStock, variantId, productId],
  );
  refresh();
  if (!rowCount) return { error: "Some were sold while you were typing. The box now shows the real stock." };
}
