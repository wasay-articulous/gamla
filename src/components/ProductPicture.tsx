import Image from "next/image";
import { findPicture } from "@/lib/pictures";

type Props = {
  image: string;
  alt: string;
  sizes: string; // Tells the browser how wide it is, so it loads the right file.
  className: string; // The shape of the tile, for example "aspect-square".
  isFirst?: boolean; // The main picture of a page is loaded before the others.
};

// Every product stands on the same plain tile.
export default function ProductPicture({ image, alt, sizes, className, isFirst }: Props) {
  const { src, isCutout } = findPicture(image);

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-tile ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={isFirst}
        className={`transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
          isCutout ? "object-contain" : "object-cover"
        }`}
      />
    </div>
  );
}
