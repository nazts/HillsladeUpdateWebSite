/*
 * ═══════════════════════════════════════════════════════════════
 * Project: Hillsdale Assets S.A. Corporate Website
 * Architecture & Development: naztwo
 * Year: 2026
 * ═══════════════════════════════════════════════════════════════
 */

import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/hooks/useTheme";

export const metadata: Metadata = {
  title: "Hillsdale Assets S.A. | Swimwear Manufacturing in Dominican Republic",
  description:
    "Premium swimwear manufacturer with 32+ years of experience. High quality, innovative and eco-friendly swimwear. Solar-powered, BSCI certified facility in Dominican Republic.",
  keywords: [
    "swimwear manufacturing",
    "swimwear factory",
    "ethical manufacturing",
    "Dominican Republic",
    "sustainable swimwear",
    "BSCI certified",
    "eco-friendly swimwear",
    "Hillsdale Assets",
    "Nesta MFG",
  ],
  authors: [{ name: "Hillsdale Assets S.A." }],
  openGraph: {
    title: "Hillsdale Assets S.A. | Swimwear Manufacturing in Dominican Republic",
    description:
      "Premium swimwear manufacturer with 32+ years of experience. High quality, innovative and eco-friendly swimwear for the modern consumer.",
    url: "https://hillsdaleassets.com",
    siteName: "Hillsdale Assets S.A.",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hillsdale Assets S.A. | Swimwear Manufacturing",
    description:
      "Premium swimwear manufacturer with 32+ years of experience. Solar-powered, BSCI certified.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        {/* Bootstrap Icons CDN */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
