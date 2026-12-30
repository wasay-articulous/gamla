import Link from "next/link";
import { notFound } from "next/navigation";
import { setHidden } from "@/actions/admin";
import ActionForm from "@/components/ActionForm";
import ProductForm from "@/components/ProductForm";
import VariantForm from "@/components/VariantForm";
import { getProductForAdmin } from "@/lib/admin";
import { requireAdmin } from "@/lib/auth";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  if (!/^\d{1,9}$/.test(id)) notFound();
  const product = await getProductForAdmin(Number(id));
  if (!product) notFound();

  return (
    <>
      <h1 className="font-sign text-5xl leading-none text-board">{product.name}</h1>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-lg">
        {product.is_hidden ? (
          <strong className="text-geru">Hidden from customers</strong>
        ) : (
          <Link href={`/product/${product.slug}`} className="font-semibold underline">
            See it in the shop
          </Link>
        )}
        <ActionForm
          action={setHidden.bind(null, product.id, !product.is_hidden)}
          button={product.is_hidden ? "Show in the shop" : "Hide from the shop"}
          buttonClassName="border-2 border-ink px-4 py-1 font-bold hover:bg-ink hover:text-wall"
        />
      </div>

      <h2 className="mt-10 font-sign text-3xl leading-none">Sizes, prices and stock</h2>
      <p className="mt-2 text-lg">To stop selling one size, set its stock to 0.</p>
      <div className="mt-4 space-y-3">
        {product.variants.map((variant) => (
          <VariantForm key={variant.id} productId={product.id} variant={variant} />
        ))}
        <h3 className="pt-4 text-xl font-bold">Add a size</h3>
        <VariantForm key={`new-${product.variants.length}`} productId={product.id} />
      </div>

      <h2 className="mt-12 mb-4 font-sign text-3xl leading-none">Details</h2>
      <ProductForm product={product} />
    </>
  );
}
