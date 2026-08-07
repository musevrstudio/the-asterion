import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://theasterion.com"),
  title: "The Asterion - A Cultural Practice",
  description:
    "The Asterion is an independent cultural practice working across research, original worlds, cultural memory and experience.",
  openGraph: {
    title: "The Asterion - A Cultural Practice",
    description:
      "Research, original worlds, cultural memory and experience.",
    url: "https://theasterion.com",
    siteName: "The Asterion",
    locale: "en_US",
    alternateLocale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
