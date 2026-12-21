import type { Article, Locale, PosterEdition } from '../types/editorial';
import {
  getAllAuthors,
  getArticleCanonicalPath,
  getLocalizedPath,
  getPosterCanonicalPath,
  getSectionHref,
  getSupporterFeatureHref,
  type ParsedRoute,
} from './router';
import {
  getProTeamById,
  getSupporterFeatureBySlug,
  SUPPORTER_FEATURES_CONFIG,
} from '../config/sections';

export const DEFAULT_SITE_ORIGIN = 'https://pgpavisualnewsroom.netlify.app';
const DEFAULT_OG_IMAGE = '/assets/aistudio/b4df300e7e1f79812ec1845d957f863b_b3800a46.jpg';

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  alternateEnUrl: string;
  alternateZhUrl: string;
  ogLocale: 'en_CA' | 'zh_CN';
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
  const ogLocale: 'en_CA' | 'zh_CN' = isZh ? 'zh_CN' : 'en_CA';
  const siteName = isZh ? 'PGPA 视觉新闻社' : 'PGPA Visual Newsroom';
  const defaultDesc = isZh
    ? 'PGPA 视觉新闻社是由青年主导的视觉新闻出版物，记录大温哥华地区的体育赛事、校园生活与社区日常。'
    : 'PGPA Visual Newsroom is a youth-led publication covering sports, schools and community life across Metro Vancouver.';
  const localizedArticles = isZh ? articlesZh : articlesEn;
  const localizedPosters = isZh ? postersZh : postersEn;

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'PGPA Visual Newsroom',
    alternateName: 'PGPA 视觉新闻社',
    url: toAbsoluteUrl(getLocalizedPath('/', locale), origin),
    description: defaultDesc,
    inLanguage: isZh ? 'zh-CN' : 'en-CA',
  };

  if (route.kind === 'article' && route.articleId) {
    const article = localizedArticles.find((a) => a.id === route.articleId);
    if (article) {
      const enPath = getArticleCanonicalPath(article, 'en');
      const zhPath = getArticleCanonicalPath(article, 'zh');
      const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
      const alternateEnUrl = toAbsoluteUrl(enPath, origin);
      const alternateZhUrl = toAbsoluteUrl(zhPath, origin);
      const ogImage = toAbsoluteUrl(article.imageUrl, origin);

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

      // Only emit verified publication/update timestamps; never fabricate datePublished from eventDate.
      if (article.publishedAt) {
        jsonLd.datePublished = article.publishedAt;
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
        alternateEnUrl,
        alternateZhUrl,
        ogLocale,
        ogImage,
        ogType: 'article',
        jsonLd,
      };
    }
  }

  if (route.kind === 'poster' && route.posterId) {
    const poster = localizedPosters.find((p) => p.id === route.posterId);
    if (poster) {
      const enPath = getPosterCanonicalPath(poster, 'en');
      const zhPath = getPosterCanonicalPath(poster, 'zh');
      const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
      const ogImage = toAbsoluteUrl(poster.imageUrl, origin);

      return {
        title: `${poster.editionCode} · ${poster.title} — STORMFRAME — ${siteName}`,
        description: poster.subtitle,
        canonicalUrl,
        alternateEnUrl: toAbsoluteUrl(enPath, origin),
        alternateZhUrl: toAbsoluteUrl(zhPath, origin),
        ogLocale,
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
    const enPath = '/about';
    const zhPath = '/zh/about';
    const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
    return {
      title: isZh ? `关于 PGPA 与编辑规范 — ${siteName}` : `About PGPA & Editorial Standards — ${siteName}`,
      description: isZh
        ? '了解 Point Grey Photography Association（PGPA）及其青年主导的视觉新闻使命、成员署名、更正规范、图片使用条款与隐私说明。'
        : 'Point Grey Photography Association (PGPA) mission, contributor masthead, corrections policy, photo use rights and privacy notice.',
      canonicalUrl,
      alternateEnUrl: toAbsoluteUrl(enPath, origin),
      alternateZhUrl: toAbsoluteUrl(zhPath, origin),
      ogLocale,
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
    const enPath = '/contact';
    const zhPath = '/zh/contact';
    const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
    return {
      title: isZh ? `联系编辑部与更正入口 — ${siteName}` : `Contact & Corrections — ${siteName}`,
      description: isZh
        ? '向 PGPA 视觉新闻社提交媒体核验、事实更正、图片授权或校园照片下架请求。'
        : 'Reach PGPA Visual Newsroom for media verification, factual corrections, photo licensing or image removal requests.',
      canonicalUrl,
      alternateEnUrl: toAbsoluteUrl(enPath, origin),
      alternateZhUrl: toAbsoluteUrl(zhPath, origin),
      ogLocale,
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
    const enPath = '/selected-coverage';
    const zhPath = '/zh/selected-coverage';
    const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
    return {
      title: isZh ? `精选体育与现场作品 — ${siteName}` : `Selected Coverage — ${siteName}`,
      description: isZh
        ? 'PGPA 视觉新闻社精选原创体育与现场报道合集，明确区分赛场摄影与赛前球迷文化纪实。'
        : 'Selected original sports and supporter-culture coverage by PGPA Visual Newsroom photographers across Metro Vancouver.',
      canonicalUrl,
      alternateEnUrl: toAbsoluteUrl(enPath, origin),
      alternateZhUrl: toAbsoluteUrl(zhPath, origin),
      ogLocale,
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
    const enPath = `/authors/${route.authorSlug}`;
    const zhPath = `/zh/authors/${route.authorSlug}`;
    const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
    const authorName = author?.name ?? route.authorSlug;
    return {
      title: `${authorName} — ${siteName}`,
      description: isZh
        ? `${authorName} 在 PGPA 视觉新闻社发布的全部原创报道与摄影作品索引。`
        : `Original photojournalism, dispatches and poster credits by ${authorName} at PGPA Visual Newsroom.`,
      canonicalUrl,
      alternateEnUrl: toAbsoluteUrl(enPath, origin),
      alternateZhUrl: toAbsoluteUrl(zhPath, origin),
      ogLocale,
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
    // Dedicated Supporter Culture feature page (e.g. /supporters/vancouver-southsiders)
    if (route.section === 'supporter-culture' && route.supporterFeatureSlug) {
      const feature = getSupporterFeatureBySlug(route.supporterFeatureSlug);
      if (feature) {
        const enPath = getSupporterFeatureHref(feature.slug, 'en');
        const zhPath = getSupporterFeatureHref(feature.slug, 'zh');
        const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
        const title = isZh
          ? `${feature.nameZh} — ${siteName}`
          : `${feature.nameEn} — ${siteName}`;
        const description = isZh ? feature.descriptionZh : feature.descriptionEn;
        return {
          title,
          description,
          canonicalUrl,
          alternateEnUrl: toAbsoluteUrl(enPath, origin),
          alternateZhUrl: toAbsoluteUrl(zhPath, origin),
          ogLocale,
          ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
          ogType: 'website',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: isZh ? feature.nameZh : feature.nameEn,
            description,
            url: canonicalUrl,
          },
        };
      }
    }

    // Pro Sports team filter metadata
    if (route.section === 'pro-sports' && route.proTeamId) {
      const team = getProTeamById(route.proTeamId);
      if (team) {
        const enPath = `/sports?team=${encodeURIComponent(team.id)}`;
        const zhPath = `/zh/sports?team=${encodeURIComponent(team.id)}`;
        const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
        return {
          title: isZh
            ? `${team.nameZh} · 职业体育 — ${siteName}`
            : `${team.nameEn} · Pro Sports — ${siteName}`,
          description: isZh
            ? `PGPA 视觉新闻社关于 ${team.nameZh}（${team.leagueZh}）的原创赛场摄影与比赛报道。`
            : `Original ${team.nameEn} (${team.leagueEn}) match photography and coverage from PGPA Visual Newsroom.`,
          canonicalUrl,
          alternateEnUrl: toAbsoluteUrl(enPath, origin),
          alternateZhUrl: toAbsoluteUrl(zhPath, origin),
          ogLocale,
          ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
          ogType: 'website',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: isZh ? team.nameZh : team.nameEn,
            url: canonicalUrl,
          },
        };
      }
    }

    const sectionTitles: Record<string, { en: string; zh: string; descEn: string; descZh: string }> = {
      campus: {
        en: 'Campus',
        zh: '校园',
        descEn: 'Point Grey Secondary varsity sports, student clubs, assemblies and campus documentary photography.',
        descZh: 'Point Grey 中学校队赛事、学生社团与校园文化活动纪实摄影报道。',
      },
      'pro-sports': {
        en: 'Pro Sports',
        zh: '职业体育',
        descEn: 'Pro sports matchday photography across Metro Vancouver covering Vancouver Canadians, Vancouver Rise FC, Vancouver FC and BC Lions.',
        descZh: '大温哥华职业体育原创赛场摄影，涵盖 Vancouver Canadians、Vancouver Rise FC、Vancouver FC 与 BC Lions。',
      },
      ubc: {
        en: 'UBC Thunderbirds',
        zh: 'UBC 雷鸟队',
        descEn: 'UBC Thunderbirds varsity athletics and Canada West sideline photography from Thunderbird Stadium.',
        descZh: 'UBC 雷鸟队 Canada West 大学体育原创赛场摄影与战报。',
      },
      'supporter-culture': {
        en: 'Vancouver Southsiders',
        zh: 'Vancouver Southsiders',
        descEn: 'Independent PGPA reporting on Vancouver Southsiders, matchday marches and supporter life in Vancouver.',
        descZh: 'PGPA 独立记录温哥华球迷的赛前游行、看台文化与志愿者故事。',
      },
      latest: {
        en: 'Recent Events',
        zh: '近期活动',
        descEn: 'Event-date archive of visual dispatches from PGPA Visual Newsroom across Metro Vancouver.',
        descZh: '按比赛与拍摄日期排列的 PGPA 视觉新闻社近期活动报道索引。',
      },
      cityscapes: {
        en: 'Cityscapes',
        zh: '城市景观',
        descEn: 'Urban, aerial and landscape single-frame photography from Metro Vancouver and beyond.',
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
    const enPath = getSectionHref(route.section, 'en');
    const zhPath = getSectionHref(route.section, 'zh');
    const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
    if (meta) {
      return {
        title: `${isZh ? meta.zh : meta.en} — ${siteName}`,
        description: isZh ? meta.descZh : meta.descEn,
        canonicalUrl,
        alternateEnUrl: toAbsoluteUrl(enPath, origin),
        alternateZhUrl: toAbsoluteUrl(zhPath, origin),
        ogLocale,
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
    const enPath = '/search';
    const zhPath = '/zh/search';
    const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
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
      alternateEnUrl: toAbsoluteUrl(enPath, origin),
      alternateZhUrl: toAbsoluteUrl(zhPath, origin),
      ogLocale,
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      jsonLd: websiteJsonLd,
    };
  }

  if (route.kind === 'saved') {
    const enPath = '/saved';
    const zhPath = '/zh/saved';
    return {
      title: isZh ? `本地收藏列表 — ${siteName}` : `Saved Reading List — ${siteName}`,
      description: defaultDesc,
      canonicalUrl: toAbsoluteUrl(isZh ? zhPath : enPath, origin),
      alternateEnUrl: toAbsoluteUrl(enPath, origin),
      alternateZhUrl: toAbsoluteUrl(zhPath, origin),
      ogLocale,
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
      alternateEnUrl: toAbsoluteUrl('/', origin),
      alternateZhUrl: toAbsoluteUrl('/zh', origin),
      ogLocale,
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
    canonicalUrl: toAbsoluteUrl(isZh ? '/zh' : '/', origin),
    alternateEnUrl: toAbsoluteUrl('/', origin),
    alternateZhUrl: toAbsoluteUrl('/zh', origin),
    ogLocale,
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
  replaceOrInsertMeta('property', 'og:locale', meta.ogLocale);
  replaceOrInsertMeta(
    'property',
    'og:locale:alternate',
    meta.ogLocale === 'zh_CN' ? 'en_CA' : 'zh_CN',
  );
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

  const replaceOrInsertAlternate = (hreflang: string, href: string) => {
    const escaped = escapeHtmlAttr(href);
    const regex = new RegExp(
      `<link\\s+rel="alternate"\\s+hreflang="${hreflang}"\\s+href="[^"]*"\\s*\\/?>`,
      'i',
    );
    const tag = `<link rel="alternate" hreflang="${hreflang}" href="${escaped}" />`;
    if (regex.test(html)) {
      html = html.replace(regex, tag);
    } else {
      html = html.replace('</head>', `    ${tag}\n  </head>`);
    }
  };

  replaceOrInsertAlternate('en', meta.alternateEnUrl);
  replaceOrInsertAlternate('zh-Hans', meta.alternateZhUrl);
  replaceOrInsertAlternate('x-default', meta.alternateEnUrl);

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
  const pairs: Array<{
    enPath: string;
    zhPath: string;
    lastmod?: string;
    priority: string;
  }> = [
    { enPath: '/', zhPath: '/zh', priority: '1.0' },
    { enPath: '/campus', zhPath: '/zh/campus', priority: '0.9' },
    { enPath: '/sports', zhPath: '/zh/sports', priority: '0.9' },
    { enPath: '/ubc', zhPath: '/zh/ubc', priority: '0.9' },
    { enPath: '/supporters', zhPath: '/zh/supporters', priority: '0.9' },
    ...SUPPORTER_FEATURES_CONFIG.map((feature) => ({
      enPath: getSupporterFeatureHref(feature.slug, 'en'),
      zhPath: getSupporterFeatureHref(feature.slug, 'zh'),
      priority: '0.9',
    })),
    { enPath: '/latest', zhPath: '/zh/latest', priority: '0.8' },
    { enPath: '/photo-essays', zhPath: '/zh/photo-essays', priority: '0.8' },
    { enPath: '/posters', zhPath: '/zh/posters', priority: '0.8' },
    { enPath: '/selected-coverage', zhPath: '/zh/selected-coverage', priority: '0.9' },
    { enPath: '/about', zhPath: '/zh/about', priority: '0.7' },
    { enPath: '/contact', zhPath: '/zh/contact', priority: '0.7' },
  ];

  for (const article of articles) {
    // Only emit verified updatedAt/publishedAt as <lastmod>; never use eventDate.
    const verifiedLastmod = article.updatedAt ?? article.publishedAt;
    pairs.push({
      enPath: getArticleCanonicalPath(article, 'en'),
      zhPath: getArticleCanonicalPath(article, 'zh'),
      lastmod: verifiedLastmod,
      priority: article.isSelectedCoverage ? '0.9' : '0.8',
    });
  }

  for (const poster of posters) {
    pairs.push({
      enPath: getPosterCanonicalPath(poster, 'en'),
      zhPath: getPosterCanonicalPath(poster, 'zh'),
      priority: '0.7',
    });
  }

  for (const author of getAllAuthors(articles, posters)) {
    pairs.push({
      enPath: `/authors/${author.slug}`,
      zhPath: `/zh/authors/${author.slug}`,
      priority: '0.6',
    });
  }

  const entries: string[] = [];
  for (const pair of pairs) {
    const enLoc = `${cleanOrigin}${pair.enPath}`;
    const zhLoc = `${cleanOrigin}${pair.zhPath}`;
    const lastmodTag = pair.lastmod ? `\n    <lastmod>${pair.lastmod}</lastmod>` : '';
    const alternates = `\n    <xhtml:link rel="alternate" hreflang="en" href="${enLoc}" />\n    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${zhLoc}" />\n    <xhtml:link rel="alternate" hreflang="x-default" href="${enLoc}" />`;

    entries.push(
      `  <url>\n    <loc>${enLoc}</loc>${lastmodTag}${alternates}\n    <priority>${pair.priority}</priority>\n  </url>`,
    );
    entries.push(
      `  <url>\n    <loc>${zhLoc}</loc>${lastmodTag}${alternates}\n    <priority>${pair.priority}</priority>\n  </url>`,
    );
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
}

export function generateRobotsTxt(origin: string = DEFAULT_SITE_ORIGIN): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return `User-agent: *\nAllow: /\n\nSitemap: ${cleanOrigin}/sitemap.xml\n`;
}
