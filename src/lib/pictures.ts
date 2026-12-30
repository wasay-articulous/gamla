// The database keeps a picture name like /products/zz-plant.jpg for the products
// we started with. Their pictures, with the background removed, are in
// public/cutouts under the same name. Photos added later in the admin area are
// stored in the database and shown as they are.
export function findPicture(image: string) {
  if (!image.startsWith("/products/")) return { src: image, isCutout: false };

  const name = image.replace("/products/", "").replace(".jpg", "");
  return { src: `/cutouts/${name}.webp`, isCutout: true };
}
