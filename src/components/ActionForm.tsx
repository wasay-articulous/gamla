"use client";

import { useState, useTransition } from "react";
import type { Errors, Typed } from "@/lib/checks";
import { callAction, type FormResult } from "@/lib/forms";
import { FormErrors, useFormErrors } from "@/lib/use-form-errors";

type Props = {
  action: (formData: FormData) => Promise<FormResult>;
  // Checks the boxes before sending. Without it the browser's own checks are used.
  check?: (typed: Typed) => Errors;
  button: string;
  savedText?: string; // Shown when it worked and the page stays open.
  children?: React.ReactNode;
  className?: string;
  buttonClassName?: string;
};

const noCheck = () => ({});

// Sends a form to a server action, shows its error, and turns the button off
// while it is working so a double click cannot send it twice.
export default function ActionForm({
  action,
  check,
  button,
  savedText,
  children,
  className = "space-y-5",
  buttonClassName = "button",
}: Props) {
  const { errors, formProps, checkAll } = useFormErrors(check ?? noCheck);
  const [error, setError] = useState("");
  const [isSaved, setIsSaved] = useState(false);
  const [isSending, startSending] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSaved(false);
    if (check && !checkAll(event.currentTarget)) return;

    const formData = new FormData(event.currentTarget);
    startSending(async () => {
      const result = await callAction(() => action(formData));
      setError(result?.error ?? "");
      setIsSaved(!result);
    });
  }

  return (
    <form {...(check && formProps)} onSubmit={handleSubmit} className={className}>
      <FormErrors value={check ? errors : null}>{children}</FormErrors>
      {/* In a form laid out as a grid, "order-last" puts messages on their own row. */}
      {error && (
        <p role="alert" className="alert order-last col-span-full">
          {error}
        </p>
      )}
      {isSaved && savedText && (
        <p role="status" className="order-last col-span-full font-semibold text-leaf">
          {savedText}
        </p>
      )}
      <button disabled={isSending} className={buttonClassName}>
        {isSending ? "Please wait" : button}
      </button>
    </form>
  );
}
