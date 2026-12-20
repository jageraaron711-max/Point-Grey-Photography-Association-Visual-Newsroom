import type { Article, Locale, PosterEdition } from '../types/editorial';
import {
  getAllAuthors,
  getArticleCanonicalPath,
  getPosterCanonicalPath,
  getSectionHref,
  type ParsedRoute,
} from './router';

export const DEFAULT_SITE_ORIGIN = 'https://pgpavisualnewsroom.netlify.app';
const DEFAULT_OG_IMAGE = '/assets/aistudio/b4df300e7e1f79812ec1845d957f863b_b3800a46.jpg';

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage: string;
  ogType: 'website' | 'article';
  jsonLd: Record<string, unknown>;
}

function toAbsoluteUrl(pathOrUrl: string, origin: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const cleanOrigin = origin.replace(/\/+$/, '');
  const cleanPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${cleanOrigin}${cleanPath}`;
}

export function computePageSeoMeta(params: {
  route: ParsedRoute;
  articlesEn: Article[];
  articlesZh: Article[];
  postersEn: PosterEdition[];
  postersZh: PosterEdition[];
  locale: Locale;
  origin?: string;
}): PageSeoMeta {
  const {
    route,
    articlesEn,
    articlesZh,
    postersEn,
    postersZh,
    locale,
    origin = DEFAULT_SITE_ORIGIN,
  } = params;

  const isZh = locale === 'zh';
  const siteName = isZh ? 'PGPA 视觉新闻社' : 'PGPA Visual Newsroom';
  const defaultDesc = isZh
    ? 'PGPA 视觉新闻社——大温哥华地区青年主导的职业体育、高校联赛、校园纪实与城市风光视觉新闻平台。'
    : 'Youth-led photography and reporting on sports, schools and community life in Metro Vancouver.';
  const localizedArticles = isZh ? articlesZh : articlesEn;
  const localizedPosters = isZh ? postersZh : postersEn;

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'PGPA Visual Newsroom',
    alternateName: 'PGPA 视觉新闻社',
    url: toAbsoluteUrl('/', origin),
    description: defaultDesc,
    inLanguage: isZh ? 'zh-CN' : 'en-CA',
  };

  if (route.kind === 'article' && route.articleId) {
    const article = localizedArticles.find((a) => a.id === route.articleId);
    if (article) {
      const canonicalPath = getArticleCanonicalPath(article);
      const canonicalUrl = toAbsoluteUrl(canonicalPath, origin);
      const ogImage = toAbsoluteUrl(article.imageUrl, origin);
      const publishedOrEventDate = article.publishedAt ?? article.eventDate;

      const jsonLd: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: article.headline,
        description: article.deck,
        image: [ogImage],
        url: canonicalUrl,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        author: {
          '@type': 'Person',
          name: article.author,
        },
        publisher: {
          '@type': 'Organization',
          name: 'PGPA Visual Newsroom',
          url: toAbsoluteUrl('/', origin),
        },
        inLanguage: isZh ? 'zh-CN' : 'en-CA',
      };

      if (publishedOrEventDate) {
        jsonLd.datePublished = publishedOrEventDate;
      }
      if (article.updatedAt) {
        jsonLd.dateModified = article.updatedAt;
      }
      if (article.venue) {
        jsonLd.contentLocation = {
          '@type': 'Place',
          name: article.venue,
        };
      }

      return {
        title: `${article.headline} — ${siteName}`,
        description: article.deck,
        canonicalUrl,
        ogImage,
        ogType: 'article',
        jsonLd,
      };
    }
  }

  if (route.kind === 'poster' && route.posterId) {
    const poster = localizedPosters.find((p) => p.id === route.posterId);
    if (poster) {
      const canonicalPath = getPosterCanonicalPath(poster);
      const canonicalUrl = toAbsoluteUrl(canonicalPath, origin);
      const ogImage = toAbsoluteUrl(poster.imageUrl, origin);

      return {
        title: `${poster.editionCode} · ${poster.title} — STORMFRAME — ${siteName}`,
        description: poster.subtitle,
        canonicalUrl,
        ogImage,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'VisualArtwork',
          name: `${poster.editionCode} — ${poster.title}`,
          description: poster.subtitle,
          image: ogImage,
          url: canonicalUrl,
          creator: {
            '@type': 'Person',
            name: poster.photographer,
          },
          publisher: {
            '@type': 'Organization',
            name: 'PGPA Visual Newsroom',
          },
        },
      };
    }
  }

  if (route.kind === 'about') {
    const canonicalUrl = toAbsoluteUrl('/about', origin);
    return {
      title: isZh ? `关于我们与编辑规范 — ${siteName}` : `About & Editorial Standards — ${siteName}`,
      description: isZh
        ? '了解 PGPA 视觉新闻社的出版身份、编辑部成员、核查与更正规范、图片使用条款及隐私说明。'
        : 'Publication identity, contributor masthead, corrections policy, photo use rights and privacy notice for PGPA Visual Newsroom.',
      canonicalUrl,
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: `About ${siteName}`,
        url: canonicalUrl,
      },
    };
  }

  if (route.kind === 'contact') {
    const canonicalUrl = toAbsoluteUrl('/contact', origin);
    return {
      title: isZh ? `联系编辑部与更正入口 — ${siteName}` : `Contact & Corrections — ${siteName}`,
      description: isZh
        ? '向 PGPA 视觉新闻社提交媒体核验、事实更正、图片授权或校园照片下架请求。'
        : 'Reach PGPA Visual Newsroom for accreditation verification, factual corrections, photo licensing or campus photo requests.',
      canonicalUrl,
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: `Contact ${siteName}`,
        url: canonicalUrl,
      },
    };
  }

  if (route.kind === 'selected-coverage') {
    const canonicalUrl = toAbsoluteUrl('/selected-coverage', origin);
    return {
      title: isZh ? `精选体育与现场作品 — ${siteName}` : `Selected Coverage — ${siteName}`,
      description: isZh
        ? 'PGPA 视觉新闻社精选原创体育与现场报道合集：温哥华 FC、BC Lions、温哥华 Rise、温哥华加拿大人队、UBC 雷鸟队与白浪队赛前球迷游行。'
        : 'Selected original sports and supporter-culture coverage by PGPA Visual Newsroom photographers across Metro Vancouver.',
      canonicalUrl,
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Selected Coverage — PGPA Visual Newsroom',
        url: canonicalUrl,
      },
    };
  }

  if (route.kind === 'author' && route.authorSlug) {
    const authors = getAllAuthors(localizedArticles, localizedPosters);
    const author = authors.find((a) => a.slug === route.authorSlug);
    const canonicalUrl = toAbsoluteUrl(`/authors/${route.authorSlug}`, origin);
    const authorName = author?.name ?? route.authorSlug;
    return {
      title: `${authorName} — ${siteName}`,
      description: isZh
        ? `${authorName} 在 PGPA 视觉新闻社发布的全部原创报道与摄影作品索引。`
        : `Original photojournalism, dispatches and poster credits by ${authorName} at PGPA Visual Newsroom.`,
      canonicalUrl,
      ogImage: toAbsoluteUrl(author?.articles[0]?.imageUrl ?? DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        name: authorName,
        url: canonicalUrl,
        mainEntity: {
          '@type': 'Person',
          name: authorName,
        },
      },
    };
  }

  if (route.kind === 'section' && route.section) {
    const sectionTitles: Record<string, { en: string; zh: string; descEn: string; descZh: string }> = {
      latest: {
        en: 'Latest Dispatches',
        zh: '最新报道',
        descEn: 'Chronological archive of verified visual dispatches from PGPA Visual Newsroom.',
        descZh: '按比赛与拍摄日期排列的 PGPA 视觉新闻社最新报道索引。',
      },
      sports: {
        en: 'Sports Coverage',
        zh: '体育报道',
        descEn: 'Pro sports and UBC Thunderbirds photography and match reporting across Metro Vancouver.',
        descZh: '大温哥华地区职业体育与 UBC 雷鸟队原创赛场摄影与战报。',
      },
      'campus-life': {
        en: 'Campus Sports & Life',
        zh: '校园体育与生活',
        descEn: 'Vancouver high school athletics and Point Grey Secondary campus documentary coverage.',
        descZh: '温哥华高中校队赛事与校园文化活动纪实摄影报道。',
      },
      cityscapes: {
        en: 'Photo Essays',
        zh: '风光与城市影像',
        descEn: 'Urban, aerial and landscape single-frame photo essays from Metro Vancouver and beyond.',
        descZh: '大温哥华、西雅图、北京与上海的城市航拍与自然风光单幅纪实作品。',
      },
      posters: {
        en: 'STORMFRAME Poster Folio',
        zh: 'STORMFRAME 海报展',
        descEn: 'Curated editorial poster folio designed from original PGPA sports and urban photography.',
        descZh: '基于 PGPA 原创体育与城市摄影作品编排的 STORMFRAME 限量海报展。',
      },
    };

    const meta = sectionTitles[route.section];
    const canonicalUrl = toAbsoluteUrl(getSectionHref(route.section), origin);
    if (meta) {
      return {
        title: `${isZh ? meta.zh : meta.en} — ${siteName}`,
        description: isZh ? meta.descZh : meta.descEn,
        canonicalUrl,
        ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: isZh ? meta.zh : meta.en,
          url: canonicalUrl,
        },
      };
    }
  }

  if (route.kind === 'search') {
    const query = route.searchQuery?.trim() || route.topic?.trim();
    const canonicalUrl = toAbsoluteUrl('/search', origin);
    return {
      title: query
        ? isZh
          ? `搜索“${query}” — ${siteName}`
          : `Search “${query}” — ${siteName}`
        : isZh
          ? `站内搜索 — ${siteName}`
          : `Search Archive — ${siteName}`,
      description: defaultDesc,
      canonicalUrl,
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      jsonLd: websiteJsonLd,
    };
  }

  if (route.kind === 'saved') {
    return {
      title: isZh ? `本地收藏列表 — ${siteName}` : `Saved Reading List — ${siteName}`,
      description: defaultDesc,
      canonicalUrl: toAbsoluteUrl('/saved', origin),
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      jsonLd: websiteJsonLd,
    };
  }

  if (route.kind === 'not-found') {
    return {
      title: isZh ? `页面未找到 (404) — ${siteName}` : `Page Not Found (404) — ${siteName}`,
      description: defaultDesc,
      canonicalUrl: toAbsoluteUrl(route.pathname || '/', origin),
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      jsonLd: websiteJsonLd,
    };
  }

  return {
    title: isZh
      ? 'PGPA 视觉新闻社 — 大温哥华体育、校园与城市影像报道'
      : 'PGPA Visual Newsroom — Metro Vancouver Sports, Campus & Photojournalism',
    description: defaultDesc,
    canonicalUrl: toAbsoluteUrl('/', origin),
    ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
    ogType: 'website',
    jsonLd: websiteJsonLd,
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeJsonLd(obj: Record<string, unknown>): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

export function injectSeoIntoHtml(
  htmlTemplate: string,
  meta: PageSeoMeta,
  lang: 'en' | 'zh-CN' = 'en',
): string {
  let html = htmlTemplate;

  html = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${lang}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(meta.title)}</title>`);

  const replaceOrInsertMeta = (attrName: 'name' | 'property', key: string, content: string) => {
    const escaped = escapeHtmlAttr(content);
    const regex = new RegExp(
      `<meta\\s+${attrName}="${key}"\\s+content="[^"]*"\\s*\\/?>`,
      'i',
    );
    const tag = `<meta ${attrName}="${key}" content="${escaped}" />`;
    if (regex.test(html)) {
      html = html.replace(regex, tag);
    } else {
      html = html.replace('</head>', `    ${tag}\n  </head>`);
    }
  };

  replaceOrInsertMeta('name', 'description', meta.description);
  replaceOrInsertMeta('property', 'og:title', meta.title);
  replaceOrInsertMeta('property', 'og:description', meta.description);
  replaceOrInsertMeta('property', 'og:type', meta.ogType);
  replaceOrInsertMeta('property', 'og:url', meta.canonicalUrl);
  replaceOrInsertMeta('property', 'og:image', meta.ogImage);
  replaceOrInsertMeta('name', 'twitter:card', 'summary_large_image');
  replaceOrInsertMeta('name', 'twitter:title', meta.title);
  replaceOrInsertMeta('name', 'twitter:description', meta.description);
  replaceOrInsertMeta('name', 'twitter:image', meta.ogImage);

  const canonicalTag = `<link rel="canonical" href="${escapeHtmlAttr(meta.canonicalUrl)}" />`;
  if (/<link\s+rel="canonical"[^>]*>/i.test(html)) {
    html = html.replace(/<link\s+rel="canonical"[^>]*>/i, canonicalTag);
  } else {
    html = html.replace('</head>', `    ${canonicalTag}\n  </head>`);
  }

  const jsonLdScript = `<script id="pgpa-jsonld" type="application/ld+json">${escapeJsonLd(meta.jsonLd)}</script>`;
  if (/<script\s+id="pgpa-jsonld"[^>]*>[\s\S]*?<\/script>/i.test(html)) {
    html = html.replace(/<script\s+id="pgpa-jsonld"[^>]*>[\s\S]*?<\/script>/i, jsonLdScript);
  } else {
    html = html.replace('</head>', `    ${jsonLdScript}\n  </head>`);
  }

  return html;
}

export function generateSitemapXml(
  articles: Article[],
  posters: PosterEdition[],
  origin: string = DEFAULT_SITE_ORIGIN,
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const urls: Array<{ loc: string; lastmod?: string; priority: string }> = [
    { loc: `${cleanOrigin}/`, priority: '1.0' },
    { loc: `${cleanOrigin}/latest`, priority: '0.9' },
    { loc: `${cleanOrigin}/sports`, priority: '0.9' },
    { loc: `${cleanOrigin}/campus`, priority: '0.8' },
    { loc: `${cleanOrigin}/photo-essays`, priority: '0.8' },
    { loc: `${cleanOrigin}/posters`, priority: '0.8' },
    { loc: `${cleanOrigin}/selected-coverage`, priority: '0.9' },
    { loc: `${cleanOrigin}/about`, priority: '0.7' },
    { loc: `${cleanOrigin}/contact`, priority: '0.7' },
  ];

  for (const article of articles) {
    urls.push({
      loc: `${cleanOrigin}${getArticleCanonicalPath(article)}`,
      lastmod: article.updatedAt ?? article.publishedAt ?? article.eventDate,
      priority: article.isSelectedCoverage ? '0.9' : '0.8',
    });
  }

  for (const poster of posters) {
    urls.push({
      loc: `${cleanOrigin}${getPosterCanonicalPath(poster)}`,
      priority: '0.7',
    });
  }

  for (const author of getAllAuthors(articles, posters)) {
    urls.push({
      loc: `${cleanOrigin}/authors/${author.slug}`,
      priority: '0.6',
    });
  }

  const entries = urls
    .map((entry) => {
      const lastmodTag = entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : '';
      return `  <url>\n    <loc>${entry.loc}</loc>${lastmodTag}\n    <priority>${entry.priority}</priority>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

export function generateRobotsTxt(origin: string = DEFAULT_SITE_ORIGIN): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return `User-agent: *\nAllow: /\n\nSitemap: ${cleanOrigin}/sitemap.xml\n`;
}
