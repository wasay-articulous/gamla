import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CareIcons from "@/components/CareIcons";
import ProductPicture from "@/components/ProductPicture";
import VariantPicker from "@/components/VariantPicker";
import { lightLevels, nurseryPotNote, wateringLevels } from "@/lib/care";
import { isPlantCategory } from "@/lib/categories";
import type { SearchParams } from "@/lib/filters";
import { formatPrice } from "@/lib/money";
import { getProduct } from "@/lib/products";
import { getProductData } from "@/lib/seo";
import { getSuggestions } from "@/lib/suggestions";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: SearchParams;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return { title: "Page not found" };
  return {
    title: `${product.name}, delivered in Karachi`,
    description: `${product.summary} From ${formatPrice(Math.min(...product.variants.map((variant) => variant.price)))}.`,
    // The same address for every ?variant=, so Google sees one page.
    alternates: { canonical: `/product/${product.slug}` },
  };
}

export default async function ProductPage({ params, searchParams }: Props) {
  const product = await getProduct((await params).slug);
  if (!product || product.variants.length === 0) notFound();

  // The line under a pot's photo names its colour, such as "Photo shows Cream".
  // The page opens with that colour, so the photo and the choice always match.
  const inPhoto = product.variants.filter(
    (variant) => variant.colour && product.image_note.includes(variant.colour),
  );
  const choices = inPhoto.length > 0 ? inPhoto : product.variants;

  // A suggestion links here with ?variant=12. Otherwise start on the first size
  // that is in stock.
  const wanted = Number((await searchParams).variant);
  const startWith =
    product.variants.find((variant) => variant.id === wanted) ??
    choices.find((variant) => variant.stock > 0) ??
    choices[0];

  // Only plants have a watering value, so only plants get suggestions.
  const suggestions = product.watering ? await getSuggestions(product.watering) : {};

  return (
    <div className="mx-auto max-w-7xl px-5 pt-5 pb-24 sm:px-8 sm:pt-8 sm:pb-40">
      <script
        type="application/ld+json"
        // Changing "<" stops text typed in the admin area from ending this script early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getProductData(product)).replace(/</g, "\\u003c"),
        }}
      />
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div className="md:sticky md:top-8 md:self-start">
          <ProductPicture
            image={product.image}
            alt={product.name}
            sizes="(min-width: 1280px) 690px, (min-width: 768px) 55vw, 100vw"
            className="aspect-square md:aspect-auto md:h-[min(85svh,52rem)]"
            isFirst
          />
          {product.image_note && <p className="mt-3 text-sm text-soft">{product.image_note}</p>}
          {isPlantCategory(product.category_slug) && (
            <p className="mt-3 text-sm text-soft">{nurseryPotNote}</p>
          )}
        </div>

        <div className="lg:py-6">
          <Link
            href={`/category/${product.category_slug}`}
            className="text-sm text-soft underline-offset-4 hover:underline"
          >
            {product.category_name}
          </Link>
          <h1 className="headline mt-3 text-6xl sm:text-7xl lg:text-8xl">{product.name}</h1>
          {product.also_known_as && (
            <p className="mt-4 text-sm text-soft">Also called {product.also_known_as}</p>
          )}
          <p className="mt-5 max-w-md">{product.summary}</p>
          <div className="mt-6">
            <CareIcons
              light={product.light}
              watering={product.watering}
              petSafe={product.pet_safe}
              showWords
            />
          </div>

          <VariantPicker
            key={startWith.id}
            slug={product.slug}
            productName={product.name}
            variants={product.variants}
            startWith={startWith}
            suggestions={suggestions}
          />
        </div>
      </div>

      <section className="mt-24 grid gap-8 border-t border-ink/10 pt-12 sm:mt-32 md:grid-cols-2 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <h2 className="headline text-4xl sm:text-5xl">
          {product.light ? "Looking after it" : "Good to know"}
        </h2>
        <div className="max-w-md">
          <p>{product.description}</p>
          {product.light && product.watering && (
            <dl className="mt-8 space-y-4 text-sm">
              <div>
                <dt className="font-semibold">Light</dt>
                <dd className="text-soft">{lightLevels[product.light].advice}</dd>
              </div>
              <div>
                <dt className="font-semibold">Water</dt>
                <dd className="text-soft">{wateringLevels[product.watering].advice}</dd>
              </div>
              <div>
                <dt className="font-semibold">Pets</dt>
                <dd className="text-soft">
                  {product.pet_safe
                    ? "Safe to keep around cats and dogs."
                    : "Not safe for cats and dogs. Keep it where they cannot chew it."}
                </dd>
              </div>
            </dl>
          )}
        </div>
      </section>
    </div>
  );
}
