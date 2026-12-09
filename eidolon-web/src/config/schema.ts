import { SITE } from './site';

export function softwareAppSchema(lang: 'zh' | 'en') {
  const isZh = lang === 'zh';
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${SITE.url}/#software-application`,
    name: 'Sholarel',
    alternateName: ['Eidolon', 'Sholarel AI'],
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Windows 10, Windows 11, Android 7.0+, HarmonyOS NEXT, iOS, macOS, Linux, Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description: isZh ? '每日限量 72 小时初次见面体验与多档 31 天订阅方案' : 'Daily limited 72-hour welcome experience with optional 31-day subscriptions',
    },
    description: isZh
      ? 'Sholarel 是由 Instarmony 出品的个人数字生命伴侣与 Personal AI Agent，具备透明可编辑长期记忆、原脉棉纸纸页视觉、主动在场陪伴与跨端行动能力：Windows 与 Android 提供完整版客户端，纯血鸿蒙、iOS、macOS、Linux 等全平台可直接通过网页端 Sholarel Lite 开启体验。'
      : 'Sholarel is a personal digital life companion and personal AI agent with transparent editable long-term memory, Archival Cotton paper UI, proactive presence, and cross-device action: full native apps on Windows and Android, plus Sholarel Lite on the web for HarmonyOS NEXT, iOS, macOS, Linux, and any browser.',
    screenshot: `${SITE.url}/assets/shots/d-home.webp`,
    publisher: {
      '@id': 'https://instarmony.com/#organization',
    },
    downloadUrl: `${SITE.url}/download.html`,
    inLanguage: ['zh-Hans', 'en'],
  };
}

export function faqPageSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q.replace(/<[^>]+>/g, ''),
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a.replace(/<[^>]+>/g, ''),
      },
    })),
  };
}

export function breadcrumbListSchema(items: { name: string; url?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const entry: Record<string, unknown> = {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
      };
      if (item.url) {
        entry.item = item.url.startsWith('http') ? item.url : `${SITE.url}${item.url}`;
      }
      return entry;
    }),
  };
}

export function blogArticleSchema(article: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  lang: 'zh' | 'en';
  image?: string;
  keywords?: string;
  articleSection?: string;
  mentions?: string[];
}) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': article.url.startsWith('http') ? article.url : `${SITE.url}${article.url}`,
    },
    url: article.url.startsWith('http') ? article.url : `${SITE.url}${article.url}`,
    image: article.image ?? `${SITE.url}/assets/og-${article.lang}.png`,
    datePublished: article.datePublished,
    dateModified: article.dateModified ?? article.datePublished,
    about: {
      '@id': `${SITE.url}/#software-application`,
    },
    author: {
      '@type': 'Organization',
      name: 'Instarmony AI Lab',
      url: 'https://instarmony.com/',
    },
    publisher: {
      '@id': 'https://instarmony.com/#organization',
    },
    inLanguage: article.lang === 'zh' ? 'zh-Hans' : 'en',
  };
  if (article.keywords) schema.keywords = article.keywords;
  if (article.articleSection) schema.articleSection = article.articleSection;
  if (article.mentions?.length) {
    schema.mentions = article.mentions.map((name) => ({
      '@type': 'Thing',
      name,
    }));
  }
  return schema;
}

export function blogIndexSchema(opts: {
  title: string;
  description: string;
  url: string;
  lang: 'zh' | 'en';
  articles: { title: string; url: string; datePublished: string }[];
}) {
  const fullUrl = opts.url.startsWith('http') ? opts.url : `${SITE.url}${opts.url}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${fullUrl}#blog`,
    name: opts.title,
    description: opts.description,
    url: fullUrl,
    inLanguage: opts.lang === 'zh' ? 'zh-Hans' : 'en',
    publisher: {
      '@id': 'https://instarmony.com/#organization',
    },
    blogPost: opts.articles.map((a) => ({
      '@type': 'BlogPosting',
      headline: a.title,
      url: a.url.startsWith('http') ? a.url : `${SITE.url}${a.url}`,
      datePublished: a.datePublished,
    })),
  };
}
