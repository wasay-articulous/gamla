import Image from "next/image";
import Link from "next/link";
import { getAllProducts } from "@/lib/admin";
import { requireAdmin } from "@/lib/auth";

export default async function AdminProductsPage() {
  await requireAdmin();
  const products = await getAllProducts();

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-sign text-5xl leading-none text-board">Products and stock</h1>
        <Link href="/admin/products/new" className="bg-board px-5 py-3 text-lg font-bold text-wall hover:bg-ink">
          Add a product
        </Link>
      </div>
      <ul className="mt-6 divide-y-2 divide-ink border-y-2 border-ink text-lg">
        {products.map((product) => (
          <li key={product.id}>
            <Link
              href={`/admin/products/${product.id}`}
              className="flex items-center gap-4 py-3 hover:bg-paint"
            >
              <Image
                src={product.image}
                alt=""
                width={64}
                height={64}
                className="size-16 shrink-0 object-cover"
              />
              <span className="min-w-0 flex-1">
                <span className="block font-bold underline">{product.name}</span>
                {product.category_name}
              </span>
              <span className="text-right">
                {product.is_hidden && <span className="block font-bold text-geru">Hidden</span>}
                {product.total_stock} in stock
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
