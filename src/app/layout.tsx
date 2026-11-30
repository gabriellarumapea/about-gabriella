import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Gabriella’s Desktop | Gabriella Natalya Rumapea",
  description:
    "Interactive macOS-inspired portfolio of Gabriella Natalya Rumapea, an Informatics graduate exploring AI, machine learning, and software development.",
  openGraph: {
    title: "Gabriella’s Desktop",
    description: "A little space on the internet that represents me — AI, Machine Learning & Software Development.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriella’s Desktop",
    description: "Interactive portfolio of Gabriella Natalya Rumapea.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F1EA" },
    { media: "(prefers-color-scheme: dark)", color: "#252321" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
