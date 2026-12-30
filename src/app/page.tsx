import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CategoryTile from "@/components/CategoryTile";
import ProductGrid from "@/components/ProductGrid";
import { getCategories } from "@/lib/categories";
import { getProducts } from "@/lib/products";

// Read the database on every visit instead of once when the site is built.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [categories, petSafePlants] = await Promise.all([
    getCategories(),
    getProducts({ petSafe: true }),
  ]);

  return (
    <>
      <section className="hero relative isolate -mt-18 overflow-hidden bg-forest text-wall">
        <div className="fade-in absolute inset-0 -z-10 bg-[url(/hero/leaf-shadows.webp)] bg-cover bg-center" />
        <div className="relative mx-auto flex min-h-svh max-w-7xl flex-col justify-between gap-8 px-5 pt-[max(6.5rem,14svh)] pb-8 sm:px-8 sm:pb-[6svh]">
          <h1 className="headline -ml-1 text-[clamp(4rem,20.5vw,8rem)] md:text-(length:--headline)">
            Plants that like your flat
          </h1>
          <Image
            src="/hero/plant.webp"
            alt="Snake plant in a white pot"
            width={639}
            height={1590}
            preload
            sizes="(min-width: 768px) 28rem, 60vw"
            className="hero-plant absolute right-0 bottom-0 h-[66svh] w-auto max-w-none"
          />
          <div className="max-w-36 md:max-w-xs">
            <p>Matched to your light, your routine and your pets.</p>
            <Link
              href="/shop"
              className="mt-6 inline-block rounded-full bg-wall px-6 py-3.5 font-semibold whitespace-nowrap text-forest transition-colors hover:bg-tile md:px-8"
            >
              Shop plants
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-40">
        <h2 className="headline text-5xl sm:text-7xl">What we sell</h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-16 sm:gap-x-6 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryTile key={category.slug} category={category} />
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-40">
        <h2 className="headline max-w-2xl text-5xl sm:text-7xl">Safe for cats and dogs</h2>
        <p className="mt-5 max-w-sm text-soft">
          Plants that can live with a pet that chews. A paw with a line through it means the plant is not
          safe for pets.
        </p>
        <div className="mt-10 sm:mt-16">
          <ProductGrid products={petSafePlants} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-40">
        <h2 className="headline max-w-3xl text-5xl sm:text-7xl">Delivered in Karachi</h2>
        <p className="mt-5 max-w-sm text-soft">
          {/* &nbsp; keeps "Rs" and the number on the same line. */}
          Rs&nbsp;250 per order. Free when your order is Rs&nbsp;1,500 or more. Pay cash when it
          arrives.
        </p>
      </section>
    </>
  );
}
