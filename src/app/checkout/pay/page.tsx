import type { Metadata } from "next";
import { redirect } from "next/navigation";
import TestPayment from "@/components/TestPayment";
import { getUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Test payment", robots: { index: false } };

export default async function TestPaymentPage() {
  const user = await getUser();
  if (!user) redirect("/sign-in?next=/checkout");

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="font-sign text-5xl leading-none text-board">Test payment</h1>
      <p className="my-6 bg-paint p-4 text-xl font-bold">
        Demo store. Do not enter real card details.
      </p>
      <TestPayment userId={user.id} />
    </div>
  );
}
