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
    <label className="block flex-1 font-semibold">
      {props.label}
      <select
        name={props.name}
        defaultValue={props.value ?? ""}
        className="mt-1 block h-12 w-full border-2 border-ink bg-wall px-3 font-normal"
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
      className="grid grid-cols-2 items-end gap-4 border-2 border-ink p-4 lg:flex"
    >
      {filters.search && <input type="hidden" name="q" value={filters.search} />}
      {showLight && (
        <Select label="Light" name="light" value={filters.light} options={lightLevels} />
      )}
      <Select label="Watering" name="water" value={filters.watering} options={wateringLevels} />
      <label className="flex h-12 items-center gap-2 font-semibold">
        <input
          type="checkbox"
          name="pet"
          value="yes"
          defaultChecked={filters.petSafe}
          className="size-6 accent-board"
        />
        Pet safe only
      </label>
      <button className="h-12 bg-board px-5 font-bold text-wall hover:bg-ink">Show plants</button>
      <Link href={path} className="font-semibold underline lg:flex lg:h-12 lg:items-center">
        Clear filters
      </Link>
    </Form>
  );
}
