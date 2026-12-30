"use client";

import { useState, useTransition } from "react";
import { callAction, type FormResult } from "@/lib/forms";

type Props = {
  action: (formData: FormData) => Promise<FormResult>;
  button: string;
  savedText?: string; // Shown when it worked and the page stays open.
  children?: React.ReactNode;
  className?: string;
  buttonClassName?: string;
};

// Sends a form to a server action, shows its error, and turns the button off
// while it is working so a double click cannot send it twice.
export default function ActionForm({
  action,
  button,
  savedText,
  children,
  className,
  buttonClassName,
}: Props) {
  const [error, setError] = useState("");
  const [isSaved, setIsSaved] = useState(false);
  const [isSending, startSending] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setIsSaved(false);
    startSending(async () => {
      const result = await callAction(() => action(formData));
      setError(result?.error ?? "");
      setIsSaved(!result);
    });
  }

  return (
    <form onSubmit={handleSubmit} className={className ?? "space-y-5"}>
      {children}
      {/* In a form laid out as a grid, "order-last" puts messages on their own row. */}
      {error && (
        <p role="alert" className="order-last col-span-full border-2 border-geru p-3 text-lg font-semibold text-geru-dark">
          {error}
        </p>
      )}
      {isSaved && savedText && (
        <p role="status" className="order-last col-span-full text-lg font-bold text-board">
          {savedText}
        </p>
      )}
      <button
        disabled={isSending}
        className={
          buttonClassName ??
          "bg-board px-8 py-4 text-xl font-bold text-wall hover:bg-ink disabled:cursor-wait disabled:bg-ink/60"
        }
      >
        {isSending ? "Please wait" : button}
      </button>
    </form>
  );
}
