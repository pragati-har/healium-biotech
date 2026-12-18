import { getDatabase } from "@/lib/mongodb";

export async function GET() {
  try {
    const { db } = await getDatabase();
    await db.command({ ping: 1 });
    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ ok: false }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
