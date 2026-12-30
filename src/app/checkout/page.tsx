import type { Metadata } from "next";
import { redirect } from "next/navigation";
import CheckoutForm from "@/components/CheckoutForm";
import { getUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default async function CheckoutPage() {
  const user = await getUser();
  if (!user) redirect("/sign-in?next=/checkout");

  return (
    <div className="page">
      <h1 className="headline mb-10 text-5xl sm:mb-14 sm:text-7xl">Checkout</h1>
      <CheckoutForm userId={user.id} userName={user.name} />
    </div>
  );
}
