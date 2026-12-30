import type { Category } from "@/lib/categories";

// Each category gets its own paint colour.
const boardColours: Record<string, string> = {
  "low-light-plants": "bg-board text-wall",
  "bright-light-plants": "bg-paint text-ink",
  pots: "bg-geru text-wall",
  "soil-and-care": "bg-enamel text-wall",
};

export default function CategoryBoard({ category }: { category: Category }) {
  const colours = boardColours[category.slug] ?? "bg-ink text-wall";

  return (
    <li className={`pinstripe px-7 py-8 sm:py-10 ${colours}`}>
      <h3 className="font-sign text-3xl leading-none sm:text-4xl">{category.name}</h3>
      <p className="mt-2 text-lg leading-snug">{category.description}</p>
    </li>
  );
}
