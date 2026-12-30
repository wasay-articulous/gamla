import ProductForm from "@/components/ProductForm";
import { requireAdmin } from "@/lib/auth";

export default async function NewProductPage() {
  await requireAdmin();

  return (
    <>
      <h1 className="headline text-4xl sm:text-5xl">Add a product</h1>
      <p className="mt-3 mb-8 max-w-md text-soft">
        It stays hidden from customers until you add a size and choose to show it.
      </p>
      <ProductForm />
    </>
  );
}
