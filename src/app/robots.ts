import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://wordly.org';
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/games/',
          '/privacy',
          '/terms',
        ],
        disallow: [
          '/api/',
          '/_next/',
          '/admin/',
          '/*.json',
          '/temp/',
          '/test/',
        ],
      },
      // 搜索引擎专用规则
      {
        userAgent: 'Googlebot',
        allow: [
          '/',
          '/games/',
          '/privacy',
          '/terms',
          '/api/og', // 允许OG图片生成
        ],
        disallow: [
          '/api/vote',
          '/api/challenge',
          '/_next/',
          '/admin/',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}