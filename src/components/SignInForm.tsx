"use client";

import { signIn } from "@/actions/auth";
import { checkSignIn } from "@/lib/checks";
import ActionForm from "./ActionForm";
import Field from "./Field";

export default function SignInForm({ goesToCheckout }: { goesToCheckout: boolean }) {
  return (
    <ActionForm action={signIn} check={checkSignIn} button="Sign in" className="space-y-3" buttonClassName="button w-full">
      {goesToCheckout && <input type="hidden" name="next" value="/checkout" />}
      <Field label="Email" name="email" type="email" autoComplete="email" required />
      <Field label="Password" name="password" type="password" autoComplete="current-password" required />
    </ActionForm>
  );
}
