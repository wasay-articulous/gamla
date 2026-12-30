import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FilterForm from "@/components/FilterForm";
import NoResults from "@/components/NoResults";
import ProductGrid from "@/components/ProductGrid";
import { getCategory, isPlantCategory } from "@/lib/categories";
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
    alternates: { canonical: `/category/${category.slug}` },
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();

  const filters = await readFilters(searchParams);
  const products = await getProducts({ ...filters, category: slug });

  return (
    <div className="page">
      <h1 className="headline text-5xl sm:text-7xl lg:text-8xl">{category.name}</h1>
      <p className="mt-5 mb-10 max-w-md text-soft">{category.description}</p>
      {isPlantCategory(slug) && (
        <div className="mb-12">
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
  );
}
