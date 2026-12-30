import { pool } from "@/lib/db";

// Serves a photo that was uploaded in the admin area.
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) return new Response("Not found", { status: 404 });

  const { rows } = await pool.query<{ data: Buffer }>("SELECT data FROM images WHERE id::text = $1", [id]);
  if (!rows[0]) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(rows[0].data), {
    headers: {
      "Content-Type": "image/jpeg",
      // A new photo always gets a new address, so this one can be kept for good.
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
