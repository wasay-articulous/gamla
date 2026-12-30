import Link from "next/link";
import CategoryBoard from "@/components/CategoryBoard";
import KerbStripe from "@/components/KerbStripe";
import PotRow from "@/components/PotRow";
import ProductGrid from "@/components/ProductGrid";
import { getCategories } from "@/lib/categories";
import { getProducts } from "@/lib/products";

// Read the database on every visit instead of once when the site is built.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, petSafePlants] = await Promise.all([
    getCategories(),
    getProducts({ petSafe: true }),
  ]);

  return (
    <>
      <section className="bg-paint">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-2 lg:gap-12">
          <div className="lg:pb-14">
            <p lang="ur" dir="rtl" className="font-sign text-2xl text-geru sm:text-left sm:text-3xl">
              کراچی کے فلیٹوں کے لیے پودے
            </p>
            <h1 className="painted-letters mt-2 font-sign text-5xl leading-[0.95] text-balance text-board [--letter-shade:#ffffff] sm:text-7xl">
              Plants that like living in a flat
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">
              Dark lounge, sunny balcony or a cat that chews everything. Gamla
              sells plants matched to your room, with the pot and soil to go
              with them.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-block bg-board px-6 py-3 text-lg font-bold text-wall hover:bg-ink"
            >
              Shop everything
            </Link>
          </div>
          <PotRow />
        </div>
      </section>
      <KerbStripe />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="font-sign text-4xl text-board sm:text-5xl">What we sell</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {categories.map((category) => (
            <CategoryBoard key={category.slug} category={category} />
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16">
        <h2 className="font-sign text-4xl text-board sm:text-5xl">Safe for cats and dogs</h2>
        <p className="mt-1 mb-6 text-lg">
          Plants that can live with a pet that chews. The tag on every plant tells you.
        </p>
        <ProductGrid products={petSafePlants} />
      </section>

      <section className="bg-enamel text-wall">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <h2 className="font-sign text-3xl text-paint sm:text-4xl">Delivery in Karachi only</h2>
          <p className="mt-1 text-lg">
            {/* &nbsp; keeps "Rs" and the number on the same line. */}
            Rs&nbsp;250 per order. Free when your order is Rs&nbsp;1,500 or more.
            Pay cash when it arrives.
          </p>
        </div>
      </section>
    </>
  );
}
