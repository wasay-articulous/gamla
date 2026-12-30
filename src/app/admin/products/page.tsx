import Link from "next/link";
import ProductPicture from "@/components/ProductPicture";
import { getAllProducts } from "@/lib/admin";
import { requireAdmin } from "@/lib/auth";

export default async function AdminProductsPage() {
  await requireAdmin();
  const products = await getAllProducts();

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="headline text-4xl sm:text-5xl">Products and stock</h1>
        <Link href="/admin/products/new" className="button px-6 py-3 text-sm">
          Add a product
        </Link>
      </div>
      <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
        {products.map((product) => (
          <li key={product.id}>
            <Link
              href={`/admin/products/${product.id}`}
              className="flex items-center gap-4 py-3 transition-colors hover:text-leaf"
            >
              <ProductPicture
                image={product.image}
                alt=""
                sizes="64px"
                className="aspect-4/5 w-14 shrink-0"
              />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold underline underline-offset-4">{product.name}</span>
                <span className="text-sm text-soft">{product.category_name}</span>
              </span>
              <span className="text-right text-sm">
                {product.is_hidden && <span className="block font-semibold text-error">Hidden</span>}
                {product.total_stock} in stock
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
