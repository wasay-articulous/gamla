import { headers } from "next/headers";
import { pool } from "./db";

export const MAX_TRIES = 5;

// Vercel writes the visitor's real address here and replaces anything the visitor
// sent, so nobody can pretend to be somewhere else.
export async function getIp() {
  return (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
}

// Counts one try for this email from this IP address, and returns the number so far.
// It is counted before the password is checked. That way many guesses sent at the
// same moment cannot all slip in before the count goes up.
export async function countTry(email: string, ip: string) {
  await pool.query("DELETE FROM sign_in_tries WHERE last_try < now() - interval '15 minutes'");

  // After the fifth try the time stays as it is, so the 15 minutes do not start again
  // when a blocked person keeps trying.
  const result = await pool.query<{ tries: number }>(
    `INSERT INTO sign_in_tries (email, ip) VALUES ($1, $2)
     ON CONFLICT (email, ip) DO UPDATE
       SET last_try = CASE WHEN sign_in_tries.tries < $3 THEN now() ELSE sign_in_tries.last_try END,
           tries = sign_in_tries.tries + 1
     RETURNING tries`,
    [email, ip, MAX_TRIES],
  );
  return result.rows[0].tries;
}

// Called after a correct password.
export async function forgetTries(email: string, ip: string) {
  await pool.query("DELETE FROM sign_in_tries WHERE email = $1 AND ip = $2", [email, ip]);
}
