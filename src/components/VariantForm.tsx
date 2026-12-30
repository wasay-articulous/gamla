import { saveVariant } from "@/actions/admin";
import type { Variant } from "@/lib/products";
import ActionForm from "./ActionForm";
import Field from "./Field";

// One row for a size: its name, colour, price and stock.
// Without a variant it is the empty row that adds a new size.
export default function VariantForm({ productId, variant }: { productId: number; variant?: Variant }) {
  return (
    <ActionForm
      action={saveVariant.bind(null, productId, variant?.id ?? null, variant?.stock ?? 0)}
      button={variant ? "Save" : "Add size"}
      savedText="Saved"
      className="grid grid-cols-2 items-end gap-3 border-2 border-ink p-4 sm:grid-cols-[1fr_1fr_7rem_6rem_auto]"
      buttonClassName="h-12 bg-board px-5 font-bold text-wall hover:bg-ink disabled:bg-ink/60"
    >
      {/* The key changes when the numbers do, so the boxes always show the latest
          stock and not what was typed before. */}
      <div key={`${variant?.stock}-${variant?.price}`} className="contents">
        <Field label="Size" name="size" defaultValue={variant?.size} maxLength={40} required />
        <Field label="Colour" name="colour" defaultValue={variant?.colour} maxLength={40} />
        <Field label="Price (Rs)" name="price" type="number" min={1} defaultValue={variant?.price} required />
        <Field label="Stock" name="stock" type="number" min={0} defaultValue={variant?.stock} required />
      </div>
    </ActionForm>
  );
}
