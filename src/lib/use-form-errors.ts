"use client";

import { createContext, useState } from "react";
import type { Errors, Typed } from "./checks";

// Lets each box in a form read its own message without passing it down by hand.
export const FormErrors = createContext<Errors | null>(null);

// Shows the message for a box when the person leaves it, removes it as soon as it
// is fixed, and checks every box when the form is sent.
export function useFormErrors(check: (typed: Typed) => Errors) {
  const [errors, setErrors] = useState<Errors>({});

  function checkBox(form: HTMLFormElement, name: string) {
    const message = check(Object.fromEntries(new FormData(form)))[name] ?? "";
    setErrors((old) => ({ ...old, [name]: message }));
  }

  // These go on the <form>. Events from the boxes inside it arrive here too.
  const formProps = {
    noValidate: true, // Our own messages are shown, not the ones from the browser.
    onBlur(event: React.FocusEvent<HTMLFormElement>) {
      if (event.target.name) checkBox(event.currentTarget, event.target.name);
    },
    onChange(event: React.ChangeEvent<HTMLFormElement>) {
      if (errors[event.target.name]) checkBox(event.currentTarget, event.target.name);
    },
  };

  // Returns true if the form can be sent. If not, it goes to the first wrong box.
  function checkAll(form: HTMLFormElement) {
    const found = check(Object.fromEntries(new FormData(form)));
    setErrors(found);

    const boxes = Array.from(form.elements) as HTMLInputElement[];
    const firstWrong = boxes.find((box) => found[box.name]);
    firstWrong?.scrollIntoView({ block: "center" });
    firstWrong?.focus({ preventScroll: true });
    return !firstWrong;
  }

  return { errors, formProps, checkAll };
}
