// Products whose background has been removed. The clean pictures are in
// public/cutouts, under the same name as the photo in the database.
const cutouts = new Set<string>([
  "aglaonema",
  "aloe-vera",
  "areca-palm",
  "cast-iron-plant",
  "ceramic-pot",
  "parlour-palm",
  "rubber-plant",
  "self-watering-white-pot",
  "snake-plant",
  "spider-plant",
  "succulent-mix",
  "terracotta-clay-pot",
  "zz-plant",
]);

// Photos without a clean version, such as new uploads from the admin area, are
// shown as they are.
export function findPicture(image: string) {
  const name = image.replace("/products/", "").replace(".jpg", "");
  return cutouts.has(name)
    ? { src: `/cutouts/${name}.webp`, isCutout: true }
    : { src: image, isCutout: false };
}
