import type { Metadata } from "next";
import { redirect } from "next/navigation";
import TestPayment from "@/components/TestPayment";
import { getUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Test payment", robots: { index: false } };

export default async function TestPaymentPage() {
  const user = await getUser();
  if (!user) redirect("/sign-in?next=/checkout");

  return (
    <div className="page max-w-2xl">
      <h1 className="headline text-5xl sm:text-7xl">Test payment</h1>
      <p className="mt-8 mb-10 rounded-2xl bg-forest p-6 text-lg font-semibold text-wall">
        Demo store. Do not enter real card details.
      </p>
      <TestPayment userId={user.id} />
    </div>
  );
}
