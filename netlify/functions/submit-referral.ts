import type { Handler } from "@netlify/functions";
import { submitReferral } from "../../src/lib/referral-submission";

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      body: JSON.stringify({ ok: false, message: "Method not allowed." }),
    };
  }

  if (!event.body || event.body.length > 16_384) {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      body: JSON.stringify({ ok: false, message: "Invalid request body." }),
    };
  }

  let payload: unknown;
  try {
    payload = JSON.parse(event.body);
  } catch {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      body: JSON.stringify({ ok: false, message: "Invalid JSON." }),
    };
  }

  const remoteAddress =
    event.headers["x-nf-client-connection-ip"] ||
    event.headers["x-forwarded-for"] ||
    event.headers["client-ip"] ||
    "unknown";
  const result = await submitReferral(payload, remoteAddress);

  return {
    statusCode: result.status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    body: JSON.stringify({
      ok: result.ok,
      message: result.message,
      ...(!result.ok && result.fields ? { fields: result.fields } : {}),
    }),
  };
};
