import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { signIn } from "@/actions/auth";
import ActionForm from "@/components/ActionForm";
import Field from "@/components/Field";
import { getUser } from "@/lib/auth";
import type { SearchParams } from "@/lib/filters";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default async function SignInPage({ searchParams }: { searchParams: SearchParams }) {
  if (await getUser()) redirect("/account");
  const goesToCheckout = (await searchParams).next === "/checkout";

  return (
    <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
      <h1 className="font-sign text-5xl leading-none text-board">Sign in</h1>
      {goesToCheckout && <p className="mt-2 text-lg">Sign in to check out. Your cart is saved.</p>}
      <div className="mt-6">
        <ActionForm action={signIn} button="Sign in">
          {goesToCheckout && <input type="hidden" name="next" value="/checkout" />}
          <Field label="Email" name="email" type="email" autoComplete="email" required />
          <Field
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </ActionForm>
      </div>
      <p className="mt-6 text-lg">
        New here?{" "}
        <Link
          href={goesToCheckout ? "/sign-up?next=/checkout" : "/sign-up"}
          className="font-semibold underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
