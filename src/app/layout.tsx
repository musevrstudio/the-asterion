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
  title: "The Asterion | Cultural Experiences for Institutions, Destinations and Learning",
  description:
    "The Asterion develops cultural experiences, interactive archives, Asterion Presence installations and visitor journeys for institutions, destinations and learning environments.",
  openGraph: {
    title: "The Asterion | Cultural Experiences for Institutions and Destinations",
    description:
      "Cultural experiences, interactive archives, Asterion Presence installations and visitor journeys.",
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
