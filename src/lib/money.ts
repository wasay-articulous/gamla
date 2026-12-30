// Prices are whole rupees. \u00A0 is a space that never breaks onto a new line.
export function formatPrice(rupees: number) {
  return `Rs\u00A0${rupees.toLocaleString("en-US")}`;
}

export const DELIVERY_FEE = 250;
export const FREE_DELIVERY_FROM = 1500;
