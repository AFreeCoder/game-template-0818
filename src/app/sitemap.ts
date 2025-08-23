import { MetadataRoute } from 'next';
import { brandConfig } from '@/config/brand-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = brandConfig.baseUrl;
  
  // 基础页面
  const routes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    },
  ];

  // 游戏页面 - 这里可以从数据库或配置文件读取
  const gameVariants = [
    'wordle', 'wordle-4', 'wordle-5', 'wordle-6', 'wordle-7', 'wordle-8',
    'wordle-unlimited', 'hard-mode', 'word-blast', 'squares-game',
    'combinations', 'spelling-bee', 'strands-game', 'connections', 'phrazle', 'dordle'
  ];

  const gameRoutes = gameVariants.map(slug => ({
    url: `${baseUrl}/games/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...routes, ...gameRoutes];
}