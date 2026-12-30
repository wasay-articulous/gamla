// The words shown for each light and watering value stored in the database.
// "label" goes on the plant tag and in the filters, "advice" on the product page.

export const lightLevels: Record<string, { label: string; advice: string }> = {
  low: { label: "Low light", advice: "Fine in a room with no direct sun." },
  shade: { label: "Bright shade", advice: "Near a window, but out of direct sun." },
  sun: { label: "Direct sun", advice: "A sunny balcony or your brightest window." },
};

export const wateringLevels: Record<string, { label: string; advice: string }> = {
  rarely: { label: "Water rarely", advice: "Every 2 to 3 weeks, once the soil is fully dry." },
  weekly: { label: "Water weekly", advice: "About once a week, when the top of the soil is dry." },
  often: { label: "Water often", advice: "Twice a week in summer, once a week in winter." },
};

// Shown under the photo of every plant, and on the delivery page.
export const nurseryPotNote =
  "Comes in a plain plastic nursery pot. The pot in the photo is not included.";
