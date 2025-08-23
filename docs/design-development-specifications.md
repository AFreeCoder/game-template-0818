# 小游戏网站设计与开发规范

## 📐 页面骨架结构（Hero → AdSlot-1 → VariantGrid → CopyBlock → LanguageList → AdSlot-2）

### 1. 🧭 导航栏设计（NavBar）

**信息架构（建议）**
- 左侧：Logo（点击回 /）
- 中/右侧：锚点按钮（按你的需求为最小集）
  - Popular Games → #popular-games
  - Variant Games → #variant-grid
- 可选增强（根据你的首页结构，建议加上这些锚点；变体页不存在的锚点会被自动隐藏）：
  - Tools → #game-tools
  - How to Play → #how-to-play
  - FAQ → #faq
  - Languages → #languages
- 实用增强（推荐但可后加）：
  - Search（站内搜索输入框或图标）
  - Theme Toggle（明暗色切换）
  - Daily Challenge / Leaderboard（如果你做了增长机制）

### 2. 首页（/）

**目标**：首屏即玩 + 快速分发到玩法/变体/合集页
**结构**：
- **NavBar**：
  - 保留锚点 Popular Games（#popular-games）、Variant Games（#variant-grid）、How to Play（#how-to-play）、FAQ（#faq）
  - 「条件渲染」，当页面无对应 section 时自动隐藏该锚点。
- **HeroSection**（首屏即玩）
  - 左：可互动的“主玩法 Demo/小游戏内嵌（<canvas> 或 <iframe>）”
  - 右：标题、要点卖点、CTA（Start / Daily Challenge）
- **AdSlot-1**（Hero 下方第一块广告，预留固定高来防 CLS）
- **PopularGamesGrid**(热门游戏 展示流向的游戏，跳转到其它网站或者游戏详情页)
  - 如果跳转其他网站，用 rel="nofollow"
  - Popular 卡片每行 4 个，更多用“展开”。
  - 网格布局（Grid, 3–4 列，响应式调整为 1 列 / 2 列 / 3 列）
    - 缩略图 / 图标区：顶部展示一张封面图或简化图标，图像比例大约 4:3 或 1:1，圆角处理，视觉统一。
    - 标题（游戏名）居中，字体加粗，清晰可读。
    - 副标题 / 简短描述，一句话，10–15 个词，介绍玩法核心，行高舒适，限制最多 2 行，超出部分省略。
    - 行动按钮（CTA），部统一是一个 圆角按钮（Play），正常状态白底 + 细边框，hover/active 状态填充背景色，部分卡片（如当前焦点游戏）按钮高亮填充绿色，表示主推。
  - 整张卡片 hover 时
    - 阴影或轻微浮起（box-shadow / transform）。光标变为 pointer。点击 Play 按钮 / 卡片，跳转到对应游戏详情页或外部站点。
  - 移动端：单列或双列卡片，按钮保持可点击区域 ≥44px。
  - SEO：卡片标题用 <h3>，描述用 <p>；按钮为 <a>（可加 rel="nofollow" 
- **GameDescription** (简要玩法介绍，100~150词)
- **AdSlot-2**
- **VariantGrid**（该游戏的变体）
  - 站内流转要 dofollow，帮助权重传递。
- **LanguageList**（语言列表）
- **AdSlot-3**
- **GameToolsSection** (衍生工具区，可放多个工具卡片)
- **AdSlot-4**
- **HowToPlay** (完整玩法规则/策略/步骤等)
- **FAQBlock** （大于等于 6 条）
- **AdSlot-5**
- **VoteSection** (用户投票/评分交互)
- **SocialLinks** (社交媒体链接)
- **footer** copyright | feedback | Privacy Policy

### 3.  游戏详情页（变体页） /games/[slug]

- **NavBar**
  - 保留锚点 Popular Games（#popular-games）、Variant Games（#variant-grid）、How to Play（#how-to-play）、FAQ（#faq）
  - 「条件渲染」，当页面无对应 section 时自动隐藏该锚点。
- **HeroSection**（首屏即玩：立即载入该游戏的默认模式）
- **AdSlot-1**
- **PopularGamesGrid**(热门游戏 展示流向的游戏)
- **GameDescription** (简要玩法介绍，120~150词)
- **VariantGrid**（该游戏的变体卡片）
- **AdSlot-2**
- **HowToPlay** (差异的玩法规则/策略/步骤等)
- **FAQBlock** （差异的 FAQ，大于等于 3 条）
- **VoteSection** (用户投票/评分交互)
- **SocialLinks** (社交媒体链接)
- **footer**

### APP Router 目录建议

```bash
app/
 ├─ layout.tsx                      # 全局 <html>、全局样式、单例脚本(如 adsbygoogle)
 ├─ page.tsx                        # 首页 (/)
 ├─ games/
 │   └─ [slug]/page.tsx             # 游戏详情（变体）页 (/games/[slug])
 ├─ (components)/
 │   ├─ navbar.tsx
 │   ├─ hero-section.tsx
 │   ├─ ad-slot.tsx
 │   ├─ popular-games-grid.tsx
 │   ├─ game-description.tsx
 │   ├─ variant-grid.tsx
 │   ├─ language-list.tsx
 │   ├─ game-tools-section.tsx
 │   ├─ how-to-play.tsx
 │   ├─ faq-block.tsx
 │   ├─ vote-section.tsx
 │   ├─ social-links.tsx
 │   ├─ breadcrumb.tsx              # 仅在详情页使用
 │   ├─ jsonld-item-list.tsx        # 首页 Popular 用
 │   └─ jsonld-game-faq-bc.tsx      # 详情页 @graph: Game+FAQPage+BreadcrumbList
 ├─ api/
 │   ├─ og/route.ts                 # 动态 OG 图
 │   ├─ vote/route.ts               # 评分/投票（或 leaderboard/route.ts）
 │   └─ challenge/route.ts          # （可选）每日挑战 seed
 ├─ sitemaps/
 │   └─ main.xml/route.ts           # 主页+详情页 sitemap（或按规模拆分）
 └─ robots.txt/route.ts             # Robots

```

## 开发规范

### 功能配置化

目标：同一套代码，按“站点/页面/区块”三级配置，决定显示/隐藏/顺序/文案/数据源。

- 配置优先级：defaults < site < route(page) < section < runtime(flag)
- 组件注册表：用一个 ComponentRegistry 按键名映射实际 React 组件，配置只写键名与 props。
- 运行时可开关：用 feature flag（env / cookie / query）在不发版的情况下切换区块。

```ts
// /config/site-config.ts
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
  siteId: string;                 // 多站点标识
  theme: 'A'|'B'|'C'|'D'|'E';     // 选用你的 UI 方案
  i18n: { default: 'en'; locales: string[] };
  flags: Record<string, boolean>; // feature flags
  pages: PageConfig[];
};

// 示例：首页/详情页按配置控制区块
export const siteConfig: SiteConfig = {
  siteId: 'word-games',
  theme: 'A',
  i18n: { default: 'en', locales: ['en','es','fr'] },
  flags: { enableTools: true, enableVote: true },
  pages: [
    {
      path: '/',
      sections: [
        { key: 'Hero', visible: true, props: { ctaPrimary: 'Play Now' } },
        { key: 'Ad', props: { slotId: 'AD-1' } },
        { key: 'PopularGames', visible: true, props: { max: 8 } },
        { key: 'GameDesc', props: { words: 140 } },
        { key: 'Ad', props: { slotId: 'AD-2' } },
        { key: 'VariantGrid', visible: true },
        { key: 'Languages', visible: true },
        { key: 'Ad', props: { slotId: 'AD-3' } },
        { key: 'Tools', visible: true },
        { key: 'Ad', props: { slotId: 'AD-4' } },
        { key: 'HowToPlay', visible: true },
        { key: 'FAQ', visible: true, props: { min: 6 } },
        { key: 'Ad', props: { slotId: 'AD-5' } },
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
```

```tsx
// /app/_layout/renderer.tsx
import * as R from '@/components/registry';
export function PageRenderer({ sections }: { sections: SectionConfig[] }) {
  return (
    <>
      {sections.filter(s => s.visible ?? true).map((s, i) => {
        const Cmp = R.registry[s.key];
        return <Cmp key={`${s.key}-${i}`} {...(s.props||{})} />;
      })}
    </>
  );
}
```

### 主题配置化

目标：
用 CSS 变量 承载 Design Tokens（颜色、字体、圆角、阴影、间距…）。
- Tailwind 通过 theme.extend.colors 引用这些变量，保留 Tailwind 的原子化体验。
- 主题切换=切换 <html data-theme="A">（或 .theme-a） → 全站换肤。
- 与你的 siteConfig.theme 打通：站点级选择 A/B/C/D/E。

#### 1. Tailwind 配置（引用 CSS 变量做颜色）

tailwind.config.ts
```ts
import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class', '[data-mode="dark"]'], // 可选：独立控制“深色模式”
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // 主品牌色与语义色，使用HSL变量，兼容 Tailwind 的 opacity 工具
        brand: {
          DEFAULT: 'hsl(var(--brand))',
          foreground: 'hsl(var(--brand-foreground))',
        },
        bg: 'hsl(var(--bg))',
        card: 'hsl(var(--card))',
        text: 'hsl(var(--text))',
        muted: 'hsl(var(--muted))',
        border: 'hsl(var(--border))',
        success: 'hsl(var(--success))',
        warning: 'hsl(var(--warning))',
        danger:  'hsl(var(--danger))',
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        // 用 tokens 驱动圆角
        'sm': 'var(--radius-sm)',
        DEFAULT: 'var(--radius-md)',
        'lg': 'var(--radius-lg)',
        'xl': 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        'pill': '999px'
      },
      boxShadow: {
        // 统一阴影风格
        card: 'var(--shadow-card)',
        hover: 'var(--shadow-hover)'
      }
    }
  },
  plugins: []
};
export default config;
```

#### 2. 定义 Design Tokens（多主题）

app/globals.css

```ts
/* 基础：默认主题（x-default），使用 HSL 便于带透明度的颜色合成 */
:root {
  /* colors: H S L / 示例 h s% l% */
  --brand: 217 91% 60%;
  --brand-foreground: 0 0% 100%;
  --bg: 210 20% 99%;
  --card: 0 0% 100%;
  --text: 222 47% 11%;
  --muted: 220 14% 96%;
  --border: 220 13% 91%;
  --success: 142 71% 45%;
  --warning: 28 92% 50%;
  --danger: 0 84% 60%;

  /* typography */
  --font-heading: Inter;
  --font-body: Roboto;

  /* radius */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-xl: 18px;
  --radius-2xl: 24px;

  /* shadows */
  --shadow-card: 0 6px 24px rgba(0,0,0,.06);
  --shadow-hover: 0 10px 32px rgba(0,0,0,.10);
}

/* 主题 A：清新简洁（蓝） */
html[data-theme="A"] {
  --brand: 217 91% 60%; /* #2563eb */
  --bg: 210 20% 99%;
  --card: 0 0% 100%;
  --text: 222 47% 11%;
  --font-heading: Inter;
  --font-body: Roboto;
  --radius-md: 12px;
}

/* 主题 B：活力橙（圆润） */
html[data-theme="B"] {
  --brand: 24 95% 53%; /* #f97316 */
  --bg: 33 100% 97%;
  --card: 0 0% 100%;
  --text: 24 9% 12%;
  --font-heading: Nunito;
  --font-body: "Open Sans";
  --radius-md: 16px; /* 更圆润 */
}

/* 主题 C：优雅深紫（深色基调） */
html[data-theme="C"] {
  --brand: 273 83% 58%; /* #9333ea */
  --bg: 222 47% 7%;    /* 深色背景 */
  --card: 222 47% 9%;
  --text: 210 40% 96%;
  --muted: 220 14% 20%;
  --border: 220 13% 25%;
  --font-heading: Lora;
  --font-body: Inter;
  --radius-md: 10px;
}

/* 主题 D：轻盈绿（儿童向） */
html[data-theme="D"] {
  --brand: 142 71% 45%; /* #22c55e */
  --bg: 146 64% 97%;
  --card: 0 0% 100%;
  --text: 150 10% 15%;
  --font-heading: "Baloo 2";
  --font-body: Quicksand;
  --radius-md: 20px;
}

/* 主题 E：极简青（工具型） */
html[data-theme="E"] {
  --brand: 199 89% 48%; /* #0ea5e9 */
  --bg: 210 20% 99%;
  --card: 0 0% 100%;
  --text: 222 47% 11%;
  --font-heading: Poppins;
  --font-body: "Source Sans Pro";
  --radius-md: 12px;
}

/* 可选：深色模式覆盖（与主题并存） */
html[data-mode="dark"] {
  --bg: 222 47% 7%;
  --card: 222 47% 9%;
  --text: 210 40% 96%;
  --border: 220 13% 25%;
}
```

#### 3. 主题选择（与站点配置打通）

config/site-config.ts

```ts
export type ThemeKey = 'A'|'B'|'C'|'D'|'E';
export const siteConfig = {
  siteId: 'word-games',
  theme: 'A' as ThemeKey,
  // ...
};
```

app/layout.tsx

```tsx
import './globals.css';
import { siteConfig } from '@/config/site-config';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // 可根据 cookie/localStorage/URL 覆盖主题，支持运行时切换
  const theme = siteConfig.theme; // 或从 headers/cookies 中读取
  return (
    <html lang="en" data-theme={theme}>
      <body className="bg-bg text-text font-body">{children}</body>
    </html>
  );
}
```

运行时切换（可选）

```tsx
'use client';
export function ThemeToggleBar() {
  const apply = (key: 'A'|'B'|'C'|'D'|'E') => {
    document.documentElement.setAttribute('data-theme', key);
    localStorage.setItem('theme', key);
  };
  return (
    <div className="fixed bottom-3 right-3 rounded-xl bg-card shadow-card p-2 flex gap-2">
      {(['A','B','C','D','E'] as const).map(k=>(
        <button key={k} onClick={()=>apply(k)} className="px-2 py-1 rounded bg-brand/10 hover:bg-brand/20">
          {k}
        </button>
      ))}
    </div>
  );
}
```

### 4. 在组件里使用（按钮 & 卡片示例）

components/ui/button.tsx

```tsx
export function Button({ children, className = '', ...rest }: any) {
  return (
    <button
      className={[
        'inline-flex items-center justify-center gap-2',
        'px-4 py-2 rounded',         // 圆角由 tokens 控制
        'bg-brand text-brand-foreground',
        'shadow-card hover:shadow-hover',
        'transition active:translate-y-[1px]',
        className
      ].join(' ')}
      {...rest}
    >
      {children}
    </button>
  );
}
```

components/ui/card.tsx

```tsx
export function Card({ children, className='' }: any) {
  return (
    <div className={[
      'rounded',                   // 实际半径由 tokens 决定
      'bg-card text-text shadow-card',
      'border border-border',
      className
    ].join(' ')}>
      {children}
    </div>
  );
}
```

#### 5 将“方案 A–E”映射到主题

- 方案 A（清新蓝）→ data-theme="A"（Inter/Roboto、蓝色、rounded-md）。
- 方案 B（活力橙）→ data-theme="B"（Nunito/Open Sans、橙色、更大圆角）。
- 方案 C（优雅深紫）→ data-theme="C"（Lora/Inter、深色基调）。
- 方案 D（轻盈绿）→ data-theme="D"（Baloo2/Quicksand、超大圆角）。
- 方案 E（极简青）→ data-theme="E"（Poppins/Source Sans Pro、极简）。

只要切换 data-theme 值，按钮、卡片、导航、网格 hover 效果都会跟着变。

#### 6. 如何与 Tailwind 原生色系共存？

你已经在 extend.colors.brand 里挂了 tokens，用 text-brand / bg-brand 即可；也可继续用原生 bg-blue-500 等。建议在业务主 UI 用 tokens，局部工具/调试随用原生色。


## 🧩 关键组件清单（职责与接口）

> 下列为职责 + 关键 props，便于类型约束与协作。

### NavBar

• 左 Logo 回 /；右侧锚点按钮（Popular / Variant / HowToPlay / FAQ）。
• 条件渲染：页面未出现对应 id 时自动隐藏该入口。
• Scroll-Spy 高亮；scroll-mt-16 配合粘性导航。

### HeroSection

- 首屏即玩：<canvas> 或 <iframe>；SSR 输出壳体、CSR 懒加载引擎。
- Props: { title, subtitle, ctaPrimary, gameEmbed, variantMeta? }.
- 移动端全屏适配

### AdSlot

- 固定高占位，懒加载，单例 adsbygoogle.js 注入。
- Props: { id, layout: 'fixed'|'responsive', width?, height?, eager? }.

### PopularGamesGrid

- 「热门游戏」卡片网格（1/2/3 列响应式）。
- 跳转路径
  - 可跳转外站或站内其他站群；外链默认 rel="nofollow"
  - 可跳转游戏详情页面
- 配套组件：JsonLdItemList（见 SEO 规范）。


### GameDescription

• 首页：100–150 词；详情页：建议 120–150 词（突出变体差异）。
• 支持插入 1 张示例截图（含 alt）。

### VariantGrid

- 同玩法变体卡片；可筛选（字母数/难度/主题）；站内 dofollow 内链。

### LanguageList

- 显示可用语言与当前语言高亮；与 hreflang 数据同源。

### GameToolsSection

- 衍生工具卡（词典、提示器、练习器…）；各卡片单独埋点。

### HowToPlay

• 首页：完整规则/策略；
• 详情页：差异化规则（避免重复），并链接到首页 #how-to-play 完整版。

### FAQBlock

• 首页：≥6 条通用 FAQ；
• 详情页：≥3 条与变体强相关的 FAQ；
• 组件内部同步输出 FAQ JSON-LD（仅在当前页）。

### VoteSection

- 评分/喜欢/难度投票；显示聚合结果；限频与反刷。

### SocialLinks

- X/Reddit/Discord/FB；集成 navigator.share；链接携带 ref；对接 /api/og 动态图。

### Breadcrumb（仅详情页）

- UI 面包屑 + JSON-LD BreadcrumbList 同源数据。

## 🔍 SEO 规范

### 1. 基础 Meta 约束

- Title
  - 首页：{Brand} – Play {Core Game} & Popular Variants Online（≤60 字符）
  - 详情页：{Game} – {Variant Name} | Play Free Online（≤60 字符）
- Description
  - 首页 ~160 字；详情页 ~150 字，突出变体差异/每日挑战/零门槛。
- Canonical
  - /（首页）；/games/[slug]（详情/变体页）。
  - 切勿让不同变体互相 canonical。
- Open Graph / Twitter
  - og:title/description/image 统一由 /api/og 动态生成（图上叠加“6 Letters • Hard”等变体徽章）。


### 2. 结构化数据（JSON-LD）

#### 首页：ItemList（Popular 列表），不使用 BreadcrumbList

```html
<script type="application/ld+json">
{
  "@context":"https://schema.org",
  "@type":"ItemList",
  "name":"Popular Games",
  "itemListElement":[
    {"@type":"ListItem","position":1,"item":{"@type":"Game","name":"Wordle – Classic","url":"https://example.com/games/wordle"}},
    {"@type":"ListItem","position":2,"item":{"@type":"WebPage","name":"External Game A","url":"https://othersite.com/game-a"}}
  ]
}
</script>
```

#### 详情（变体）页：单页 @graph 输出 Game + FAQPage + BreadcrumbList

```html
<script type="application/ld+json">
{
 "@context":"https://schema.org",
 "@graph":[
  {
    "@type":"Game",
    "@id":"https://example.com/games/wordle-6-letters-hard#game",
    "name":"Wordle – 6-Letter Hard",
    "applicationCategory":"BrowserGame",
    "genre":["Word","Puzzle"],
    "url":"https://example.com/games/wordle-6-letters-hard",
    "inLanguage":"en",
    "description":"Play Wordle's 6-letter hard mode with stricter clue rules, daily challenge and leaderboards.",
    "image":"https://example.com/api/og?slug=wordle-6-letters-hard",
    "offers":{"@type":"Offer","price":"0","priceCurrency":"USD","availability":"https://schema.org/InStock"}
  },
  {
    "@type":"FAQPage",
    "@id":"https://example.com/games/wordle-6-letters-hard#faq",
    "mainEntity":[
      {"@type":"Question","name":"How is hard mode different?","acceptedAnswer":{"@type":"Answer","text":"Hard mode enforces previous clue constraints and uses 6-letter words."}},
      {"@type":"Question","name":"Is there a daily challenge?","acceptedAnswer":{"@type":"Answer","text":"Yes, a UTC daily seed unlocks each day with a global leaderboard."}}
    ]
  },
  {
    "@type":"BreadcrumbList",
    "@id":"https://example.com/games/wordle-6-letters-hard#breadcrumb",
    "itemListElement":[
      {"@type":"ListItem","position":1,"name":"Home","item":"https://example.com/"},
      {"@type":"ListItem","position":2,"name":"Word Games","item":"https://example.com/catalog/theme/word"},
      {"@type":"ListItem","position":3,"name":"Wordle","item":"https://example.com/games/wordle"},
      {"@type":"ListItem","position":4,"name":"6-Letter Hard","item":"https://example.com/games/wordle-6-letters-hard"}
    ]
  }
 ]}
</script>
```

### 内容阈值

- 首页：整体 ≥ 1200 词（含 HowToPlay、FAQ）。
- 详情页：整体 ≥ 600–800 词；描述 120–150 词；FAQ ≥3 条（70–100 词/条）；至少 1 张示例截图（含 alt）。

### 内链策略

- Popular 外链：rel="nofollow"
- Variant 内链：dofollow；详情页之间建议“环形互链”（同 letters/难度/主题互通）。
- 首页 → 详情页：在 Popular/Variant 两区都给足入口，提升抓取与分发。

## 🌍 多语言与路由

### 1. URL 结构

- 采用 语言前缀子路径：/{lang}/...（英语为默认同时提供 x-default）
  - 英文：/en/games/wordle/6-letters-hard
  - 西语：/es/games/wordle/6-letras-dificil

### 2. hreflang 输出（每个可索引页）

```html
<link rel="alternate" hreflang="x-default" href="https://example.com/en/games/wordle-6-letters-hard" />
<link rel="alternate" hreflang="en" href="https://example.com/en/games/wordle-6-letters-hard" />
<link rel="alternate" hreflang="es" href="https://example.com/es/games/wordle-6-letras-dificil" />
<link rel="alternate" hreflang="fr" href="https://example.com/fr/games/wordle-6-lettres-difficile" />
```

### 3. slug 命名（固定字段顺序，避免重复与歧义）

- 详情页若囊括“具体变体”，建议规范化：{game}-{letters}-letters[-{difficulty}][-{theme}]
  - 例：wordle-6-letters-hard、wordle-5-letters-speed-90s

### 4. 翻译策略

- UI 字串用 i18n（next-intl 等）。
- 玩法文案/FAQ 使用独立 MDX 文件（不同语言独立维护，独立 URL，避免机翻痕迹）。

## 💰 广告位布局建议（尺寸、加载策略、CLS 约束）

### 首页（5 块）

- AdSlot-1（Hero 下：970×250/728×90；移动 320×100）
- AdSlot-2（GameDescription 下：336×280/300×250）
- AdSlot-3（LanguageList 下：728×90/320×100）
- AdSlot-4（GameToolsSection 下：300×250）
- AdSlot-5（FAQ 下：728×90/320×100）

### 详情页（2 块）

- AdSlot-1（Hero 下）
- AdSlot-2（VariantGrid 下或 HowToPlay 上方，择一）

### 实现要点

- 固定高占位：SSR 即输出容器 min-height，避免 CLS。
- 单例脚本：adsbygoogle.js 仅注入一次（afterInteractive）。
- 广告密度：每屏 ≤1 块；可视区域广告占比 < 30%。
- Popular 区：不要插广告，保持内容纯净，避免误点。
- 懒加载：除首屏附近，均在 IntersectionObserver 进入阈值后再 adsbygoogle.push({})。
- 首屏优先游戏：游戏引擎优先级 > 广告；广告延迟到 requestIdleCallback 或 setTimeout。
- 禁止布局抖动：不要使用 data-ad-format="fluid" 造成动态高度；尽量使用定高。

## 🎯 增长机制设计（高停留）

- VoteSection：评分/喜欢/难度，显示聚合值；可输出 AggregateRating（确定有足够数据再上）。
- Social 分享：navigator.share + /api/og 动态生成分享图（含变体标签/成绩摘要）。
- Daily Challenge（可选）：seed=YYYYMMDD，入口放在 Hero/HowToPlay；榜单周更。
- GameToolsSection：高互动工具（词典、提示器、练习），提升停留与回访；每卡片独立埋点。

## ✅ 页面质量守则（支撑 Programmatic SEO）

- 禁止空壳页：每个游戏页/变体页至少包含：
  - 规则概述 ≥ 150 词
  - 玩法差异/策略 ≥ 200 词（变体页重点差异）
  - FAQ ≥ 6 条，且与页面可见文案一致
  - 示例题/截图 ≥ 1 个
- 独特价值：详情页必须写清“差在哪、适合谁、示例对局/题目”。

## 合规与统计

- 🛡️ GDPR合规的隐私政策和服务条款
- 🍪 Cookie同意横幅（可配置）
- 📈 支持 Google Analytics 网站统计