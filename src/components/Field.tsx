"use client";

import { useContext, useId, useState } from "react";
import { FormErrors } from "@/lib/use-form-errors";

type RowProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  note?: string;
  children: React.ReactNode;
};

// A label, a hint, the box itself and the space under it for a message.
function Row({ id, label, hint, error, note, children }: RowProps) {
  return (
    <div>
      <label htmlFor={id} className="block font-semibold">
        {label}
        {note && <span className="font-normal text-soft"> {note}</span>}
      </label>
      {hint && <p id={`${id}-hint`} className="text-sm text-soft">{hint}</p>}
      <div className="relative mt-1.5">{children}</div>
      {/* The space is always there, so a message does not push the page down. */}
      {error !== undefined && (
        <p id={`${id}-error`} aria-live="polite" className="mt-1 min-h-5 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}

// What a box needs from its form: its own message, and the links that let a
// screen reader read the hint and the message with the box.
function useRow(name: string, hint?: string) {
  const id = useId();
  const errors = useContext(FormErrors); // Empty in forms that have no checks of their own.
  const error = errors ? (errors[name] ?? "") : undefined;
  const links = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  return { id, error, box: { id, name, "aria-invalid": Boolean(error), "aria-describedby": links || undefined } };
}

type FieldProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "name"> & {
  label: string;
  name: string;
  hint?: string;
};

// A text box. Anything else, like type or required, goes to the input.
export default function Field({ label, name, hint, type = "text", ...input }: FieldProps) {
  const { id, error, box } = useRow(name, hint);
  const [isShown, setIsShown] = useState(false);
  const isPassword = type === "password";

  return (
    <Row id={id} label={label} hint={hint} error={error} note={input.required ? "" : "(optional)"}>
      <input
        {...input}
        {...box}
        type={isPassword && isShown ? "text" : type}
        className={`box h-12 ${isPassword ? "pr-13" : ""}`}
      />
      {isPassword && (
        <button
          type="button"
          aria-label={isShown ? "Hide password" : "Show password"}
          title={isShown ? "Hide password" : "Show password"}
          onClick={() => setIsShown(!isShown)}
          // Keeps the cursor in the box when the button is clicked with a mouse.
          onMouseDown={(event) => event.preventDefault()}
          className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-xl text-soft hover:text-ink"
        >
          <Eye isCrossedOut={isShown} />
        </button>
      )}
    </Row>
  );
}

function Eye({ isCrossedOut }: { isCrossedOut: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
      {isCrossedOut && <path d="M4 4l16 16" />}
    </svg>
  );
}

type SelectFieldProps = {
  label: string;
  name: string;
  hint?: string;
  placeholder: string; // The first line, before anything is chosen.
  options: string[][]; // The value that is sent, then the words people see.
  defaultValue?: string;
  required?: boolean;
  note?: string; // Shown after the label when an empty box is allowed.
};

// A list to choose from.
export function SelectField({
  label,
  name,
  hint,
  placeholder,
  options,
  note = "(optional)",
  ...select
}: SelectFieldProps) {
  const { id, error, box } = useRow(name, hint);

  return (
    <Row id={id} label={label} hint={hint} error={error} note={select.required ? "" : note}>
      <select {...select} {...box} className="box h-12">
        <option value="">{placeholder}</option>
        {options.map(([value, words]) => (
          <option key={value} value={value}>
            {words}
          </option>
        ))}
      </select>
    </Row>
  );
}

type TextAreaFieldProps = Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "name"> & {
  label: string;
  name: string;
  hint?: string;
};

// A box for longer text.
export function TextAreaField({ label, name, hint, ...area }: TextAreaFieldProps) {
  const { id, error, box } = useRow(name, hint);

  return (
    <Row id={id} label={label} hint={hint} error={error} note={area.required ? "" : "(optional)"}>
      <textarea {...area} {...box} className="box py-3" />
    </Row>
  );
}
