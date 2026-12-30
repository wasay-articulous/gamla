"use server";

import { redirect } from "next/navigation";
import { checkContact, readBox, readMessage } from "@/lib/checks";
import { pool } from "@/lib/db";
import type { FormResult } from "@/lib/forms";
import { countMessage, MAX_MESSAGES } from "@/lib/messages";
import { getIp } from "@/lib/sign-in-tries";

export async function sendMessage(formData: FormData): Promise<FormResult> {
  const typed = Object.fromEntries(formData);
  const [error] = Object.values(checkContact(typed));
  if (error) return { error };

  // Counted only after the check, so a typing mistake does not use up a message.
  if ((await countMessage(await getIp())) > MAX_MESSAGES) {
    return { error: "You have sent several messages already. Wait one hour, then try again." };
  }

  await pool.query("INSERT INTO messages (email, order_number, message) VALUES ($1, $2, $3)", [
    readBox(typed, "email").toLowerCase(),
    readBox(typed, "order_number") || null,
    readMessage(typed),
  ]);
  redirect("/contact?sent=1");
}
