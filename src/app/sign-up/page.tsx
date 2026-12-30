import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { signUp } from "@/actions/auth";
import ActionForm from "@/components/ActionForm";
import Field from "@/components/Field";
import { getUser } from "@/lib/auth";
import type { SearchParams } from "@/lib/filters";

export const metadata: Metadata = { title: "Create an account", robots: { index: false } };

export default async function SignUpPage({ searchParams }: { searchParams: SearchParams }) {
  if (await getUser()) redirect("/account");
  const goesToCheckout = (await searchParams).next === "/checkout";

  return (
    <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
      <h1 className="font-sign text-5xl leading-none text-board">Create an account</h1>
      <p className="mt-2 text-lg">
        You need one to order and to follow your delivery. This is a demo store, so please use an
        invented name.
      </p>
      <div className="mt-6">
        <ActionForm action={signUp} button="Create account">
          {goesToCheckout && <input type="hidden" name="next" value="/checkout" />}
          <Field label="Name" name="name" autoComplete="name" minLength={2} maxLength={80} required />
          <Field label="Email" name="email" type="email" autoComplete="email" maxLength={200} required />
          <Field
            label="Password"
            hint="At least 8 characters."
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            maxLength={72}
            required
          />
        </ActionForm>
      </div>
      <p className="mt-6 text-lg">
        Already have an account?{" "}
        <Link
          href={goesToCheckout ? "/sign-in?next=/checkout" : "/sign-in"}
          className="font-semibold underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
