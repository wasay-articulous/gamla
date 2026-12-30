import type { Filters } from "./products";

export type SearchParams = Promise<Record<string, string | string[] | undefined>>;

// Turns the part of the address after "?" into filters for getProducts().
// Example: /shop?q=palm&light=low&pet=yes
export async function readFilters(searchParams: SearchParams): Promise<Filters> {
  const params = await searchParams;

  // The same name can appear twice in an address. We only use the first one.
  const read = (name: string) => {
    const value = params[name];
    return (Array.isArray(value) ? value[0] : value)?.trim() || undefined;
  };

  return {
    search: read("q")?.slice(0, 60),
    light: read("light"),
    watering: read("water"),
    petSafe: read("pet") === "yes",
  };
}
