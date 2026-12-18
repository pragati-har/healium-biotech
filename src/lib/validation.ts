import { z } from "zod";

export const contactPlatformAllowlist = [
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
] as const;

export const referralRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters.")
    .max(80, "Name must be 80 characters or fewer.")
    .regex(/^[A-Za-z][A-Za-z0-9 .'()-]*$/, "Name contains unsupported characters."),
  referralCode: z
    .string()
    .trim()
    .regex(/^[A-Z0-9-]{4,24}$/i, "Referral code must contain 4–24 letters, numbers, or hyphens.")
    .transform((value) => value.toUpperCase())
    .pipe(z.string().max(24)),
  contactPlatform: z.enum(contactPlatformAllowlist),
  website: z.string().max(0).optional(),
});
