import type { CartLine } from "./cart-lines";
import { onlyErrors, readBox, type Errors, type Typed } from "./checks";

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

// What is saved with the order.
export type Details = { name: string; phone: string; area: string; address: string };

// Everything the browser sends when an order is placed.
export type CheckoutRequest = {
  delivery: Typed; // The boxes of the delivery form, as they were typed.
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

export function checkDelivery(typed: Typed | undefined): Errors {
  const name = readBox(typed, "name");
  const phone = readBox(typed, "phone");
  const flat = readBox(typed, "flat");
  const street = readBox(typed, "street");

  return onlyErrors({
    name: name.length < 2 || name.length > 80 ? "Enter the name of the person receiving it." : undefined,
    phone: cleanPhone(phone) ? undefined : "Enter a mobile number like 0300 1234567.",
    area: KARACHI_AREAS.includes(readBox(typed, "area")) ? undefined : "Choose your area.",
    flat: !flat || flat.length > 40 ? "Enter your flat or house number." : undefined,
    building: tooLong(typed, "building"),
    street: street.length < 3 || street.length > 100 ? "Enter your street or block." : undefined,
    landmark: tooLong(typed, "landmark"),
  });
}

// The two boxes that may be left empty.
function tooLong(typed: Typed | undefined, name: string) {
  return readBox(typed, name).length > 80 ? "Use 80 letters or fewer." : undefined;
}

// Turns boxes that passed the check into what is saved with the order.
// The parts of the address are joined into one line.
export function readDelivery(typed: Typed): Details {
  const landmark = readBox(typed, "landmark");
  const address = [
    readBox(typed, "flat"),
    readBox(typed, "building"),
    readBox(typed, "street"),
    landmark && `Landmark: ${landmark}`,
  ];
  return {
    name: readBox(typed, "name"),
    phone: cleanPhone(readBox(typed, "phone"))!,
    area: readBox(typed, "area"),
    address: address.filter(Boolean).join(", "),
  };
}
