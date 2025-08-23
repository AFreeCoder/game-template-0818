import type { Metadata } from 'next';

export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  ogImage?: string;
  robots?: string;
}

export const defaultSEO: SEOConfig = {
  title: "Wordly - Free Online Word Game | Play Wordle Daily",
  description: "Play Wordly, the free online word guessing game! Guess the hidden word in 6 tries. New puzzle daily. Play Wordle variants with 4-11 letters. Improve your vocabulary and have fun!",
  keywords: [
    "wordly", "wordle", "word game", "puzzle", "vocabulary", "daily puzzle",
    "word guessing", "brain game", "online game", "free game"
  ],
  canonical: "https://wordly.org",
  robots: "index,follow"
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
      siteName: "Wordly",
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
  const gameTitle = gameSlug.charAt(0).toUpperCase() + gameSlug.slice(1);
  
  return generateMetadata({
    title: `${gameTitle} - Play Online Word Game | Wordly`,
    description: `Play ${gameTitle} online for free! A challenging word game where you guess the hidden word in 6 tries. Improve your vocabulary and puzzle-solving skills. Play now!`,
    keywords: [
      gameTitle.toLowerCase(), "word game", "puzzle", "wordle", "vocabulary",
      "brain game", "online game", "free game", "daily puzzle"
    ],
    canonical: `https://wordly.org/games/${gameSlug}`,
    ogImage: `/api/og?game=${gameSlug}`,
  });
}

export const homepageSEO = generateMetadata({
  title: "Wordly - Free Online Word Game | Play Daily Wordle Puzzles",
  description: "Play Wordly, the ultimate word guessing game! Guess hidden words in 6 tries. New daily puzzles, multiple difficulty levels (4-11 letters), and word variants. Free online game for vocabulary building and brain training.",
  keywords: [
    "wordly", "wordle", "word game", "daily puzzle", "vocabulary game",
    "brain training", "word guessing", "online puzzle", "free game",
    "word variants", "spelling game", "educational game"
  ],
  canonical: "https://wordly.org",
});
