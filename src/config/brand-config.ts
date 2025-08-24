// 网站品牌信息配置
export interface BrandConfig {
  siteName: string;
  siteNameShort: string;
  domain: string;
  baseUrl: string;
  logo: {
    path: string;
    alt: string;
    width: string;
    height: string;
  };
  company: {
    name: string;
    copyright: string;
    year: string;
  };
  contact: {
    email: string;
    feedbackEmail: string;
    supportEmail: string;
  };
  social: {
    twitter: string;
    facebook: string;
    github?: string;
    linkedin?: string;
    messenger?: string;
    snapchat?: string;
    tumblr?: string;
    email?: string;
    shareCount?: number;
  };
  author: {
    name: string;
    creator: string;
    publisher: string;
  };
}

export const brandConfig: BrandConfig = {
  siteName: "Wordly",
  siteNameShort: "Wordly",
  domain: "localhost:3000",
  baseUrl: "http://localhost:3000",
  
  logo: {
    path: "/wordly-logo.svg",
    alt: "Wordly - Free Online Word Game",
    width: "150px",
    height: "auto"
  },
  
  company: {
    name: "Wordly",
    copyright: "Wordly.org",
    year: "2025"
  },
  
  contact: {
    email: "contact@wordly.org",
    feedbackEmail: "feedback@wordly.org",
    supportEmail: "support@wordly.org"
  },
  
  social: {
    twitter: "https://twitter.com/wordly",
    facebook: "https://facebook.com/wordly",
    messenger: "https://m.me/wordly",
    snapchat: "https://snapchat.com/add/wordly",
    tumblr: "https://wordly.tumblr.com",
    email: "mailto:share@wordly.org",
    shareCount: 98
  },
  
  author: {
    name: "Wordly Team",
    creator: "Wordly",
    publisher: "Wordly"
  }
};
