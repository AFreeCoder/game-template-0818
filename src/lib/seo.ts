import type { Metadata } from 'next';
import { brandConfig } from "@/config/brand-config";
import { seoConfig } from "@/config/seo-config";

export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  ogImage?: string;
  robots?: string;
}

export const defaultSEO: SEOConfig = {
  title: seoConfig.defaultTitle,
  description: seoConfig.defaultDescription,
  keywords: seoConfig.keywords,
  canonical: brandConfig.baseUrl,
  robots: seoConfig.robots
};

export function generateMetadata(seo: Partial<SEOConfig>): Metadata {
  const config = { ...defaultSEO, ...seo };
  
  return {
    title: config.title,
    description: config.description,
    keywords: config.keywords?.join(', '),
    robots: config.robots,
    canonical: config.canonical,
    openGraph: {
      title: config.title,
      description: config.description,
      url: config.canonical,
      siteName: brandConfig.siteName,
      images: config.ogImage ? [
        {
          url: config.ogImage,
          width: 1200,
          height: 630,
          alt: config.title,
        }
      ] : undefined,
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: config.title,
      description: config.description,
      images: config.ogImage ? [config.ogImage] : undefined,
    },
    alternates: {
      canonical: config.canonical,
    },
  };
}

export function generateGameMetadata(gameSlug: string): Metadata {
  const gameTitle = gameSlug.charAt(0).toUpperCase() + gameSlug.slice(1).replace(/-/g, ' ');
  
  return generateMetadata({
    title: `${gameTitle} – Play Free Online | ${brandConfig.siteName}`, // ≤60字符，按规范格式：{Game} – {Variant Name} | Play Free Online
    description: `Play ${gameTitle} online for free! Challenge yourself with this word game variant where you guess hidden words in 6 tries. Perfect for daily brain training and vocabulary building. Join millions playing this addictive puzzle game now!`, // ~150字符，突出变体差异
    keywords: [
      gameTitle.toLowerCase(), "word game", "puzzle", "wordle", "vocabulary",
      "brain game", "online game", "free game", "daily puzzle"
    ],
    canonical: `${brandConfig.baseUrl}/games/${gameSlug}`,
    ogImage: `/api/og?game=${gameSlug}`,
  });
}

export const homepageSEO = generateMetadata({
  title: `${brandConfig.siteName} – Play Word Games & Popular Variants Online`, // ≤60字符，按规范格式：{Brand} – Play {Core Game} & Popular Variants Online
  description: `Play ${brandConfig.siteName}, the ultimate word guessing game! Guess hidden words in 6 tries. New daily puzzles, multiple difficulty levels from 4-11 letters, and exciting word variants. Free online game for vocabulary building and brain training. Challenge your mind with the most popular word puzzle game.`, // ~160字符
  keywords: seoConfig.keywords,
  canonical: brandConfig.baseUrl,
});
