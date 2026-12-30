import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FilterForm from "@/components/FilterForm";
import NoResults from "@/components/NoResults";
import ProductGrid from "@/components/ProductGrid";
import { categoryColours, getCategory, isPlantCategory } from "@/lib/categories";
import { readFilters, type SearchParams } from "@/lib/filters";
import { getProducts } from "@/lib/products";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: SearchParams;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await getCategory((await params).slug);
  if (!category) return { title: "Page not found" };
  return {
    title: category.name,
    description: `${category.description} Buy online from Gamla, delivered in Karachi.`,
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();

  const filters = await readFilters(searchParams);
  const products = await getProducts({ ...filters, category: slug });

  return (
    <>
      <header className={categoryColours(slug)}>
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
          <h1 className="font-sign text-5xl leading-none sm:text-6xl">{category.name}</h1>
          <p className="mt-2 text-lg">{category.description}</p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {isPlantCategory(slug) && (
          <div className="mb-8">
            <FilterForm
              path={`/category/${slug}`}
              filters={filters}
              // Every plant on the low light page has the same light level.
              showLight={slug !== "low-light-plants"}
            />
          </div>
        )}
        {products.length > 0 ? <ProductGrid products={products} /> : <NoResults />}
      </div>
    </>
  );
}
