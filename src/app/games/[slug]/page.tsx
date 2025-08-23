import { siteConfig } from "@/config/site-config";
import { PageRenderer } from "@/app/_layout/renderer";
import { generateGameMetadata } from "@/lib/seo";
import { GameJsonLd, FAQJsonLd, BreadcrumbJsonLd } from "@/components/seo/jsonld";
import { ContentProvider } from "@/components/content-provider";
import { getGameContent } from "@/config/game-content";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface GamePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: GamePageProps): Promise<Metadata> {
  const { slug } = await params;
  return generateGameMetadata(slug);
}

export default async function GamePage({ params }: GamePageProps) {
  const { slug } = await params;
  
  // 获取游戏特定内容配置
  const gameContent = getGameContent(slug);
  
  // 游戏信息
  const gameTitle = gameContent.hero.gameTitle || slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, ' ');
  const gameUrl = `https://wordly.org/games/${slug}`;
  const gameDescription = gameContent.hero.customDescription || `Play ${gameTitle} online for free! A challenging word game where you guess the hidden word in 6 tries.`;
  
  // 面包屑导航数据
  const breadcrumbItems = [
    { name: "Home", url: "https://wordly.org" },
    { name: "Games", url: "https://wordly.org/games" },
    { name: gameTitle, url: gameUrl },
  ];
  
  // 使用配置化的FAQ数据
  const gameFAQs = gameContent.faq.items;
  
  // 找到对应的页面配置
  const page = siteConfig.pages.find(p => p.path === `/games/${slug}`);
  
  if (!page) {
    // 如果没有具体配置，使用默认的游戏页面配置
    const defaultGamePage = {
      path: `/games/${slug}`,
      sections: [
        { key: 'Hero', visible: true, props: { ctaPrimary: 'Play Now', gameTitle: slug } },
        { key: 'GameDesc', props: { words: 120 } },
        { key: 'Ad', props: { slotId: 'GAME-AD-1' } },
        { key: 'VariantGrid', visible: true },
        { key: 'HowToPlay', visible: true },
        { key: 'FAQ', visible: true, props: { min: 5 } },
        { key: 'Ad', props: { slotId: 'GAME-AD-2' } },
        { key: 'Vote' },
        { key: 'Social' }
      ]
    };
    
    return (
      <>
        <GameJsonLd 
          name={gameTitle}
          description={gameDescription}
          url={gameUrl}
          image={`https://wordly.org/api/og?game=${slug}`}
        />
        <FAQJsonLd faqs={gameFAQs} />
        <BreadcrumbJsonLd items={breadcrumbItems} />
        <ContentProvider content={gameContent}>
          <main className="bg-bg">
            <PageRenderer sections={defaultGamePage.sections} />
          </main>
        </ContentProvider>
      </>
    );
  }

  return (
    <>
      <GameJsonLd 
        name={gameTitle}
        description={gameDescription}
        url={gameUrl}
        image={`https://wordly.org/api/og?game=${slug}`}
      />
      <FAQJsonLd faqs={gameFAQs} />
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <ContentProvider content={gameContent}>
        <main className="bg-bg">
          <PageRenderer sections={page.sections} />
        </main>
      </ContentProvider>
    </>
  );
}