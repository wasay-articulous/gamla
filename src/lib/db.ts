import { attachDatabasePool } from "@vercel/functions";
import { Pool } from "pg";

// One shared pool of database connections for the whole app.
// DATABASE_URL is only read on the server, so visitors never see it.
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
  idleTimeoutMillis: 5000,
});

// On Vercel this closes unused connections before the server goes to sleep.
attachDatabasePool(pool);
