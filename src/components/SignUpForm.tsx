"use client";

import { signUp } from "@/actions/auth";
import { checkSignUp } from "@/lib/checks";
import ActionForm from "./ActionForm";
import Field from "./Field";

export default function SignUpForm({ goesToCheckout }: { goesToCheckout: boolean }) {
  return (
    <ActionForm action={signUp} check={checkSignUp} button="Create account" className="space-y-3" buttonClassName="button w-full">
      {goesToCheckout && <input type="hidden" name="next" value="/checkout" />}
      <Field label="Name" name="name" autoComplete="name" maxLength={80} required />
      <Field label="Email" name="email" type="email" autoComplete="email" maxLength={200} required />
      <Field
        label="Password"
        hint="At least 8 characters."
        name="password"
        type="password"
        autoComplete="new-password"
        maxLength={72}
        required
      />
    </ActionForm>
  );
}
