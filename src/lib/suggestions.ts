import type { PricedItem } from "./cart-prices";
import { pool } from "./db";

export type Suggestion = {
  kind: "pot" | "soil";
  variant_id: number;
  slug: string;
  name: string;
  image: string;
  size: string;
  colour: string;
  price: number;
  stock: number;
  reason: string;
};

// Rule 1: how often a plant is watered decides its pot and its soil.
const rules: Record<string, { pot: string; potReason: string; soil: string; soilReason: string }> = {
  rarely: {
    pot: "terracotta-pot",
    potReason: "Bare clay dries fast, so the roots do not rot.",
    soil: "succulent-mix",
    soilReason: "Gritty and fast draining, for plants that like to dry out.",
  },
  weekly: {
    pot: "ceramic-pot",
    potReason: "Glazed sides keep the soil damp between weekly waterings.",
    soil: "indoor-potting-mix",
    soilReason: "Holds some moisture and still drains well.",
  },
  often: {
    pot: "self-watering-pot",
    potReason: "The tank tops up a thirsty plant between waterings.",
    soil: "indoor-potting-mix",
    soilReason: "Holds some moisture and still drains well.",
  },
};

// Rule 2: the pot is the same size as the plant, and the bag fills that pot.
const bagForSize: Record<string, string> = {
  Small: "2 kg",
  Medium: "5 kg",
  Large: "10 kg",
};

// Returns the pot and soil to suggest for each plant size, for example
// { Small: [pot, soil], Medium: [pot, soil], Large: [pot, soil] }.
export async function getSuggestions(watering: string): Promise<Record<string, Suggestion[]>> {
  const rule = rules[watering];
  if (!rule) return {};

  // Rule 3: only suggest things that are in stock right now.
  const result = await pool.query<Omit<Suggestion, "kind" | "reason">>(
    `SELECT v.id AS variant_id, p.slug, p.name, p.image, v.size, v.colour, v.price, v.stock
     FROM variants v
     JOIN products p ON p.id = v.product_id
     WHERE p.slug IN ($1, $2) AND p.is_hidden = FALSE AND v.stock > 0
     ORDER BY v.sort_order`,
    [rule.pot, rule.soil],
  );

  const suggestions: Record<string, Suggestion[]> = {};
  for (const [size, bag] of Object.entries(bagForSize)) {
    const pot = result.rows.find((row) => row.slug === rule.pot && row.size === size);
    const soil = result.rows.find((row) => row.slug === rule.soil && row.size === bag);

    suggestions[size] = [];
    if (pot) suggestions[size].push({ ...pot, kind: "pot", reason: rule.potReason });
    if (soil) suggestions[size].push({ ...soil, kind: "soil", reason: rule.soilReason });
  }
  return suggestions;
}

export type CartSuggestion = Suggestion & { plant: string };

// For the cart: a pot if there is a plant but no pot, and a soil if there is a plant but
// no soil. With several plants, the first one that has a match in stock decides.
export async function getCartSuggestions(items: PricedItem[]): Promise<CartSuggestion[]> {
  const soils = Object.values(rules).map((rule) => rule.soil);
  const missing = new Set(["pot", "soil"]);
  for (const item of items) {
    if (item.category_slug === "pots") missing.delete("pot");
    if (soils.includes(item.slug)) missing.delete("soil"); // Plant food is not a soil.
  }

  const found: CartSuggestion[] = [];
  for (const plant of items) {
    if (!plant.watering || missing.size === 0) continue;
    const matches = (await getSuggestions(plant.watering))[plant.size] ?? [];
    for (const match of matches) {
      // delete() returns true only if this kind was still missing.
      if (missing.delete(match.kind)) {
        found.push({ ...match, plant: `${plant.size} ${plant.name}`.toLowerCase() });
      }
    }
  }
  return found;
}
