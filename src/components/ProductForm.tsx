import Image from "next/image";
import { saveProduct } from "@/actions/admin";
import type { AdminProduct } from "@/lib/admin";
import { lightLevels, wateringLevels } from "@/lib/care";
import { getCategories } from "@/lib/categories";
import ActionForm from "./ActionForm";
import Field from "./Field";
import PhotoField from "./PhotoField";

const boxStyle = "mt-1 block w-full border-2 border-ink bg-wall px-3 font-normal";

// Used to add a product (no product given) and to edit one.
export default async function ProductForm({ product }: { product?: AdminProduct }) {
  const categories = await getCategories();
  const petSafe = product?.pet_safe == null ? "" : product.pet_safe ? "yes" : "no";

  return (
    <ActionForm
      action={saveProduct.bind(null, product?.id ?? null)}
      button={product ? "Save details" : "Add product"}
      savedText="Saved"
      className="max-w-2xl space-y-5"
    >
      <Field label="Name" name="name" defaultValue={product?.name} maxLength={80} required />
      <Select
        label="Category"
        name="category"
        value={product?.category_slug ?? ""}
        options={categories.map((category) => [category.slug, category.name])}
        isRequired
      />
      <Field
        label="Other names"
        hint="Optional. Helps people find it in search."
        name="also_known_as"
        defaultValue={product?.also_known_as}
        maxLength={120}
      />
      <label className="block text-lg font-semibold">
        Short description
        <span className="block text-base font-normal">One or two sentences, up to 160 letters.</span>
        <textarea name="summary" defaultValue={product?.summary} rows={2} maxLength={160} required className={`${boxStyle} py-2`} />
      </label>
      <label className="block text-lg font-semibold">
        Full description
        <textarea name="description" defaultValue={product?.description} rows={5} maxLength={2000} required className={`${boxStyle} py-2`} />
      </label>
      {product && (
        <Image
          src={product.image}
          alt="Current photo"
          width={160}
          height={160}
          className="size-40 border-2 border-ink object-cover"
        />
      )}
      {/* A new key empties the box after a new photo is saved. */}
      <PhotoField key={product?.image} isRequired={!product} />
      <Field
        label="Line under the photo"
        hint="Optional. For example: Photo shows Cream."
        name="image_note"
        defaultValue={product?.image_note}
        maxLength={80}
      />
      <fieldset className="grid gap-5 border-2 border-ink p-4 sm:grid-cols-3">
        <legend className="px-2 text-lg font-bold">Plant tag, for plants only</legend>
        <Select
          label="Light"
          name="light"
          value={product?.light ?? ""}
          options={Object.entries(lightLevels).map(([value, { label }]) => [value, label])}
        />
        <Select
          label="Water"
          name="watering"
          value={product?.watering ?? ""}
          options={Object.entries(wateringLevels).map(([value, { label }]) => [value, label])}
        />
        <Select
          label="Pets"
          name="pet_safe"
          value={petSafe}
          options={[
            ["yes", "Pet safe"],
            ["no", "Not pet safe"],
          ]}
        />
      </fieldset>
    </ActionForm>
  );
}

type SelectProps = {
  label: string;
  name: string;
  value: string;
  options: string[][];
  isRequired?: boolean;
};

function Select({ label, name, value, options, isRequired = false }: SelectProps) {
  return (
    <label className="block text-lg font-semibold">
      {label}
      <select name={name} defaultValue={value} required={isRequired} className={`${boxStyle} h-12`}>
        <option value="">Choose</option>
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}
