import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "COLDBUILD — High-end websites, built cold.",
  description:
    "COLDBUILD is a freelancing agency shipping premium, conversion-focused websites for founders and brands that refuse to look average.",
  openGraph: {
    title: "COLDBUILD — High-end websites, built cold.",
    description:
      "Premium, conversion-focused websites for founders and brands that refuse to look average.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
