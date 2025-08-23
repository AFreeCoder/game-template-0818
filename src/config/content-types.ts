// 内容配置类型定义

export interface GameItem {
  name: string;
  icon: string;
  description: string;
  slug?: string;
  isExternal?: boolean;
  url?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface LanguageItem {
  name: string;
  flag: string;
  code: string;
  url?: string;
}

export interface VariantItem {
  number: number;
  label: string;
  slug?: string;
}

export interface ToolItem {
  title: string;
  description: string;
  icon: string;
  url?: string;
  buttonText: string;
}

export interface HeroContent {
  logoAlt: string;
  languageCode: string;
  gameBoardDescription: string;
  keyboardDescription: string;
}

export interface WordFinderContent {
  title: string;
  description: string;
  buttonText: string;
  icon: string;
}

export interface GameDescContent {
  title: string;
  description: string;
  highlightTerms: string[];
}

export interface HowToPlayContent {
  title: string;
  description: string;
  exampleWord: string[];
  examples: Array<{
    letter: string;
    status: 'correct' | 'present' | 'absent';
    description: string;
  }>;
  colorExplanations: Array<{
    type: 'correct' | 'present' | 'absent';
    description: string;
  }>;
}

export interface VoteContent {
  title: string;
  ratingValue: number;
  maxRating: number;
  totalVotes: number;
  submitButtonText: string;
  reviewButtonText: string;
  ratingLabels: string[];
}

export interface SocialContent {
  title: string;
  platforms: Array<{
    name: string;
    buttonText: string;
    color: string;
  }>;
}

export interface ContentConfig {
  hero: HeroContent;
  wordFinder: WordFinderContent;
  popularGames: {
    title: string;
    games: GameItem[];
  };
  gameDesc: GameDescContent;
  variants: {
    title: string;
    subtitle: string;
    items: VariantItem[];
  };
  languages: {
    title: string;
    subtitle: string;
    items: LanguageItem[];
  };
  tools: {
    title: string;
    items: ToolItem[];
  };
  howToPlay: HowToPlayContent;
  faq: {
    title: string;
    items: FAQItem[];
  };
  vote: VoteContent;
  social: SocialContent;
}

// 游戏页面专用内容配置
export interface GamePageContent {
  hero: HeroContent & {
    gameTitle?: string;
    customDescription?: string;
  };
  gameDesc: GameDescContent & {
    gameSpecificRules?: string[];
  };
  faq: {
    title: string;
    items: FAQItem[];
  };
  variants: {
    title: string;
    subtitle: string;
    items: VariantItem[];
  };
  howToPlay: HowToPlayContent;
  vote: VoteContent;
  social: SocialContent;
}
