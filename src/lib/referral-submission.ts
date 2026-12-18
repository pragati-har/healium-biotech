import { createHash, randomUUID } from "node:crypto";
import { getDatabase } from "./mongodb";
import { referralRequestSchema } from "./validation";

export type ReferralResult =
  | { ok: true; status: 200; message: string }
  | { ok: false; status: 400 | 409 | 429 | 503; message: string; fields?: Record<string, string[]> };

async function ensureCollections(db: Awaited<ReturnType<typeof getDatabase>>["db"]) {
  const names = new Set(
    await db
      .listCollections({}, { nameOnly: true })
      .toArray()
      .then((items) => items.map((item) => item.name)),
  );

  if (!names.has("referral_submissions")) {
    await db.createCollection("referral_submissions", {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: [
            "submissionId",
            "visitorName",
            "referralCode",
            "contactPlatform",
            "submittedAt",
            "status",
            "submissionFingerprint",
          ],
          properties: {
            submissionId: { bsonType: "string" },
            visitorName: { bsonType: "string", maxLength: 80 },
            referralCode: { bsonType: "string", maxLength: 24 },
            contactPlatform: {
              enum: [
                "whatsapp-1",
                "whatsapp-2",
                "instagram",
                "snapchat",
                "indiamart-seller",
                "indiamart-website",
                "telegram",
                "signal",
                "imessage-sms",
                "email",
              ],
            },
            submittedAt: { bsonType: "date" },
            status: { enum: ["submitted"] },
            submissionFingerprint: { bsonType: "string" },
          },
        },
      },
    });
  }

  if (!names.has("rate_limits")) {
    await db.createCollection("rate_limits");
  }

  await db
    .collection("referral_submissions")
    .createIndex({ submissionFingerprint: 1 }, { unique: true, name: "unique_submission_fingerprint" });
  await db
    .collection("referral_submissions")
    .createIndex({ submittedAt: -1 }, { name: "submitted_at" });
  await db
    .collection("referral_submissions")
    .createIndex({ submittedAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 30, name: "submission_retention" });
  await db.collection("rate_limits").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0, name: "rate_limit_expiry" });
  await db.collection("rate_limits").createIndex({ key: 1 }, { unique: true, name: "unique_rate_limit_key" });
}

export async function submitReferral(payload: unknown, remoteAddress: string): Promise<ReferralResult> {
  const parsed = referralRequestSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      status: 400,
      message: "Please check the submitted details.",
      fields: parsed.error.flatten().fieldErrors,
    };
  }

  if (parsed.data.website) {
    return { ok: false, status: 400, message: "Submission rejected." };
  }

  try {
    const { db } = await getDatabase();
    await ensureCollections(db);

    const now = new Date();
    const rateKey = createHash("sha256").update(remoteAddress.split(",")[0].trim()).digest("hex");
    const limits = db.collection("rate_limits");
    const limit = await limits.findOneAndUpdate(
      { key: rateKey, expiresAt: { $gt: now } },
      {
        $inc: { count: 1 },
        $set: { expiresAt: new Date(now.getTime() + 10 * 60 * 1000) },
      },
      { upsert: false, returnDocument: "after" },
    );

    if (!limit) {
      await limits.updateOne(
        { key: rateKey },
        {
          $set: {
            key: rateKey,
            count: 1,
            expiresAt: new Date(now.getTime() + 10 * 60 * 1000),
          },
        },
        { upsert: true },
      );
    } else if (limit.count > 10) {
      return { ok: false, status: 429, message: "Too many requests. Please try again later." };
    }

    const fingerprint = createHash("sha256")
      .update(`${parsed.data.name.toLowerCase()}|${parsed.data.referralCode}|${parsed.data.contactPlatform}`)
      .digest("hex");

    await db.collection("referral_submissions").insertOne({
      submissionId: randomUUID(),
      visitorName: parsed.data.name,
      referralCode: parsed.data.referralCode,
      contactPlatform: parsed.data.contactPlatform,
      submittedAt: now,
      status: "submitted",
      submissionFingerprint: fingerprint,
    });

    return { ok: true, status: 200, message: "Referral submitted successfully." };
  } catch (error) {
    if (typeof error === "object" && error && "code" in error && error.code === 11000) {
      return { ok: false, status: 409, message: "This referral has already been submitted." };
    }
    return { ok: false, status: 503, message: "The referral service is temporarily unavailable." };
  }
}
