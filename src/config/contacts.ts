export type ContactId =
  | "whatsapp-1"
  | "whatsapp-2"
  | "instagram"
  | "snapchat"
  | "indiamart-seller"
  | "indiamart-website"
  | "telegram"
  | "signal"
  | "imessage-sms"
  | "email";

export interface ContactConfig {
  id: ContactId;
  name: string;
  description: string;
  href: string | null;
  external: boolean;
}

export const contactAllowlist: readonly ContactId[] = [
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

export const contacts: readonly ContactConfig[] = [
  { id: "whatsapp-1", name: "WhatsApp Number 1", description: "Official WhatsApp contact.", href: process.env.NEXT_PUBLIC_WHATSAPP_1_URL ?? "https://wa.me/917387561892", external: true },
  { id: "whatsapp-2", name: "WhatsApp Number 2", description: "Alternate official WhatsApp contact.", href: process.env.NEXT_PUBLIC_WHATSAPP_2_URL ?? "https://wa.me/917020746306", external: true },
  { id: "instagram", name: "Instagram", description: "Follow our business updates.", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/healiumbiotech", external: true },
  { id: "snapchat", name: "Snapchat", description: "Connect through Snapchat.", href: process.env.NEXT_PUBLIC_SNAPCHAT_URL ?? "https://www.snapchat.com/add/healiumbiotech", external: true },
  { id: "indiamart-seller", name: "IndiaMART Seller Portal", description: "Visit our seller portal.", href: process.env.NEXT_PUBLIC_INDIAMART_SELLER_URL ?? "https://www.healiumbiotech.com/", external: true },
  { id: "indiamart-website", name: "IndiaMART Registered Website", description: "View our registered IndiaMART website.", href: process.env.NEXT_PUBLIC_INDIAMART_WEBSITE_URL ?? "https://www.healiumbiotech.com/", external: true },
  { id: "telegram", name: "Telegram", description: "Message us on Telegram.", href: process.env.NEXT_PUBLIC_TELEGRAM_URL ?? "https://t.me/HealiumBiotech", external: true },
  { id: "signal", name: "Signal", description: "Connect through Signal.", href: process.env.NEXT_PUBLIC_SIGNAL_URL ?? "https://signal.me/#p/+919960944493", external: true },
  { id: "imessage-sms", name: "iMessage / SMS", description: "Send us a message.", href: process.env.NEXT_PUBLIC_SMS_URL ?? "sms:+919960944493", external: true },
  { id: "email", name: "Email", description: "Send an email.", href: process.env.NEXT_PUBLIC_EMAIL_URL ?? "mailto:sales@healiumbiotech.com", external: true },
] as const;
