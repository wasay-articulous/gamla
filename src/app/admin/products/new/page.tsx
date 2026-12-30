import ProductForm from "@/components/ProductForm";
import { requireAdmin } from "@/lib/auth";

export default async function NewProductPage() {
  await requireAdmin();

  return (
    <>
      <h1 className="font-sign text-5xl leading-none text-board">Add a product</h1>
      <p className="mt-2 mb-6 text-lg">
        It stays hidden from customers until you add a size and choose to show it.
      </p>
      <ProductForm />
    </>
  );
}
