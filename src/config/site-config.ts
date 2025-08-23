export type SectionKey =
  | 'Hero' | 'WordFinder' | 'PopularGames' | 'GameDesc' | 'VariantGrid'
  | 'Languages' | 'Tools' | 'HowToPlay' | 'FAQ' | 'Vote' | 'Social' | 'Ad';

export type SectionConfig = {
  key: SectionKey;
  visible?: boolean;
  props?: Record<string, any>;
};

export type PageConfig = {
  path: '/' | `/games/${string}`;
  sections: SectionConfig[];  // 顺序即渲染顺序
};

export type SiteConfig = {
  siteId: string;
  theme: 'A'|'B'|'C'|'D'|'E';
  i18n: { default: 'en', locales: string[] };
  flags: Record<string, boolean>;
  pages: PageConfig[];
};

export const siteConfig: SiteConfig = {
  siteId: 'word-games',
  theme: 'A',
  i18n: { default: 'en', locales: ['en','es','fr'] },
  flags: { enableTools: true, enableVote: true },
  pages: [
    {
      path: '/',
      sections: [
        { key: 'Hero', visible: true, props: { ctaPrimary: 'Play Now', useContent: 'hero' } },
        { key: 'WordFinder', visible: true, props: { useContent: 'wordFinder' } },
        { key: 'Ad', props: { slotId: 'AD-1', size: 'rectangle' } },
        { key: 'PopularGames', visible: true, props: { max: 32, useContent: 'popularGames' } },
        { key: 'GameDesc', props: { words: 140, useContent: 'gameDesc' } },
        { key: 'VariantGrid', visible: true, props: { useContent: 'variants' } },
        { key: 'Languages', visible: true },
        { key: 'Ad', props: { slotId: 'AD-2', size: 'leaderboard' } },
        { key: 'Tools', visible: true },
        { key: 'HowToPlay', visible: true },
        { key: 'FAQ', visible: true, props: { min: 11 } },
        { key: 'Ad', props: { slotId: 'AD-3', size: 'banner' } },
        { key: 'Vote' }, { key: 'Social' }
      ]
    },
    {
      path: `/games/[slug]`,
      sections: [
        { key: 'Hero', visible: true },
        { key: 'Ad', props: { slotId: 'AD-1' } },
        { key: 'PopularGames', props: { max: 6 } },
        { key: 'GameDesc', props: { words: 130 } },
        { key: 'VariantGrid', visible: true },
        { key: 'Ad', props: { slotId: 'AD-2' } },
        { key: 'HowToPlay', visible: true, props: { variantOnly: true } },
        { key: 'FAQ', visible: true, props: { min: 3, variantOnly: true } },
        { key: 'Vote' }, { key: 'Social' }
      ]
    }
  ]
};


