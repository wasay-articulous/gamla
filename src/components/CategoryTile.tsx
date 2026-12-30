import Link from "next/link";
import type { Category } from "@/lib/categories";
import ProductPicture from "./ProductPicture";

// One product stands for each category.
const pictures: Record<string, string> = {
  "low-light-plants": "/products/zz-plant.jpg",
  "bright-light-plants": "/products/rubber-plant.jpg",
  pots: "/products/terracotta-clay-pot.jpg",
  "soil-and-care": "/products/succulent-mix.jpg",
};

export default function CategoryTile({ category }: { category: Category }) {
  return (
    <li>
      <Link href={`/category/${category.slug}`} className="group block">
        <ProductPicture
          image={pictures[category.slug]}
          alt=""
          sizes="(min-width: 1024px) 300px, 50vw"
          className="aspect-4/5"
        />
        <h3 className="mt-4 text-xl leading-tight font-bold tracking-tight sm:text-2xl">{category.name}</h3>
        <p className="mt-1 text-sm text-soft">{category.description}</p>
      </Link>
    </li>
  );
}
