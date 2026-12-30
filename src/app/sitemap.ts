import type { MetadataRoute } from "next";
import { getCategories } from "@/lib/categories";
import { getProducts } from "@/lib/products";
import { SITE_URL } from "@/lib/seo";

// Read the database on every visit, so new products appear and hidden ones do not.
export const dynamic = "force-dynamic";

// Served at /sitemap.xml. It lists every page a search engine should know.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products] = await Promise.all([getCategories(), getProducts({})]);

  const paths = [
    "/",
    "/shop",
    ...categories.map((category) => `/category/${category.slug}`),
    ...products.map((product) => `/product/${product.slug}`),
    "/contact",
    "/delivery",
    "/returns",
    "/privacy",
  ];
  return paths.map((path) => ({ url: SITE_URL + path }));
}
