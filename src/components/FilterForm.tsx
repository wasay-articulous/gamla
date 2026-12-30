import Form from "next/form";
import Link from "next/link";
import { lightLevels, wateringLevels } from "@/lib/care";
import type { Filters } from "@/lib/products";

type Option = { label: string };

type Props = {
  path: string;
  filters: Filters;
  showLight?: boolean;
};

function Select(props: { label: string; name: string; value?: string; options: Record<string, Option> }) {
  return (
    <label className="block text-sm font-semibold sm:w-48">
      {props.label}
      <select
        name={props.name}
        defaultValue={props.value ?? ""}
        className="box mt-1.5 h-12 font-normal"
      >
        <option value="">Any</option>
        {Object.entries(props.options).map(([value, option]) => (
          <option key={value} value={value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

// A normal form: the choices go into the address, so a filtered page can be
// shared, bookmarked, or reached with the back button.
export default function FilterForm({ path, filters, showLight = true }: Props) {
  return (
    <Form
      action={path}
      // A new key redraws the form when the filters change, so "Clear" empties it.
      key={JSON.stringify(filters)}
      className="grid grid-cols-2 items-end gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:gap-x-5"
    >
      {filters.search && <input type="hidden" name="q" value={filters.search} />}
      {showLight && (
        <Select label="Light" name="light" value={filters.light} options={lightLevels} />
      )}
      <Select label="Watering" name="water" value={filters.watering} options={wateringLevels} />
      <label className="flex h-12 items-center gap-2.5 text-sm font-semibold">
        <input
          type="checkbox"
          name="pet"
          value="yes"
          defaultChecked={filters.petSafe}
          className="size-5 accent-forest"
        />
        Pet safe only
      </label>
      <button className="button h-12 px-6 py-0 text-sm">Show plants</button>
      <Link href={path} className="flex h-12 items-center text-sm underline underline-offset-4 hover:text-leaf">
        Clear filters
      </Link>
    </Form>
  );
}
