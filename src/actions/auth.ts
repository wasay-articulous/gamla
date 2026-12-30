"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { createSession, deleteSession } from "@/lib/auth";
import { checkSignIn, checkSignUp, readBox } from "@/lib/checks";
import { pool } from "@/lib/db";
import type { FormResult } from "@/lib/forms";
import { countTry, forgetTries, getIp, MAX_TRIES } from "@/lib/sign-in-tries";

// Only these two places are allowed, so a link cannot send people to another site.
function pageAfterSignIn(formData: FormData) {
  return formData.get("next") === "/checkout" ? "/checkout" : "/account";
}

export async function signUp(formData: FormData): Promise<FormResult> {
  const typed = Object.fromEntries(formData);
  const [error] = Object.values(checkSignUp(typed));
  if (error) return { error };

  const name = readBox(typed, "name");
  const email = readBox(typed, "email").toLowerCase();

  // 12 is how slow the hash is. Slow makes guessing millions of passwords costly.
  const passwordHash = await bcrypt.hash(String(typed.password), 12);

  // The role is not read from the form, so nobody can sign up as an admin.
  const result = await pool.query<{ id: number }>(
    `INSERT INTO users (name, email, password_hash)
     VALUES ($1, $2, $3)
     ON CONFLICT (email) DO NOTHING
     RETURNING id`,
    [name, email, passwordHash],
  );
  if (!result.rows[0]) {
    return { error: "There is already an account with this email. Sign in instead." };
  }

  await createSession(result.rows[0].id);
  redirect(pageAfterSignIn(formData));
}

export async function signIn(formData: FormData): Promise<FormResult> {
  const typed = Object.fromEntries(formData);
  const [error] = Object.values(checkSignIn(typed));
  if (error) return { error };

  // Five wrong passwords block this email from this IP address only. The owner of the
  // account can still sign in from anywhere else.
  const email = readBox(typed, "email").toLowerCase();
  const ip = await getIp();
  const tries = await countTry(email, ip);
  const blocked = { error: "Too many wrong passwords. Wait 15 minutes, then try again." };
  if (tries > MAX_TRIES) return blocked;

  const result = await pool.query<{ id: number; password_hash: string }>(
    "SELECT id, password_hash FROM users WHERE email = $1",
    [email],
  );
  const user = result.rows[0];

  // The same message for both mistakes, so it does not reveal who has an account.
  if (!user || !(await bcrypt.compare(String(typed.password), user.password_hash))) {
    if (tries === MAX_TRIES) return blocked;
    return { error: "Wrong email or password. Check both and try again." };
  }

  await forgetTries(email, ip);
  await createSession(user.id);
  redirect(pageAfterSignIn(formData));
}

export async function signOut(): Promise<FormResult> {
  await deleteSession();
  redirect("/");
}
