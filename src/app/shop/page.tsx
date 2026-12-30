import type { Metadata } from "next";
import FilterForm from "@/components/FilterForm";
import NoResults from "@/components/NoResults";
import ProductGrid from "@/components/ProductGrid";
import { readFilters, type SearchParams } from "@/lib/filters";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop all plants, pots and soil",
  description:
    "Search every houseplant, pot and soil mix at Gamla. Filter by light, watering and pet safety. Delivery in Karachi.",
};

export default async function ShopPage({ searchParams }: { searchParams: SearchParams }) {
  const filters = await readFilters(searchParams);
  const products = await getProducts(filters);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="font-sign text-4xl leading-none break-words text-board sm:text-5xl">
        {filters.search ? `Results for "${filters.search}"` : "Everything we sell"}
      </h1>
      <p className="mt-2 mb-6 text-lg">
        {products.length} {products.length === 1 ? "product" : "products"}. Filters apply to plants only.
      </p>
      <FilterForm path="/shop" filters={filters} />
      <div className="mt-8">
        {products.length > 0 ? <ProductGrid products={products} /> : <NoResults />}
      </div>
    </div>
  );
}
