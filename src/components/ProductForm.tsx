import { saveProduct } from "@/actions/admin";
import type { AdminProduct } from "@/lib/admin";
import { lightLevels, wateringLevels } from "@/lib/care";
import { getCategories } from "@/lib/categories";
import ActionForm from "./ActionForm";
import Field, { SelectField, TextAreaField } from "./Field";
import PhotoField from "./PhotoField";
import ProductPicture from "./ProductPicture";

// Used to add a product (no product given) and to edit one.
export default async function ProductForm({ product }: { product?: AdminProduct }) {
  const categories = await getCategories();
  const petSafe = product?.pet_safe == null ? "" : product.pet_safe ? "yes" : "no";

  return (
    <ActionForm
      action={saveProduct.bind(null, product?.id ?? null)}
      button={product ? "Save details" : "Add product"}
      savedText="Saved"
      className="max-w-2xl space-y-6"
    >
      <Field label="Name" name="name" defaultValue={product?.name} maxLength={80} required />
      <SelectField
        label="Category"
        name="category"
        placeholder="Choose"
        defaultValue={product?.category_slug}
        options={categories.map((category) => [category.slug, category.name])}
        required
      />
      <Field
        label="Other names"
        hint="Helps people find it in search."
        name="also_known_as"
        defaultValue={product?.also_known_as}
        maxLength={120}
      />
      <TextAreaField
        label="Short description"
        hint="One or two sentences, up to 160 letters."
        name="summary"
        defaultValue={product?.summary}
        rows={2}
        maxLength={160}
        required
      />
      <TextAreaField
        label="Full description"
        name="description"
        defaultValue={product?.description}
        rows={5}
        maxLength={2000}
        required
      />
      {product && (
        <ProductPicture
          image={product.image}
          alt="Current photo"
          sizes="160px"
          className="aspect-4/5 w-40"
        />
      )}
      {/* A new key empties the box after a new photo is saved. */}
      <PhotoField key={product?.image} isRequired={!product} />
      <Field
        label="Line under the photo"
        hint="For example: Photo shows Cream. The page opens with that colour."
        name="image_note"
        defaultValue={product?.image_note}
        maxLength={80}
      />
      <fieldset className="grid gap-5 sm:grid-cols-3">
        <legend className="mb-3 text-lg font-bold tracking-tight">Care icons</legend>
        <SelectField
          label="Light"
          note="(plants only)"
          name="light"
          placeholder="Choose"
          defaultValue={product?.light ?? ""}
          options={Object.entries(lightLevels).map(([value, { label }]) => [value, label])}
        />
        <SelectField
          label="Water"
          note="(plants only)"
          name="watering"
          placeholder="Choose"
          defaultValue={product?.watering ?? ""}
          options={Object.entries(wateringLevels).map(([value, { label }]) => [value, label])}
        />
        <SelectField
          label="Pets"
          note="(plants only)"
          name="pet_safe"
          placeholder="Choose"
          defaultValue={petSafe}
          options={[
            ["yes", "Pet safe"],
            ["no", "Not pet safe"],
          ]}
        />
      </fieldset>
    </ActionForm>
  );
}
