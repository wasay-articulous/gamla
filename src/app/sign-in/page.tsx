import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import SignInForm from "@/components/SignInForm";
import { getUser } from "@/lib/auth";
import type { SearchParams } from "@/lib/filters";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default async function SignInPage({ searchParams }: { searchParams: SearchParams }) {
  if (await getUser()) redirect("/account");
  const goesToCheckout = (await searchParams).next === "/checkout";

  return (
    <div className="page max-w-lg">
      <h1 className="headline text-6xl sm:text-7xl">Sign in</h1>
      {goesToCheckout && (
        <p className="mt-5 text-soft">Sign in to check out. Your cart is saved.</p>
      )}
      <div className="mt-10">
        <SignInForm goesToCheckout={goesToCheckout} />
      </div>
      <p className="mt-8 text-sm">
        New here?{" "}
        <Link href={goesToCheckout ? "/sign-up?next=/checkout" : "/sign-up"} className="text-link">
          Create an account
        </Link>
      </p>
    </div>
  );
}
