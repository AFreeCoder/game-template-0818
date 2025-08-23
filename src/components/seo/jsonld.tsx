import Script from 'next/script';
import { brandConfig } from '@/config/brand-config';

interface BaseJsonLd {
  '@context': string;
  '@type': string;
}

// 首页游戏列表的JSON-LD
interface ItemListJsonLdProps {
  items: Array<{
    name: string;
    url: string;
    description: string;
  }>;
}

export function ItemListJsonLd({ items }: ItemListJsonLdProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Popular Word Games',
    description: 'Collection of popular online word games and puzzles',
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Game',
        name: item.name,
        url: item.url,
        description: item.description,
        genre: 'Word Game',
        applicationCategory: 'Game',
        operatingSystem: 'Web Browser',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        },
      },
    })),
  };

  return (
    <Script
      id="itemlist-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// 游戏页面的JSON-LD
interface GameJsonLdProps {
  name: string;
  description: string;
  url: string;
  image?: string;
}

export function GameJsonLd({ name, description, url, image }: GameJsonLdProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Game',
    name,
    description,
    url,
    image,
    genre: 'Word Game',
    applicationCategory: 'Game',
    operatingSystem: 'Web Browser',
    browserRequirements: 'Modern web browser with JavaScript enabled',
    gamePlatform: 'Web',
    playMode: 'SinglePlayer',
    accessibilityFeature: ['keyboard navigation', 'screen reader support'],
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Wordly',
      url: brandConfig.baseUrl,
    },
  };

  return (
    <Script
      id="game-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// FAQ页面的JSON-LD
interface FAQJsonLdProps {
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export function FAQJsonLd({ faqs }: FAQJsonLdProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <Script
      id="faq-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// 面包屑导航的JSON-LD
interface BreadcrumbJsonLdProps {
  items: Array<{
    name: string;
    url: string;
  }>;
}

export function BreadcrumbJsonLd({ items }: BreadcrumbJsonLdProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <Script
      id="breadcrumb-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// 详情页组合的JSON-LD（@graph格式）
interface GamePageJsonLdProps {
  game: {
    name: string;
    description: string;
    url: string;
    image?: string;
  };
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  breadcrumbs: Array<{
    name: string;
    url: string;
  }>;
}

export function GamePageJsonLd({ game, faqs, breadcrumbs }: GamePageJsonLdProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      // Game Schema
      {
        '@type': 'Game',
        '@id': `${game.url}#game`,
        name: game.name,
        description: game.description,
        url: game.url,
        image: game.image,
        inLanguage: 'en',
        genre: ['Word', 'Puzzle'],
        applicationCategory: 'BrowserGame',
        operatingSystem: 'Web Browser',
        browserRequirements: 'Modern web browser with JavaScript enabled',
        gamePlatform: 'Web',
        playMode: 'SinglePlayer',
        accessibilityFeature: ['keyboard navigation', 'screen reader support'],
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Wordly',
          url: brandConfig.baseUrl,
        },
      },
      // FAQ Schema
      {
        '@type': 'FAQPage',
        '@id': `${game.url}#faq`,
        mainEntity: faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      // Breadcrumb Schema
      {
        '@type': 'BreadcrumbList',
        '@id': `${game.url}#breadcrumb`,
        itemListElement: breadcrumbs.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: item.url,
        })),
      },
    ],
  };

  return (
    <Script
      id="game-page-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// 网站组织信息的JSON-LD
export function OrganizationJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: brandConfig.siteName,
    url: brandConfig.baseUrl,
    logo: `${brandConfig.baseUrl}/logo.png`,
    description: 'Free online word games and puzzles platform',
    sameAs: [
      brandConfig.social.twitter,
      brandConfig.social.facebook,
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: brandConfig.contact.supportEmail,
    },
  };

  return (
    <Script
      id="organization-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
