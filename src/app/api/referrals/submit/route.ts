import { headers } from "next/headers";
import { submitReferral } from "@/lib/referral-submission";

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > 16_384) {
    return Response.json(
      { ok: false, message: "Invalid request body." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { ok: false, message: "Invalid JSON." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const requestHeaders = await headers();
  const remoteAddress =
    requestHeaders.get("x-forwarded-for") ||
    requestHeaders.get("x-real-ip") ||
    "local";

  const result = await submitReferral(payload, remoteAddress);
  const fields = !result.ok ? result.fields : undefined;
  return Response.json(
    { ok: result.ok, message: result.message, ...(fields ? { fields } : {}) },
    { status: result.status, headers: { "Cache-Control": "no-store" } },
  );
}
