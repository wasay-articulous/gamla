"use client";

import { useState, useTransition } from "react";
import { signOut } from "@/actions/auth";
import { callAction } from "@/lib/forms";

// A plain text button for the header and the phone menu. The account page has the big one.
export default function SignOutButton({ className }: { className: string }) {
  const [hasFailed, setHasFailed] = useState(false);
  const [isSending, startSending] = useTransition();

  function handleClick() {
    startSending(async () => {
      // If it works, signOut goes to the home page and nothing comes back.
      const result = await callAction(signOut);
      setHasFailed(Boolean(result));
    });
  }

  return (
    <button onClick={handleClick} disabled={isSending} className={`cursor-pointer ${className}`}>
      {hasFailed ? "Try again" : "Sign out"}
    </button>
  );
}
