import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { pool } from "./db";

const COOKIE = "gamla-session";
const SEVEN_DAYS = 60 * 60 * 24 * 7; // in seconds

export type User = {
  id: number;
  name: string;
  email: string;
  role: "customer" | "admin";
};

// The database only keeps this fingerprint of the cookie. If someone copied the
// sessions table, they still could not sign in as anyone.
function fingerprint(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

// Called after a correct password or a new sign up.
export async function createSession(userId: number) {
  const token = randomBytes(32).toString("hex");

  await pool.query("DELETE FROM sessions WHERE expires_at < now()");
  await pool.query(
    "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, now() + interval '7 days')",
    [fingerprint(token), userId],
  );

  (await cookies()).set(COOKIE, token, {
    httpOnly: true, // JavaScript in the page cannot read it.
    secure: process.env.NODE_ENV === "production", // Only sent over https.
    sameSite: "lax", // Not sent when another site posts a form to us.
    maxAge: SEVEN_DAYS,
    path: "/",
  });
}

export async function deleteSession() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (token) {
    await pool.query("DELETE FROM sessions WHERE token_hash = $1", [fingerprint(token)]);
  }
  store.delete(COOKIE);
}

// Who is asking? Returns null for a visitor who is not signed in.
// cache() means one lookup per request, even if several parts of a page ask.
export const getUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;

  const result = await pool.query<User>(
    `SELECT u.id, u.name, u.email, u.role
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [fingerprint(token)],
  );
  return result.rows[0] ?? null;
});

// For pages and actions that need any signed-in person.
export async function requireUser(): Promise<User> {
  const user = await getUser();
  if (!user) redirect("/sign-in");
  return user;
}

// Every admin page and every admin action starts with this line. Hiding a link is
// not protection: the role is read from the database each time.
export async function requireAdmin(): Promise<User> {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/no-access");
  return user;
}
