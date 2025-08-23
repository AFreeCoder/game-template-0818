import { brandConfig } from './brand-config';

// SEO相关配置
export interface SEOConfig {
  defaultTitle: string;
  titleTemplate: string;
  defaultDescription: string;
  keywords: string[];
  robots: string;
  openGraph: {
    type: string;
    siteName: string;
    locale: string;
    imageWidth: string;
    imageHeight: string;
  };
  twitter: {
    card: string;
  };
  structuredData: {
    organizationLogo: string;
    contactUrl: string;
  };
}

export const seoConfig: SEOConfig = {
  defaultTitle: `${brandConfig.siteName} - Free Online Word Game`,
  titleTemplate: `%s | ${brandConfig.siteName}`,
  defaultDescription: "Play Wordly, the free online word guessing game! Guess the hidden word in 6 tries. New puzzle daily. Play Wordle variants with 4-11 letters. Improve your vocabulary and have fun!",
  
  keywords: [
    "wordly", "wordle", "word game", "puzzle", "vocabulary", "daily puzzle",
    "brain training", "word guessing", "online puzzle", "free game",
    "word variants", "spelling game", "educational game"
  ],
  
  robots: "index,follow",
  
  openGraph: {
    type: "website",
    siteName: brandConfig.siteName,
    locale: "en_US",
    imageWidth: "1200",
    imageHeight: "630"
  },
  
  twitter: {
    card: "summary_large_image"
  },
  
  structuredData: {
    organizationLogo: `${brandConfig.baseUrl}/logo.png`,
    contactUrl: `${brandConfig.baseUrl}/contact`
  }
};
