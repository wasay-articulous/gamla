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
      <h1 className="headline text-4xl sm:text-5xl">{product.name}</h1>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        {product.is_hidden ? (
          <strong className="text-error">Hidden from customers</strong>
        ) : (
          <Link href={`/product/${product.slug}`} className="text-link text-sm">
            See it in the shop
          </Link>
        )}
        <ActionForm
          action={setHidden.bind(null, product.id, !product.is_hidden)}
          button={product.is_hidden ? "Show in the shop" : "Hide from the shop"}
          buttonClassName="button-light text-sm"
        />
      </div>

      <h2 className="mt-12 text-2xl font-bold tracking-tight">Sizes, prices and stock</h2>
      <p className="mt-1 text-sm text-soft">To stop selling one size, set its stock to 0.</p>
      <div className="mt-5 space-y-3">
        {product.variants.map((variant) => (
          <VariantForm key={variant.id} productId={product.id} variant={variant} />
        ))}
        <h3 className="pt-4 font-bold">Add a size</h3>
        <VariantForm key={`new-${product.variants.length}`} productId={product.id} />
      </div>

      <h2 className="mt-14 mb-6 text-2xl font-bold tracking-tight">Details</h2>
      <ProductForm product={product} />
    </>
  );
}
