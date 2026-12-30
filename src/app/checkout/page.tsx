import type { Metadata } from "next";
import { redirect } from "next/navigation";
import CheckoutForm from "@/components/CheckoutForm";
import { getUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default async function CheckoutPage() {
  const user = await getUser();
  if (!user) redirect("/sign-in?next=/checkout");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 font-sign text-5xl leading-none text-board">Checkout</h1>
      <CheckoutForm userId={user.id} userName={user.name} />
    </div>
  );
}
