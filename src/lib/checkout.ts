import type { CartLine } from "./cart-lines";

// We only deliver in Karachi, so the area is picked from a list.
export const KARACHI_AREAS = [
  "Bahadurabad",
  "Clifton",
  "DHA",
  "Federal B Area",
  "Garden",
  "Gulistan-e-Johar",
  "Gulshan-e-Iqbal",
  "Korangi",
  "Landhi",
  "Lyari",
  "Malir",
  "Nazimabad",
  "North Karachi",
  "North Nazimabad",
  "PECHS",
  "Saddar",
  "Scheme 33",
  "Other area in Karachi",
];

export type Details = { name: string; phone: string; area: string; address: string };

// Everything the browser sends when an order is placed.
export type CheckoutRequest = {
  details: Details;
  payment: "cod" | "paid_test";
  testResult?: "success" | "fail"; // The button pressed on the test payment page.
  lines: CartLine[];
  suggested: number[]; // Variant IDs that were added from a suggestion.
  checkoutKey: string;
  seenTotal: number; // Only compared with the real total. Never charged.
};

// Accepts 0300 1234567, 0300-1234567, +92 300 1234567 and 0092 300 1234567.
// Returns 03001234567, or null if it is not a Pakistani mobile number.
export function cleanPhone(input: string) {
  const digits = input.replace(/[\s-]/g, "");
  const match = digits.match(/^(?:\+92|0092|92|0)(3\d{9})$/);
  return match ? `0${match[1]}` : null;
}

// Runs in the browser for a quick answer and again on the server, which decides.
export function checkDetails(input: Partial<Details> | undefined):
  | { details: Details }
  | { error: string } {
  const name = String(input?.name ?? "").trim();
  const phone = cleanPhone(String(input?.phone ?? ""));
  const area = String(input?.area ?? "");
  const address = String(input?.address ?? "").trim();

  if (name.length < 2 || name.length > 80) {
    return { error: "Enter the name of the person receiving the order." };
  }
  if (!phone) return { error: "Enter a Pakistani mobile number, like 0300 1234567." };
  if (!KARACHI_AREAS.includes(area)) {
    return { error: "Choose your area. We only deliver in Karachi." };
  }
  if (address.length < 10 || address.length > 300) {
    return { error: "Enter your full address: flat or house number, building and street." };
  }
  return { details: { name, phone, area, address } };
}
