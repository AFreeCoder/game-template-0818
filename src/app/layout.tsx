import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { headers } from "next/headers";
import { NavBar } from "@/components/navbar";
import { ThemeToggleBar } from "@/components/theme-toggle-bar";
import { Footer } from "@/components/footer";
import { AdScript } from "@/components/ads/ad-script";
import { CookieConsentBanner } from "@/components/cookie-consent";
import { brandConfig } from "@/config/brand-config";
import { seoConfig } from "@/config/seo-config";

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
    default: seoConfig.defaultTitle,
    template: seoConfig.titleTemplate
  },
  description: seoConfig.defaultDescription,
  keywords: seoConfig.keywords.join(", "),
  authors: [{ name: brandConfig.author.name }],
  creator: brandConfig.author.creator,
  publisher: brandConfig.author.publisher,
  robots: seoConfig.robots,
  metadataBase: new URL(brandConfig.baseUrl),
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
