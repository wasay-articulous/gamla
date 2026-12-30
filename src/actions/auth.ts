"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { createSession, deleteSession } from "@/lib/auth";
import { pool } from "@/lib/db";
import { readText, type FormResult } from "@/lib/forms";

// Only these two places are allowed, so a link cannot send people to another site.
function pageAfterSignIn(formData: FormData) {
  return formData.get("next") === "/checkout" ? "/checkout" : "/account";
}

export async function signUp(formData: FormData): Promise<FormResult> {
  const name = readText(formData, "name");
  const email = readText(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (name.length < 2 || name.length > 80) {
    return { error: "Enter your name, between 2 and 80 letters." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return { error: "Enter an email address like name@example.com." };
  }
  // bcrypt only reads the first 72 bytes, so longer passwords are refused.
  if (password.length < 8 || Buffer.byteLength(password) > 72) {
    return { error: "Use a password between 8 and 72 characters." };
  }

  // 12 is how slow the hash is. Slow makes guessing millions of passwords costly.
  const passwordHash = await bcrypt.hash(password, 12);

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
  const email = readText(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");

  const result = await pool.query<{ id: number; password_hash: string }>(
    "SELECT id, password_hash FROM users WHERE email = $1",
    [email],
  );
  const user = result.rows[0];

  // The same message for both mistakes, so it does not reveal who has an account.
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return { error: "Wrong email or password. Check both and try again." };
  }

  await createSession(user.id);
  redirect(pageAfterSignIn(formData));
}

export async function signOut(): Promise<FormResult> {
  await deleteSession();
  redirect("/");
}
