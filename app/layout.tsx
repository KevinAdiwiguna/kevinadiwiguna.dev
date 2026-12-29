import type { Metadata } from "next";
import { Geist, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.kevinadiwiguna.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ida Bagus Kevin Adiwiguna — Full-Stack Developer",
    template: "%s · Kevin Adiwiguna",
  },
  description:
    "Full-stack developer building high-performance, futuristic web applications with Next.js, TypeScript, and clean architecture.",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Kevin Adiwiguna",
    title: "Ida Bagus Kevin Adiwiguna — Full-Stack Developer",
    description:
      "Full-stack developer building high-performance, futuristic web applications with Next.js, TypeScript, and clean architecture.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ida Bagus Kevin Adiwiguna — Full-Stack Developer",
    description:
      "Building high-performance, futuristic web applications with Next.js, TypeScript, and clean architecture.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${plexMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
