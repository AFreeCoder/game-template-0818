import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { headers } from "next/headers";
import { NavBar } from "@/components/navbar";
import { ThemeToggleBar } from "@/components/theme-toggle-bar";
import { Footer } from "@/components/footer";
import { AdScript } from "@/components/ads/ad-script";
import { CookieConsentBanner } from "@/components/cookie-consent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Wordly - Free Online Word Game",
    template: "%s | Wordly"
  },
  description: "Play Wordly, the free online word guessing game! Guess hidden words in 6 tries. Daily puzzles, multiple difficulty levels, and educational word games.",
  keywords: "wordly, wordle, word game, daily puzzle, vocabulary, brain training",
  authors: [{ name: "Wordly Team" }],
  creator: "Wordly",
  publisher: "Wordly",
  robots: "index,follow",
  metadataBase: new URL("https://wordly.org"),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // 预留：可从 cookie/headers 读取主题 key（A|B|C|D|E），默认 A
  const theme = "A" as const;
  const hdrs = await headers();
  const override = hdrs.get("x-theme");
  const themeAttr = override && ["A","B","C","D","E"].includes(override) ? override : theme;
  return (
    <html lang="en" data-theme={themeAttr}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-bg text-text font-body`}
      >
            <AdScript />
    <NavBar />
    {children}
    <Footer />
    <ThemeToggleBar />
    <CookieConsentBanner />
      </body>
    </html>
  );
}
