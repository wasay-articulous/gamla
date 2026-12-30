import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import SignUpForm from "@/components/SignUpForm";
import { getUser } from "@/lib/auth";
import type { SearchParams } from "@/lib/filters";

export const metadata: Metadata = { title: "Create an account", robots: { index: false } };

export default async function SignUpPage({ searchParams }: { searchParams: SearchParams }) {
  if (await getUser()) redirect("/account");
  const goesToCheckout = (await searchParams).next === "/checkout";

  return (
    <div className="page max-w-lg">
      <h1 className="headline text-6xl sm:text-7xl">Create an account</h1>
      <p className="mt-5 text-soft">
        You need one to order and to follow your delivery. This is a demo store, so please use an
        invented name.
      </p>
      <div className="mt-10">
        <SignUpForm goesToCheckout={goesToCheckout} />
      </div>
      <p className="mt-8 text-sm">
        Already have an account?{" "}
        <Link href={goesToCheckout ? "/sign-in?next=/checkout" : "/sign-in"} className="text-link">
          Sign in
        </Link>
      </p>
    </div>
  );
}
