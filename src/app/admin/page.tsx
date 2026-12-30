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
      <h1 className="font-sign text-5xl leading-none text-board">Overview</h1>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <section className="border-2 border-ink p-5 text-lg">
          <h2 className="font-bold">Orders to pack</h2>
          <p className="font-sign text-6xl leading-none text-geru">{waiting}</p>
          <Link href="/admin/orders?status=placed" className="mt-2 inline-block font-semibold underline">
            See them
          </Link>
        </section>
        <section className="border-2 border-ink p-5 text-lg">
          <h2 className="font-bold">Orders with a suggested pot or soil</h2>
          <p className="font-sign text-6xl leading-none text-enamel">{share}%</p>
          <p className="mt-2">
            {with_suggestion} of {counted} orders. Cancelled orders are not counted.
          </p>
        </section>
      </div>

      <h2 className="mt-10 font-sign text-3xl leading-none">Low stock</h2>
      {lowStock.length === 0 ? (
        <p className="mt-4 text-lg">Nothing is running low.</p>
      ) : (
        <ul className="mt-4 divide-y-2 divide-ink border-y-2 border-ink text-lg">
          {lowStock.map((item) => (
            <li key={item.id} className="flex flex-wrap justify-between gap-x-6 py-2">
              <Link href={`/admin/products/${item.product_id}`} className="font-semibold underline">
                {item.name}, {[item.size, item.colour].filter(Boolean).join(", ")}
              </Link>
              <span className="font-bold text-geru">{stockMessage(item.stock)}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
