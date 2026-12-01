import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-plex-sans",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  variable: "--font-plex-mono",
});

const title = "mustafa eftekin — software engineer";
const description =
  "software engineer in Istanbul. this is what i've been doing since 2021.";

export const metadata: Metadata = {
  metadataBase: new URL("https://eftekin.com"),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://eftekin.com",
    siteName: "Mustafa Eftekin",
    title,
    description,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#fafafa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${plexMono.variable}`}
    >
      <body className="bg-paper font-display text-paper-ink antialiased selection:bg-paper-accent selection:text-paper">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
