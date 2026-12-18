import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Healium Biotech | Verified IndiaMART Seller",
  description:
    "Connect with Healium Biotech through official communication channels and explore our international business presence.",
  openGraph: {
    title: "Healium Biotech",
    description: "Premium international biotechnology business presence.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Healium Biotech",
    description: "Premium international biotechnology business presence.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${roboto.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
