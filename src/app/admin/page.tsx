import Link from "next/link";
import { getDashboard } from "@/lib/admin";
import { requireAdmin } from "@/lib/auth";
import { stockMessage } from "@/lib/money";

export default async function AdminPage() {
  await requireAdmin();
  const { waiting, counted, with_suggestion, lowStock } = await getDashboard();
  const share = counted === 0 ? 0 : Math.round((with_suggestion / counted) * 100);

  return (
    <>
      <h1 className="headline text-4xl sm:text-5xl">Overview</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl bg-tile p-6">
          <h2 className="text-sm font-semibold">Orders to pack</h2>
          <p className="headline mt-3 text-6xl">{waiting}</p>
          <Link href="/admin/orders?status=placed" className="mt-3 inline-block text-sm underline underline-offset-4 hover:text-leaf">
            See them
          </Link>
        </section>
        <section className="rounded-2xl bg-tile p-6">
          <h2 className="text-sm font-semibold">Orders with a suggested pot or soil</h2>
          <p className="headline mt-3 text-6xl">{share}%</p>
          <p className="mt-3 text-sm text-soft">
            {with_suggestion} of {counted} orders. Cancelled orders are not counted.
          </p>
        </section>
      </div>

      <h2 className="mt-12 text-2xl font-bold tracking-tight">Low stock</h2>
      {lowStock.length === 0 ? (
        <p className="mt-4">Nothing is running low.</p>
      ) : (
        <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
          {lowStock.map((item) => (
            <li key={item.id} className="flex flex-wrap justify-between gap-x-6 py-3">
              <Link href={`/admin/products/${item.product_id}`} className="underline underline-offset-4 hover:text-leaf">
                {item.name}, {[item.size, item.colour].filter(Boolean).join(", ")}
              </Link>
              <span className="font-semibold text-error">{stockMessage(item.stock)}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
