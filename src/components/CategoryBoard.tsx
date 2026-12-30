import Link from "next/link";
import { categoryColours, type Category } from "@/lib/categories";

export default function CategoryBoard({ category }: { category: Category }) {
  return (
    <li>
      <Link
        href={`/category/${category.slug}`}
        className={`pinstripe group block px-7 py-8 sm:py-10 ${categoryColours(category.slug)}`}
      >
        <h3 className="font-sign text-3xl leading-none group-hover:underline sm:text-4xl">
          {category.name}
        </h3>
        <p className="mt-2 text-lg leading-snug">{category.description}</p>
      </Link>
    </li>
  );
}
