export type SectionKey =
  | 'Hero' | 'PopularGames' | 'GameDesc' | 'VariantGrid'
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
        // 按规范顺序：Hero → AdSlot-1 → PopularGames → GameDesc → AdSlot-2 → VariantGrid → Languages → AdSlot-3 → Tools → AdSlot-4 → HowToPlay → FAQ → AdSlot-5 → Vote → Social
        { key: 'Hero', visible: true, props: { ctaPrimary: 'Play Now', useContent: 'hero' } },
        { key: 'Ad', props: { slotId: 'AD-1', size: 'leaderboard' } }, // Hero下：970×250/728×90
        { key: 'PopularGames', visible: true, props: { max: 32, useContent: 'popularGames' } },
        { key: 'GameDesc', props: { words: 140, useContent: 'gameDesc' } },
        { key: 'Ad', props: { slotId: 'AD-2', size: 'rectangle' } }, // GameDescription下：336×280/300×250
        { key: 'VariantGrid', visible: true, props: { useContent: 'variants' } },
        { key: 'Languages', visible: true },
        { key: 'Ad', props: { slotId: 'AD-3', size: 'leaderboard' } }, // LanguageList下：728×90/320×100
        { key: 'Tools', visible: true, props: { useContent: 'tools' } },
        { key: 'Ad', props: { slotId: 'AD-4', size: 'rectangle' } }, // GameToolsSection下：300×250
        { key: 'HowToPlay', visible: true },
        { key: 'FAQ', visible: true, props: { min: 6 } }, // 规范要求首页≥6条FAQ
        { key: 'Ad', props: { slotId: 'AD-5', size: 'leaderboard' } }, // FAQ下：728×90/320×100
        { key: 'Vote' }, 
        { key: 'Social' }
      ]
    },
    {
      path: `/games/[slug]`,
      sections: [
        // 按规范顺序：Hero → AdSlot-1 → PopularGames → GameDesc → VariantGrid → AdSlot-2 → HowToPlay → FAQ → Vote → Social
        { key: 'Hero', visible: true, props: { ctaPrimary: 'Play Now', useContent: 'hero' } },
        { key: 'Ad', props: { slotId: 'GAME-AD-1', size: 'rectangle' } }, // Hero下
        { key: 'PopularGames', visible: true, props: { max: 6, useContent: 'popularGames' } },
        { key: 'GameDesc', props: { words: 120, useContent: 'gameDesc' } }, // 详情页推荐120-150词
        { key: 'VariantGrid', visible: true, props: { useContent: 'variants' } },
        { key: 'Ad', props: { slotId: 'GAME-AD-2', size: 'banner' } }, // VariantGrid下或HowToPlay上方
        { key: 'HowToPlay', visible: true, props: { useContent: 'howToPlay' } },
        { key: 'FAQ', visible: true, props: { min: 3, useContent: 'faq' } }, // 规范要求详情页≥3条FAQ
        { key: 'Vote' }, 
        { key: 'Social' }
      ]
    }
  ]
};


