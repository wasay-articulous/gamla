import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PlantTag from "@/components/PlantTag";
import VariantPicker from "@/components/VariantPicker";
import { lightLevels, wateringLevels } from "@/lib/care";
import type { SearchParams } from "@/lib/filters";
import { getProduct } from "@/lib/products";
import { getSuggestions } from "@/lib/suggestions";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: SearchParams;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return { title: "Page not found" };
  return { title: product.name, description: product.summary };
}

export default async function ProductPage({ params, searchParams }: Props) {
  const product = await getProduct((await params).slug);
  if (!product || product.variants.length === 0) notFound();

  // A suggestion links here with ?variant=12. Otherwise start on the first
  // size that is in stock.
  const wanted = Number((await searchParams).variant);
  const startWith =
    product.variants.find((variant) => variant.id === wanted) ??
    product.variants.find((variant) => variant.stock > 0) ??
    product.variants[0];

  // Only plants have a watering value, so only plants get suggestions.
  const suggestions = product.watering ? await getSuggestions(product.watering) : {};

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <p>
        <Link href={`/category/${product.category_slug}`} className="font-semibold underline">
          {product.category_name}
        </Link>
      </p>
      <div className="mt-4 grid gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <Image
            src={product.image}
            alt={product.name}
            width={1000}
            height={1000}
            preload
            sizes="(min-width: 1152px) 530px, (min-width: 768px) 50vw, 100vw"
            className="aspect-square w-full object-cover"
          />
          {product.image_note && <p className="mt-2 text-sm">{product.image_note}</p>}
          <PlantTag light={product.light} watering={product.watering} petSafe={product.pet_safe} />
        </div>

        <div>
          <h1 className="font-sign text-5xl leading-none text-board sm:text-6xl">{product.name}</h1>
          {product.also_known_as && <p className="mt-2">Also called {product.also_known_as}</p>}
          <p className="mt-3 text-xl leading-snug">{product.summary}</p>

          <VariantPicker
            key={startWith.id}
            productName={product.name}
            variants={product.variants}
            startWith={startWith}
            suggestions={suggestions}
          />
        </div>
      </div>

      <section className="mt-10 max-w-2xl text-lg leading-relaxed">
        <h2 className="font-sign text-3xl text-board">
          {product.light ? "Looking after it" : "Good to know"}
        </h2>
        <p className="mt-2">{product.description}</p>
        {product.light && product.watering && (
          <dl className="mt-4 space-y-2">
            <div>
              <dt className="inline font-bold">Light: </dt>
              <dd className="inline">{lightLevels[product.light].advice}</dd>
            </div>
            <div>
              <dt className="inline font-bold">Water: </dt>
              <dd className="inline">{wateringLevels[product.watering].advice}</dd>
            </div>
            <div>
              <dt className="inline font-bold">Pets: </dt>
              <dd className="inline">
                {product.pet_safe
                  ? "Safe to keep around cats and dogs."
                  : "Not safe for cats and dogs. Keep it where they cannot chew it."}
              </dd>
            </div>
          </dl>
        )}
      </section>
    </div>
  );
}
