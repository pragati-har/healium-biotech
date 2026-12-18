import type { Handler } from "@netlify/functions";
import { getDatabase } from "../../src/lib/mongodb";

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "GET") {
    return { statusCode: 405, body: JSON.stringify({ ok: false }) };
  }
  try {
    const { db } = await getDatabase();
    await db.command({ ping: 1 });
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      body: JSON.stringify({ ok: true }),
    };
  } catch {
    return {
      statusCode: 503,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      body: JSON.stringify({ ok: false }),
    };
  }
};
