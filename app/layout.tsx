import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { PatternBg } from "@/components/PatternBg";

const SITE = {
  title: "WOSOL · Mamlka · Fast-Track Plan — 6-Week Timeline",
  description:
    "WOSOL · MAMLKA · FAST-TRACK PLAN — 6-Week Timeline. Front desk flow + Mobile flow. Built in parallel · Feature-driven plan · Management presentation. 2 Flows · 6 Weeks · 17 Features · 5 Milestones.",
  url: "https://wosol-mamlka.vercel.app",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: "%s · WOSOL Concierge" },
  description: SITE.description,
  applicationName: "WOSOL Mamlka Timeline",
  authors: [{ name: "WOSOL Concierge" }],
  keywords: [
    "WOSOL",
    "Mamlka",
    "Fast-Track Plan",
    "6-Week Timeline",
    "Front desk flow",
    "Mobile flow",
    "Management presentation",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    title: SITE.title,
    description: SITE.description,
    siteName: "WOSOL Concierge",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F4F1",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="font-en">
        <PatternBg />
        <div className="atmosphere" aria-hidden />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
