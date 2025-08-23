import { siteConfig } from "@/config/site-config";
import { PageRenderer } from "./_layout/renderer";
import { homepageSEO } from "@/lib/seo";
import { ItemListJsonLd, OrganizationJsonLd } from "@/components/seo/jsonld";
import { ContentProvider } from "@/components/content-provider";
import { homepageContent } from "@/config/homepage-content";
import { brandConfig } from "@/config/brand-config";
import type { Metadata } from "next";

export const metadata: Metadata = homepageSEO;

export default function Home() {
  const page = siteConfig.pages.find(p => p.path === '/');
  
  // 流行游戏列表数据（用于JSON-LD）
  const popularGames = homepageContent.popularGames.games.map(game => ({
    name: game.name,
    url: `${brandConfig.baseUrl}/games/${game.slug || game.name.toLowerCase().replace(/\s+/g, '-')}`,
    description: game.description
  }));
  
  return (
    <>
      <ItemListJsonLd items={popularGames} />
      <OrganizationJsonLd />
      <ContentProvider content={homepageContent}>
        <main className="bg-bg">
          {page ? <PageRenderer sections={page.sections} /> : <h1>Home</h1>}
        </main>
      </ContentProvider>
    </>
  );
}
