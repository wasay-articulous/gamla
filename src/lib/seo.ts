import { findPicture } from "./pictures";
import type { Product } from "./products";

export const SITE_URL = "https://gamla-store.vercel.app";

// Describes a product in the format Google reads (schema.org, as JSON-LD).
// Every size and colour is one offer, with its own price and stock.
export function getProductData(product: Product) {
  const url = `${SITE_URL}/product/${product.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    image: SITE_URL + findPicture(product.image).src,
    url,
    category: product.category_name,
    offers: product.variants.map((variant) => ({
      "@type": "Offer",
      name: [variant.size, variant.colour].filter(Boolean).join(", "),
      url: `${url}?variant=${variant.id}`,
      price: variant.price,
      priceCurrency: "PKR",
      availability:
        variant.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    })),
  };
}
