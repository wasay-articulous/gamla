// Creates the two accounts used for marking: one customer and one admin.
// Their logins are read from .env, so they are never written in the code.
// Run with: npm run db:users
import bcrypt from "bcryptjs";
import { Client } from "pg";

const accounts = [
  { name: "Test Customer", role: "customer", prefix: "TEST_CUSTOMER" },
  { name: "Gamla Admin", role: "admin", prefix: "TEST_ADMIN" },
];

const client = new Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

try {
  for (const { name, role, prefix } of accounts) {
    const email = process.env[`${prefix}_EMAIL`]?.trim().toLowerCase();
    const password = process.env[`${prefix}_PASSWORD`];
    if (!email || !password) {
      throw new Error(`${prefix}_EMAIL or ${prefix}_PASSWORD is missing from .env`);
    }

    // Running this again resets the password and role to match .env.
    await client.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO UPDATE SET password_hash = $3, role = $4`,
      [name, email, await bcrypt.hash(password, 12), role],
    );
    console.log(`The ${role} account is ready.`);
  }
} finally {
  await client.end();
}
