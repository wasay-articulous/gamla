"use client";

import { sendMessage } from "@/actions/contact";
import { checkContact } from "@/lib/checks";
import ActionForm from "./ActionForm";
import Field, { TextAreaField } from "./Field";

export default function ContactForm({ email }: { email?: string }) {
  return (
    <ActionForm action={sendMessage} check={checkContact} button="Send message" className="space-y-3">
      <Field
        label="Email"
        hint="We only use it to answer you."
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={email}
        maxLength={200}
        required
      />
      <Field label="Order number" name="order_number" inputMode="numeric" autoComplete="off" maxLength={9} />
      <TextAreaField
        label="Message"
        hint="Please leave out passwords and card details."
        name="message"
        rows={6}
        maxLength={1000}
        required
      />
    </ActionForm>
  );
}
