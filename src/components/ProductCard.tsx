import Image from "next/image";
import Link from "next/link";
import type { ProductSummary } from "@/lib/products";
import { formatPrice } from "@/lib/money";
import PlantTag from "./PlantTag";

export default function ProductCard({ product }: { product: ProductSummary }) {
  return (
    <li className="flex flex-col">
      <Link href={`/product/${product.slug}`} className="group flex flex-1 flex-col">
        <Image
          src={product.image}
          alt={product.name}
          width={500}
          height={500}
          sizes="(min-width: 1024px) 270px, (min-width: 640px) 33vw, 50vw"
          className="aspect-square w-full object-cover"
        />
        <PlantTag light={product.light} watering={product.watering} petSafe={product.pet_safe} />
        <h3 className="mt-3 font-sign text-2xl leading-none group-hover:underline">{product.name}</h3>
        <p className="mt-1 text-lg">
          {product.total_stock > 0 ? (
            <>From <strong>{formatPrice(product.price_from)}</strong></>
          ) : (
            <strong className="text-geru">Out of stock</strong>
          )}
        </p>
      </Link>
    </li>
  );
}
