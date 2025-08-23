## 小游戏网站落地实施计划（基于《设计与开发规范》）

### 范围与目标

- **范围**: 站点首页 `/` 与详情（变体）页 `/games/[slug]`，配套组件、主题系统、基础 SEO、广告位、增长与 API。
- **目标**: 按规范先搭建可运行的 MVP（最小可用版本），再逐步补齐 SEO/广告/多语言/增长，最后做性能与质量优化，满足 Programmatic SEO 与长留时长要求。

### 里程碑与阶段划分

#### 里程碑 0：项目初始化与基础设施（Day 1–2）

- 初始化 Next.js（App Router）+ TypeScript + ESLint/Prettier + TailwindCSS。
- 目录搭建（遵循规范建议）：
  - `app/layout.tsx`、`app/page.tsx`、`app/games/[slug]/page.tsx`
  - `app/api/og/route.ts`、`app/api/vote/route.ts`、`app/api/challenge/route.ts`（占位）
  - `app/sitemaps/main.xml/route.ts`、`app/robots.txt/route.ts`（占位）
  - `app/(components)/*`（根据规范的组件清单分文件）
- 设计令牌与主题：
  - `tailwind.config.ts` 引入 tokens（`extend.colors.brand` 等）。
  - `app/globals.css` 定义 A–E 五套主题 + 可选深色模式 tokens。
  - `app/layout.tsx` 读取 `siteConfig.theme`，渲染 `data-theme`；提供 `ThemeToggleBar`（可选）。
- 配置化渲染：
  - `config/site-config.ts`：`SiteConfig`/`PageConfig`/`SectionConfig` 类型与示例配置。
  - 组件注册表与 `PageRenderer`，按 `sections` 顺序渲染，支持 `visible` 与 `props`。

验收：页面能跑起；切换主题生效；PageRenderer 可根据配置显示/隐藏区块。

#### 里程碑 1：核心组件 MVP（Day 3–5）

- 实现 MVP 组件（界面与基本交互，数据可先用 mock）：
  - `NavBar`（锚点、条件渲染、scroll-mt 与高亮占位）
  - `HeroSection`（可放 `<iframe>`/`<canvas>` 壳体，CSR 懒加载占位）
  - `AdSlot`（定高、懒加载、单例脚本占位，不接入真实广告）
  - `PopularGamesGrid`（网格/hover/CTA，支持外链 `rel="nofollow"`）
  - `GameDescription`（字数控制与单图占位）
  - `VariantGrid`（本地内链网格，支持 dofollow）
  - `LanguageList`（高亮当前语言，结构留空）
  - `HowToPlay`、`FAQBlock`（结构、折叠/展开）
  - `VoteSection`（UI 与本地状态聚合占位）
  - `SocialLinks`（链接与 `navigator.share` 占位）
  - 详情页专用 `Breadcrumb`
- SEO JSON-LD 组件：
  - `jsonld-item-list.tsx`（首页 Popular 列表）
  - `jsonld-game-faq-bc.tsx`（详情页 `@graph`：Game + FAQPage + BreadcrumbList）

验收：`/` 与 `/games/demo` 通过配置渲染完整页面骨架；JSON-LD 正常输出。

#### 里程碑 2：页面与路由打通（Day 6–7）

- 首页 `/`：根据 `siteConfig.pages` 拼装 Hero → Ad → Popular → Desc → Ad → Variant → Languages → 其余区块。
- 详情页 `/games/[slug]`：加载默认变体；复用大多数组件；增 `Breadcrumb`、差异化 `HowToPlay` 与 `FAQ`。
- 初步内容灌入：
  - 首页总词数 ≥1200（含 HowToPlay/FAQ）。
  - 详情页总词数 ≥600–800；描述 120–150 词；FAQ ≥3 条；至少 1 张示例图（alt 完整）。

验收：两条主路由均可运行并满足基础内容阈值（可先使用示例文案与占位图）。

#### 里程碑 3：SEO 基础与站点文件（Day 8–9）

- 基础 Meta：Title/Description/Canonical，Open Graph（统一走 `/api/og`）。
- hreflang：基于 `siteConfig.i18n.locales` 自动输出 `<link rel="alternate" hreflang=...>`。
- `sitemaps/main.xml`：首页与已知详情页；规模增大后再拆分。
- `robots.txt`：允许抓取主路由，屏蔽无关路径。

验收：验证页面源代码含 canonical/hreflang/OG；Sitemap 与 Robots 路由可访问。

#### 里程碑 4：合规与统计（GDPR/Cookie/GA）（Day 10–11）

- 法务页：
  - `app/privacy/page.tsx` 与 `app/terms/page.tsx`（英文默认，支持 i18n 扩展）。
  - Footer 暴露 `Privacy Policy` 与 `Terms` 链接；从 `siteConfig` 可切换可见性。
- Cookie 同意横幅（可配置）：
  - 类别：必要 / 分析（Analytics）/ 广告（Ads）。默认仅开启必要；欧盟地区强制弹出。
  - 同意状态持久化（Cookie 或 localStorage），提供撤回入口；同意前不加载 GA/广告脚本。
  - 同意门控：对接 GA 与广告脚本的加载逻辑（含首屏延迟策略）。
- Google Analytics（GA4）：
  - 仅在获得 Analytics 同意后加载；开启 `anonymize_ip`；可选关闭广告个性化。
  - 埋点：游戏开始、变体点击、投票提交、分享点击、FAQ 展开等关键事件。

验收：隐私/条款页可访问；Cookie 横幅可配置且门控脚本；GA 在同意后生效并能接收事件。

#### 里程碑 5：广告位接入与 CLS 保护（Day 12–13）

- 单例脚本 `adsbygoogle.js`（`afterInteractive`）；首屏广告延迟到 `requestIdleCallback` 或 `setTimeout`。
- `AdSlot`：固定高、懒加载、可视区每屏 ≤1 块；Popular 区不插广告。
- 禁用动态高度（避免 `data-ad-format="fluid"`），确保无布局抖动。

验收：广告容器 SSR 即定高；滚动加载无明显 CLS；密度与位置符合规范。

#### 里程碑 6：增长与 API（Day 14–16）

- `/api/og`：动态图生成（含变体徽章/标签），用于 OG 与分享。
- `/api/vote`：评分/喜欢/难度投票；限频与反刷（基础：IP+UA+Cookie）；前端聚合值显示。
- `/api/challenge`（可选）：每日挑战 `seed=YYYYMMDD`；前端入口（Hero/HowToPlay）。
- `SocialLinks`：带 ref 的分享参数；集成 `navigator.share`。

验收：投票可提交并回显；OG 图 URL 有效；Daily Challenge 可生成/读取当日 seed。

#### 里程碑 7：多语言与内容工程（Day 17–19）

- 路由前缀：`/{lang}/...`；英文为默认且提供 `x-default`。
- i18n：UI 文案整合到 i18n 库（如 `next-intl`）。
- 玩法文案/FAQ：独立 MDX（按语言维护，独立 URL），避免机翻痕迹。

验收：至少 2 种语言打通（如 `en`/`es`）；hreflang 对应关系正确；多语言页面可切换。

#### 里程碑 8：性能、体验与质量（Day 20–22）

- 性能：
  - 游戏引擎 CSR 懒加载与分包；图片优化（`next/image`）；路由预取。
  - 关键路径资源优先级与缓存控制（fonts、OG、JSON-LD）。
  - CLS/LCP/INP 预算与监测，核心指标 > Lighthouse 90。
- 体验：
  - 键鼠/触屏可用性；响应式（1/2/3/4 列）；可访问性（语义标签、alt、aria）。
- 质量：单元测试（组件与 hooks）、e2e（主流程），CI 校验。

验收：性能指标达标；关键路径 e2e 通过；无严重无障碍问题。

### 上线所需的最小能力（Must-have）

- App Router 目录、配置化渲染与主题切换。
- 首页与详情页的完整骨架与主要组件（含 JSON-LD）。
- 基础 SEO（Title/Desc/Canonical/OG）、Sitemap、Robots、hreflang（至少英文）。
- 广告位容器与 CLS 保护（可先不开真实广告）。
- 增长基础：分享与动态 OG；投票接口可用（限频基础版）。
- 合规与统计：隐私政策与服务条款页；Cookie 同意横幅；GA4 在同意后加载、匿名化 IP。

### 次优先（Nice-to-have）

- Daily Challenge 与榜单（周更）。
- 多语言站点（≥2 种语言）与对应内容工程（MDX）。
- Tools 工具区的 1–2 个高互动工具卡（词典/提示器/练习器）。

### 后续优化（Post-launch）

- 广告收益优化：填充率/瀑布、密度动态控制、分端策略。
- Programmatic SEO：批量详情页构建与环形互链策略完善。
- 评分聚合与 `AggregateRating` 上线（有足够数据后）。
- 可观测性：Sentry/日志与前端 RUM；A/B 试验与 Feature Flags。
- 合规深化：多地区合规策略与 CMP 接入、同意日志留存、数据最小化审计。

### 关键设计与实现要点清单

- **配置优先级**：`defaults < site < route(page) < section < runtime(flag)`。
- **注册表渲染**：`SectionKey → 组件`，`visible` + `props` 控制开关与数据。
- **主题切换**：`data-theme=A–E` 驱动 CSS 变量；Tailwind 仅引用 tokens。
- **广告位**：SSR 定高、懒加载；每屏 ≤1 块；首屏延迟；Popular 区禁插。
- **SEO JSON-LD**：
  - 首页：`ItemList`（Popular 列表）。
  - 详情页：单页 `@graph`（`Game` + `FAQPage` + `BreadcrumbList`）。
- **内容阈值**：首页 ≥1200 词；详情页 ≥600–800 词；FAQ 数量与 alt 完整。
- **内链策略**：变体页之间环形互链；站内 dofollow，外链 nofollow。

### 验收标准（Definition of Done）

- 结构：按规范的区块顺序与组件职责完整；配置化可控。
- SEO：基础 Meta、OG、JSON-LD、Sitemap、Robots、hreflang 全部就绪，无冲突。
- 内容：达标的词数与 FAQ/示例图；详情页突出差异与价值。
- 性能：CLS ≈ 0；Lighthouse（移动）≥90；无卡顿与明显抖动。
- 质量：主要流程 e2e 通过；关键组件单测覆盖核心逻辑；CI 绿。

### 时间估算（参考，可滚动调整）

- Week 1：里程碑 0–1
- Week 2：里程碑 2–3
- Week 3：里程碑 4–5
- Week 4：里程碑 6–7 与回归

### 风险与缓解

- 广告导致 CLS：强制定高 + 懒加载 + 首屏延迟；禁用 fluid。
- 内容不足影响抓取：优先补齐首页/核心详情页文案；MDX 流程先打通。
- JSON-LD 结构不匹配：建立组件内快检（字段校验）与 Search Console 验证。
- 多语言路由复杂：先做英文默认与 `x-default`，再逐步扩语种。
- 反刷与限频：先实现轻量（IP/UA/Cookie + 限速），后续接入更强校验。
- 合规风险（GDPR/Cookie/GA）：默认禁止加载非必要脚本；仅同意后加载；匿名化与最小化采集；提供撤回同意与审计留痕。

### 交付物清单

- 可运行的 Next.js 项目：`/` 与 `/games/[slug]` 两条主路由。
- 组件库（按规范清单）与注册表渲染机制。
- 主题系统（A–E）与示例主题切换。
- SEO/站点文件：Meta、JSON-LD、Sitemap、Robots、hreflang。
- 广告位组件（定高 + 懒加载）与示例位。
- 增长与 API：动态 OG、投票、（可选）每日挑战。
- 测试与 CI 脚本（基础）。
- 合规与统计：`/privacy`、`/terms` 页面；Cookie 同意横幅与偏好管理；GA4 集成（同意门控与事件上报）。


