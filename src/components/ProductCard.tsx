import Link from "next/link";
import { formatPrice } from "@/lib/money";
import type { ProductSummary } from "@/lib/products";
import CareIcons from "./CareIcons";
import ProductPicture from "./ProductPicture";

export default function ProductCard({ product }: { product: ProductSummary }) {
  return (
    <li>
      <Link href={`/product/${product.slug}`} className="group block">
        <ProductPicture
          image={product.image}
          alt=""
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
          className="aspect-4/5"
        />
        <div className="mt-4 flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
          <div>
            <h3 className="leading-tight font-semibold">{product.name}</h3>
            <p className="mt-1 text-sm text-soft">
              {product.total_stock > 0 ? `From ${formatPrice(product.price_from)}` : "Out of stock"}
            </p>
          </div>
          <CareIcons light={product.light} watering={product.watering} petSafe={product.pet_safe} />
        </div>
      </Link>
    </li>
  );
}
