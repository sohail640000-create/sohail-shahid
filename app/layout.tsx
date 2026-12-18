import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { portfolio } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/utils";

const displayFont = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: portfolio.seo.title,
    template: `%s | ${portfolio.identity.name}`,
  },
  description: portfolio.seo.description,
  keywords: [...portfolio.seo.keywords],
  authors: [{ name: portfolio.identity.name }],
  openGraph: {
    type: "profile",
    title: portfolio.seo.title,
    description: portfolio.seo.description,
    siteName: portfolio.identity.name,
    locale: "en_PK",
  },
  twitter: {
    card: "summary",
    title: portfolio.seo.title,
    description: portfolio.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
