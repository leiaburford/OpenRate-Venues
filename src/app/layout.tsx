import type { Metadata } from "next";
import { Figtree, Fraunces } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { siteUrl } = await import("@/lib/site");
  const base = await siteUrl();
  return {
    metadataBase: base ? new URL(base) : undefined,
    alternates: base ? { canonical: "/" } : undefined,
    title: {
      default: "OpenRate Venues — Transparent Wedding & Event Venue Pricing",
      template: "%s · OpenRate Venues",
    },
    description:
      "Anonymous directory of wedding and private-event venues with starting prices, Saturday peak ranges, guest capacity, and BYO policies published up front.",
    applicationName: "OpenRate Venues",
    appleWebApp: {
      title: "OpenRate Venues",
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <meta property="og:title" content="OpenRate Venues" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className={`${fraunces.variable} ${figtree.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
