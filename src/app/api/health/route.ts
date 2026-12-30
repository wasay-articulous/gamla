import { pool } from "@/lib/db";

// Open /api/health to check that the live site can reach the database.
export async function GET() {
  try {
    await pool.query("SELECT 1");
    return Response.json({ database: "connected" });
  } catch (error) {
    // The real reason goes to the server log, not to the visitor.
    console.error("Health check failed:", error);
    return Response.json({ database: "not connected" }, { status: 503 });
  }
}
