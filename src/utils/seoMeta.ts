import type { Article, Locale, PosterEdition } from '../types/editorial';
import {
  getAllAuthors,
  getArticleCanonicalPath,
  getContributeHref,
  getLocalizedPath,
  getPosterCanonicalPath,
  getSchoolLifeSchoolHref,
  getSectionHref,
  getSupporterFeatureHref,
  getVssaaSchoolHref,
  type AuthorProfile,
  type ParsedRoute,
} from './router';
import {
  getProTeamById,
  getSchoolBySlug,
  getSupporterFeatureBySlug,
  SUPPORTER_FEATURES_CONFIG,
} from '../config/sections';
import { getProSportsArticles } from './frontPageLayout';
import {
  getActiveSchoolLifeSchools,
  getActiveVssaaSchools,
  getSchoolLifeArticlesForSchool,
  getVssaaArticlesForSchool,
} from './vssaaLogic';

export const DEFAULT_SITE_ORIGIN = 'https://pgpavisualnewsroom.netlify.app';
export const PREFERRED_SITE_NAME = 'PGPA Visual Newsroom';
export const HOME_META_DESCRIPTION_EN =
  'Independent visual journalism covering professional sports, university athletics, campus events and community stories across Metro Vancouver.';
export const HOME_META_DESCRIPTION_ZH =
  '独立视觉新闻出版物，记录大温哥华地区的职业体育、大学体育、校园活动与社区故事。';

const DEFAULT_OG_IMAGE = '/assets/aistudio/b4df300e7e1f79812ec1845d957f863b_b3800a46.jpg';
const OFFICIAL_LOGO_PATH = '/favicon-192x192.png';

export type RobotsDirective = 'index, follow' | 'noindex, follow' | 'noindex, nofollow';

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  alternateEnUrl: string;
  alternateZhUrl: string;
  ogSiteName: string;
  ogLocale: 'en_CA' | 'zh_CN';
  ogImage: string;
  ogType: 'website' | 'article';
  robots: RobotsDirective;
  jsonLd: Record<string, unknown>;
}

/**
 * Author profiles with fewer than 2 total credited works (articles + posters)
 * are treated as thin archive pages: kept accessible with rel="follow" so
 * crawlers discover the full story, while marked noindex and excluded from the sitemap.
 */
export function isAuthorProfileIndexable(author: Pick<AuthorProfile, 'articles' | 'posters'>): boolean {
  return author.articles.length + author.posters.length >= 2;
}

function toAbsoluteUrl(pathOrUrl: string, origin: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const cleanOrigin = origin.replace(/\/+$/, '');
  const cleanPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${cleanOrigin}${cleanPath}`;
}

function buildAuthorDescription(
  author: AuthorProfile | undefined,
  fallbackName: string,
  locale: Locale,
): string {
  const isZh = locale === 'zh';
  if (!author) {
    return isZh
      ? `${fallbackName} 在 PGPA 视觉新闻社的署名档案与原创作品索引。`
      : `Contributor archive for ${fallbackName} at PGPA Visual Newsroom.`;
  }

  const articleCount = author.articles.length;
  const posterCount = author.posters.length;
  const uniqueBeats = Array.from(
    new Set(author.articles.map((article) => article.categoryLabel).filter(Boolean)),
  ).slice(0, 3);

  if (isZh) {
    if (articleCount > 0 && posterCount > 0) {
      const beatText = uniqueBeats.length > 0 ? `，涵盖${uniqueBeats.join('、')}` : '';
      return `${author.name} 在 PGPA 视觉新闻社发布 ${articleCount} 篇原创影像报道并参与 ${posterCount} 幅 STORMFRAME 海报创作${beatText}。`;
    }
    if (articleCount > 0) {
      const beatText = uniqueBeats.length > 0 ? `，报道涵盖${uniqueBeats.join('、')}` : '';
      return `${author.name} 在 PGPA 视觉新闻社发布 ${articleCount} 篇大温哥华原创摄影报道${beatText}。`;
    }
    if (posterCount > 0) {
      return `${author.name} 在 PGPA 视觉新闻社 STORMFRAME 栏目中署名设计或拍摄 ${posterCount} 幅编辑海报作品。`;
    }
    return `${author.name} 在 PGPA 视觉新闻社的贡献者档案。`;
  }

  if (articleCount > 0 && posterCount > 0) {
    const beatText = uniqueBeats.length > 0 ? ` covering ${uniqueBeats.join(', ')}` : '';
    return `${author.name} — PGPA Visual Newsroom contributor with ${articleCount} published ${articleCount === 1 ? 'dispatch' : 'dispatches'} and ${posterCount} STORMFRAME poster ${posterCount === 1 ? 'credit' : 'credits'}${beatText}.`;
  }
  if (articleCount > 0) {
    const beatText = uniqueBeats.length > 0 ? ` covering ${uniqueBeats.join(', ')}` : '';
    return `${author.name} — PGPA Visual Newsroom photojournalist with ${articleCount} published ${articleCount === 1 ? 'dispatch' : 'dispatches'}${beatText} across Metro Vancouver.`;
  }
  if (posterCount > 0) {
    return `${author.name} — PGPA Visual Newsroom graphic designer credited on ${posterCount} STORMFRAME editorial ${posterCount === 1 ? 'poster' : 'posters'}.`;
  }
  return `Contributor profile for ${author.name} at PGPA Visual Newsroom.`;
}

function buildTeamDescription(
  team: NonNullable<ReturnType<typeof getProTeamById>>,
  teamArticles: Article[],
  locale: Locale,
): string {
  const isZh = locale === 'zh';
  const count = teamArticles.length;
  const venues = Array.from(
    new Set(teamArticles.map((article) => article.venue).filter(Boolean)),
  ).slice(0, 2);

  if (isZh) {
    const venuePart = venues.length > 0 ? `，拍摄地点包括${venues.join('、')}` : '';
    return `PGPA 视觉新闻社收录 ${count} 篇 ${team.nameZh}（${team.leagueZh} · ${team.sportZh}）原创赛场摄影报道${venuePart}。`;
  }

  const venuePart = venues.length > 0 ? ` photographed at ${venues.join(' and ')}` : '';
  return `${count} original ${team.nameEn} (${team.leagueEn} ${team.sportEn.toLowerCase()}) matchday photography ${count === 1 ? 'dispatch' : 'dispatches'}${venuePart} by PGPA Visual Newsroom.`;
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
  const cleanOrigin = origin.replace(/\/+$/, '');
  const ogLocale: 'en_CA' | 'zh_CN' = isZh ? 'zh_CN' : 'en_CA';
  const siteTitleBrand = isZh ? 'PGPA 视觉新闻社' : PREFERRED_SITE_NAME;
  const homeUrl = toAbsoluteUrl('/', origin);
  const logoUrl = toAbsoluteUrl(OFFICIAL_LOGO_PATH, origin);
  const defaultDesc = isZh ? HOME_META_DESCRIPTION_ZH : HOME_META_DESCRIPTION_EN;
  const localizedArticles = isZh ? articlesZh : articlesEn;
  const localizedPosters = isZh ? postersZh : postersEn;

  const publisherOrg = {
    '@type': 'Organization',
    '@id': `${cleanOrigin}/#organization`,
    name: PREFERRED_SITE_NAME,
    url: homeUrl,
    logo: {
      '@type': 'ImageObject',
      url: logoUrl,
      width: 192,
      height: 192,
    },
  };

  const websiteReference = {
    '@type': 'WebSite',
    '@id': `${cleanOrigin}/#website`,
    name: PREFERRED_SITE_NAME,
    url: homeUrl,
  };

  const homeWebsiteJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${cleanOrigin}/#website`,
    name: PREFERRED_SITE_NAME,
    alternateName: ['PGPA', 'PGPA 视觉新闻社'],
    url: homeUrl,
    description: defaultDesc,
    inLanguage: isZh ? 'zh-CN' : 'en-CA',
    publisher: publisherOrg,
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
        isPartOf: websiteReference,
        author: {
          '@type': 'Person',
          name: article.author,
        },
        publisher: publisherOrg,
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
        title: `${article.headline} — ${siteTitleBrand}`,
        description: article.deck,
        canonicalUrl,
        alternateEnUrl,
        alternateZhUrl,
        ogSiteName: PREFERRED_SITE_NAME,
        ogLocale,
        ogImage,
        ogType: 'article',
        robots: 'index, follow',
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
        title: `${poster.editionCode} · ${poster.title} — STORMFRAME — ${siteTitleBrand}`,
        description: poster.subtitle,
        canonicalUrl,
        alternateEnUrl: toAbsoluteUrl(enPath, origin),
        alternateZhUrl: toAbsoluteUrl(zhPath, origin),
        ogSiteName: PREFERRED_SITE_NAME,
        ogLocale,
        ogImage,
        ogType: 'article',
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'VisualArtwork',
          name: `${poster.editionCode} — ${poster.title}`,
          description: poster.subtitle,
          image: ogImage,
          url: canonicalUrl,
          isPartOf: websiteReference,
          creator: {
            '@type': 'Person',
            name: poster.photographer,
          },
          publisher: publisherOrg,
        },
      };
    }
  }

  if (route.kind === 'about') {
    const enPath = '/about';
    const zhPath = '/zh/about';
    const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
    const description = isZh
      ? '了解 Point Grey Photography Association（PGPA）的独立视觉新闻使命、编辑团队、更正规范、图片授权与隐私说明。'
      : 'About Point Grey Photography Association (PGPA), our independent youth-led visual journalism mission, editorial standards, contributors and corrections policy.';
    return {
      title: isZh ? `关于我们 — ${siteTitleBrand}` : `About Us — ${PREFERRED_SITE_NAME}`,
      description,
      canonicalUrl,
      alternateEnUrl: toAbsoluteUrl(enPath, origin),
      alternateZhUrl: toAbsoluteUrl(zhPath, origin),
      ogSiteName: PREFERRED_SITE_NAME,
      ogLocale,
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      robots: 'index, follow',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: isZh ? `关于我们 — ${siteTitleBrand}` : `About Us — ${PREFERRED_SITE_NAME}`,
        description,
        url: canonicalUrl,
        isPartOf: websiteReference,
      },
    };
  }

  if (route.kind === 'contact') {
    const enPath = '/contact';
    const zhPath = '/zh/contact';
    const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
    const description = isZh
      ? '联系 PGPA 视觉新闻社编辑部：一般咨询、媒体核验、赛事报道请求、学生摄影师申请、图片授权、事实更正与照片下架请求。'
      : 'Contact PGPA Visual Newsroom for general inquiries, media verification, coverage requests, student photographer applications, photo licensing, factual corrections and image removal requests.';
    return {
      title: isZh ? `联系我们 — ${siteTitleBrand}` : `Contact — ${PREFERRED_SITE_NAME}`,
      description,
      canonicalUrl,
      alternateEnUrl: toAbsoluteUrl(enPath, origin),
      alternateZhUrl: toAbsoluteUrl(zhPath, origin),
      ogSiteName: PREFERRED_SITE_NAME,
      ogLocale,
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      robots: 'index, follow',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: isZh ? `联系我们 — ${siteTitleBrand}` : `Contact — ${PREFERRED_SITE_NAME}`,
        description,
        url: canonicalUrl,
        isPartOf: websiteReference,
      },
    };
  }

  if (route.kind === 'contribute') {
    const enPath = getContributeHref('en');
    const zhPath = getContributeHref('zh');
    const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
    const description = isZh
      ? '加入 PGPA 学生摄影师网络，用独立纪实摄影记录温哥华各中学的 VSSAA 体育赛事与校园生活。'
      : 'Join the PGPA Student Photographer Network to photograph VSSAA high school athletics and school life across Vancouver secondary schools.';
    return {
      title: isZh
        ? `加入学生摄影师网络 — ${siteTitleBrand}`
        : `Contribute · Student Photographer Network — ${PREFERRED_SITE_NAME}`,
      description,
      canonicalUrl,
      alternateEnUrl: toAbsoluteUrl(enPath, origin),
      alternateZhUrl: toAbsoluteUrl(zhPath, origin),
      ogSiteName: PREFERRED_SITE_NAME,
      ogLocale,
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      robots: 'index, follow',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: isZh
          ? `PGPA 学生摄影师网络 — ${siteTitleBrand}`
          : `PGPA Student Photographer Network — ${PREFERRED_SITE_NAME}`,
        description,
        url: canonicalUrl,
        isPartOf: websiteReference,
      },
    };
  }

  if (route.kind === 'selected-coverage') {
    const enPath = '/selected-coverage';
    const zhPath = '/zh/selected-coverage';
    const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
    const description = isZh
      ? 'PGPA 视觉新闻社精选原创体育与现场报道合集，明确区分赛场摄影与赛前球迷文化纪实。'
      : 'Selected original sports and supporter-culture coverage by PGPA Visual Newsroom photographers across Metro Vancouver.';
    return {
      title: isZh ? `精选报道 — ${siteTitleBrand}` : `Selected Coverage — ${PREFERRED_SITE_NAME}`,
      description,
      canonicalUrl,
      alternateEnUrl: toAbsoluteUrl(enPath, origin),
      alternateZhUrl: toAbsoluteUrl(zhPath, origin),
      ogSiteName: PREFERRED_SITE_NAME,
      ogLocale,
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      robots: 'index, follow',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: isZh ? `精选报道 — ${siteTitleBrand}` : `Selected Coverage — ${PREFERRED_SITE_NAME}`,
        description,
        url: canonicalUrl,
        isPartOf: websiteReference,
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
    const description = buildAuthorDescription(author, authorName, locale);
    const indexable = author ? isAuthorProfileIndexable(author) : false;

    return {
      title: `${authorName} — ${siteTitleBrand}`,
      description,
      canonicalUrl,
      alternateEnUrl: toAbsoluteUrl(enPath, origin),
      alternateZhUrl: toAbsoluteUrl(zhPath, origin),
      ogSiteName: PREFERRED_SITE_NAME,
      ogLocale,
      ogImage: toAbsoluteUrl(
        author?.articles[0]?.imageUrl ?? author?.posters[0]?.imageUrl ?? DEFAULT_OG_IMAGE,
        origin,
      ),
      ogType: 'website',
      robots: indexable ? 'index, follow' : 'noindex, follow',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        name: authorName,
        description,
        url: canonicalUrl,
        isPartOf: websiteReference,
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
          ? `${feature.nameZh} — ${siteTitleBrand}`
          : `${feature.nameEn} — ${PREFERRED_SITE_NAME}`;
        const description = isZh ? feature.descriptionZh : feature.descriptionEn;
        return {
          title,
          description,
          canonicalUrl,
          alternateEnUrl: toAbsoluteUrl(enPath, origin),
          alternateZhUrl: toAbsoluteUrl(zhPath, origin),
          ogSiteName: PREFERRED_SITE_NAME,
          ogLocale,
          ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
          ogType: 'website',
          robots: 'index, follow',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: isZh ? feature.nameZh : feature.nameEn,
            description,
            url: canonicalUrl,
            isPartOf: websiteReference,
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
        const teamArticles = getProSportsArticles(localizedArticles, team.id);
        const description = buildTeamDescription(team, teamArticles, locale);
        return {
          title: isZh
            ? `${team.nameZh} · 职业体育 — ${siteTitleBrand}`
            : `${team.nameEn} · Professional Sports — ${PREFERRED_SITE_NAME}`,
          description,
          canonicalUrl,
          alternateEnUrl: toAbsoluteUrl(enPath, origin),
          alternateZhUrl: toAbsoluteUrl(zhPath, origin),
          ogSiteName: PREFERRED_SITE_NAME,
          ogLocale,
          ogImage: toAbsoluteUrl(teamArticles[0]?.imageUrl ?? DEFAULT_OG_IMAGE, origin),
          ogType: 'website',
          robots: teamArticles.length > 0 ? 'index, follow' : 'noindex, follow',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: isZh ? team.nameZh : team.nameEn,
            description,
            url: canonicalUrl,
            isPartOf: websiteReference,
          },
        };
      }
    }

    // Dedicated VSSAA school page (e.g. /vssaa/point-grey, /vssaa/magee)
    if (route.section === 'vssaa' && route.vssaaSchoolSlug) {
      const school = getSchoolBySlug(route.vssaaSchoolSlug);
      if (school) {
        const enPath = getVssaaSchoolHref(school.slug, 'en');
        const zhPath = getVssaaSchoolHref(school.slug, 'zh');
        const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
        const schoolArticles = getVssaaArticlesForSchool(localizedArticles, school.slug);
        const isActive = school.enabled && schoolArticles.length > 0;
        const schoolName = isZh ? school.nameZh : school.nameEn;
        const description = isZh
          ? `PGPA 视觉新闻社独立学生摄影师拍摄的 ${school.nameZh} VSSAA 中学体育赛事报道与赛场图集（共 ${schoolArticles.length} 篇）。`
          : `Independent student-led VSSAA high school sports photography and match coverage featuring ${school.nameEn} by PGPA Visual Newsroom.`;
        return {
          title: isZh
            ? `${schoolName} · VSSAA 中学体育 — ${siteTitleBrand}`
            : `${schoolName} · VSSAA High School Sports — ${PREFERRED_SITE_NAME}`,
          description,
          canonicalUrl,
          alternateEnUrl: toAbsoluteUrl(enPath, origin),
          alternateZhUrl: toAbsoluteUrl(zhPath, origin),
          ogSiteName: PREFERRED_SITE_NAME,
          ogLocale,
          ogImage: toAbsoluteUrl(schoolArticles[0]?.imageUrl ?? DEFAULT_OG_IMAGE, origin),
          ogType: 'website',
          robots: isActive ? 'index, follow' : 'noindex, follow',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: `${schoolName} — VSSAA`,
            description,
            url: canonicalUrl,
            isPartOf: websiteReference,
          },
        };
      }
    }

    // Dedicated School Life school page (e.g. /school-life/point-grey, /school-life/magee)
    if (route.section === 'campus' && route.schoolLifeSchoolSlug) {
      const school = getSchoolBySlug(route.schoolLifeSchoolSlug);
      if (school) {
        const enPath = getSchoolLifeSchoolHref(school.slug, 'en');
        const zhPath = getSchoolLifeSchoolHref(school.slug, 'zh');
        const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
        const schoolArticles = getSchoolLifeArticlesForSchool(localizedArticles, school.slug);
        const isActive = school.enabled && schoolArticles.length > 0;
        const schoolName = isZh ? school.nameZh : school.nameEn;
        const description = isZh
          ? `PGPA 视觉新闻社独立学生摄影师拍摄的 ${school.nameZh} 校园生活、学生社团与校园活动纪实报道（共 ${schoolArticles.length} 篇）。`
          : `Independent student-led school life photography, clubs and campus events featuring ${school.nameEn} by PGPA Visual Newsroom.`;
        return {
          title: isZh
            ? `${schoolName} · 校园生活 — ${siteTitleBrand}`
            : `${schoolName} · School Life — ${PREFERRED_SITE_NAME}`,
          description,
          canonicalUrl,
          alternateEnUrl: toAbsoluteUrl(enPath, origin),
          alternateZhUrl: toAbsoluteUrl(zhPath, origin),
          ogSiteName: PREFERRED_SITE_NAME,
          ogLocale,
          ogImage: toAbsoluteUrl(schoolArticles[0]?.imageUrl ?? DEFAULT_OG_IMAGE, origin),
          ogType: 'website',
          robots: isActive ? 'index, follow' : 'noindex, follow',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: `${schoolName} — ${isZh ? '校园生活' : 'School Life'}`,
            description,
            url: canonicalUrl,
            isPartOf: websiteReference,
          },
        };
      }
    }

    const sectionTitles: Record<
      string,
      { en: string; zh: string; descEn: string; descZh: string; robots?: RobotsDirective }
    > = {
      vssaa: {
        en: 'VSSAA High School Sports',
        zh: 'VSSAA 中学体育',
        descEn:
          'Independent student-led visual journalism covering Vancouver Secondary Schools’ Athletic Association (VSSAA) competitions across Vancouver.',
        descZh:
          '由学生摄影师独立记录温哥华公立中学体育协会（VSSAA）校际赛事与校园体育图集。',
      },
      campus: {
        en: 'School Life',
        zh: '校园生活',
        descEn:
          'Student life, clubs, assemblies, cultural events and creative photography from Vancouver secondary schools by PGPA Visual Newsroom.',
        descZh: '记录温哥华各中学的学生社团、校园活动、集会演出与校园创意影像。',
      },
      'pro-sports': {
        en: 'Pro Sports',
        zh: '职业体育',
        descEn:
          'Professional sports matchday photography across Metro Vancouver covering Vancouver Canadians, Vancouver Rise FC, Vancouver FC and BC Lions.',
        descZh:
          '大温哥华职业体育原创赛场摄影，涵盖 Vancouver Canadians、Vancouver Rise FC、Vancouver FC 与 BC Lions。',
      },
      ubc: {
        en: 'UBC Thunderbirds',
        zh: 'UBC 雷鸟队',
        descEn:
          'UBC Thunderbirds university athletics and Canada West sideline photography from Thunderbird Stadium in Vancouver.',
        descZh: 'UBC 雷鸟队 Canada West 大学体育原创赛场摄影与战报。',
      },
      'supporter-culture': {
        en: 'Vancouver Southsiders',
        zh: 'Vancouver Southsiders',
        descEn:
          'Independent PGPA street photography covering Vancouver Southsiders, matchday marches and supporter life across downtown Vancouver.',
        descZh: 'PGPA 独立记录 Vancouver Southsiders 赛前游行、看台氛围与温哥华街头球迷文化。',
      },
      latest: {
        en: 'Chronological Archive',
        zh: '时间线归档',
        descEn:
          'Chronological archive index of published visual dispatches from PGPA Visual Newsroom across Metro Vancouver.',
        descZh: '按时间排列的 PGPA 视觉新闻社报道归档索引。',
        robots: 'noindex, follow',
      },
      cityscapes: {
        en: 'Photo Essays',
        zh: '城市景观',
        descEn:
          'Photo essays and cityscape photography documenting Metro Vancouver, alpine landscapes and urban architecture through single-frame visual storytelling.',
        descZh: '大温哥华、海岸山脉、西雅图、北京与上海的城市景观与自然风光摄影作品集。',
      },
      posters: {
        en: 'STORMFRAME Poster Folio',
        zh: 'STORMFRAME 海报展',
        descEn:
          'Curated editorial poster folio designed from original PGPA Visual Newsroom sports and urban photography.',
        descZh: '基于 PGPA 原创体育与城市摄影作品编排的 STORMFRAME 限量海报展。',
      },
    };

    const meta = sectionTitles[route.section];
    const enPath = getSectionHref(route.section, 'en');
    const zhPath = getSectionHref(route.section, 'zh');
    const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
    if (meta) {
      const description = isZh ? meta.descZh : meta.descEn;
      return {
        title: `${isZh ? meta.zh : meta.en} — ${siteTitleBrand}`,
        description,
        canonicalUrl,
        alternateEnUrl: toAbsoluteUrl(enPath, origin),
        alternateZhUrl: toAbsoluteUrl(zhPath, origin),
        ogSiteName: PREFERRED_SITE_NAME,
        ogLocale,
        ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
        ogType: 'website',
        robots: meta.robots ?? 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: isZh ? meta.zh : meta.en,
          description,
          url: canonicalUrl,
          isPartOf: websiteReference,
        },
      };
    }
  }

  if (route.kind === 'search') {
    const query = route.searchQuery?.trim() || route.topic?.trim();
    const enPath = '/search';
    const zhPath = '/zh/search';
    const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
    const title = query
      ? isZh
        ? `搜索“${query}” — ${siteTitleBrand}`
        : `Search “${query}” — ${PREFERRED_SITE_NAME}`
      : isZh
        ? `站内搜索 — ${siteTitleBrand}`
        : `Search Archive — ${PREFERRED_SITE_NAME}`;
    const description = isZh
      ? '在 PGPA 视觉新闻社站内检索原创报道、摄影师与 STORMFRAME 海报。'
      : 'Search published articles, photographers and STORMFRAME posters across PGPA Visual Newsroom.';
    return {
      title,
      description,
      canonicalUrl,
      alternateEnUrl: toAbsoluteUrl(enPath, origin),
      alternateZhUrl: toAbsoluteUrl(zhPath, origin),
      ogSiteName: PREFERRED_SITE_NAME,
      ogLocale,
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      robots: 'noindex, follow',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'SearchResultsPage',
        name: title,
        url: canonicalUrl,
        isPartOf: websiteReference,
      },
    };
  }

  if (route.kind === 'saved') {
    const enPath = '/saved';
    const zhPath = '/zh/saved';
    const canonicalUrl = toAbsoluteUrl(isZh ? zhPath : enPath, origin);
    const title = isZh ? `本地收藏列表 — ${siteTitleBrand}` : `Saved Reading List — ${PREFERRED_SITE_NAME}`;
    const description = isZh
      ? '当前浏览器本地保存的 PGPA 视觉新闻社报道收藏列表。'
      : 'Browser-local saved reading list for PGPA Visual Newsroom articles.';
    return {
      title,
      description,
      canonicalUrl,
      alternateEnUrl: toAbsoluteUrl(enPath, origin),
      alternateZhUrl: toAbsoluteUrl(zhPath, origin),
      ogSiteName: PREFERRED_SITE_NAME,
      ogLocale,
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      robots: 'noindex, follow',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        url: canonicalUrl,
        isPartOf: websiteReference,
      },
    };
  }

  if (route.kind === 'not-found') {
    const canonicalUrl = toAbsoluteUrl(route.pathname || '/404', origin);
    const title = isZh ? `页面未找到 (404) — ${siteTitleBrand}` : `Page Not Found (404) — ${PREFERRED_SITE_NAME}`;
    return {
      title,
      description: defaultDesc,
      canonicalUrl,
      alternateEnUrl: toAbsoluteUrl('/', origin),
      alternateZhUrl: toAbsoluteUrl('/zh', origin),
      ogSiteName: PREFERRED_SITE_NAME,
      ogLocale,
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
      ogType: 'website',
      robots: 'noindex, nofollow',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        url: canonicalUrl,
        isPartOf: websiteReference,
      },
    };
  }

  // Homepage (/ and /zh) — primary brand destination with authoritative WebSite JSON-LD
  return {
    title: isZh ? `${PREFERRED_SITE_NAME} — PGPA 视觉新闻社` : PREFERRED_SITE_NAME,
    description: defaultDesc,
    canonicalUrl: toAbsoluteUrl(isZh ? '/zh' : '/', origin),
    alternateEnUrl: toAbsoluteUrl('/', origin),
    alternateZhUrl: toAbsoluteUrl('/zh', origin),
    ogSiteName: PREFERRED_SITE_NAME,
    ogLocale,
    ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, origin),
    ogType: 'website',
    robots: 'index, follow',
    jsonLd: homeWebsiteJsonLd,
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

  replaceOrInsertMeta('name', 'robots', meta.robots);
  replaceOrInsertMeta('name', 'description', meta.description);
  replaceOrInsertMeta('property', 'og:site_name', meta.ogSiteName);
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

  // Strip any existing JSON-LD scripts to prevent duplicate or conflicting structured data
  html = html.replace(/\s*<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, '');
  const jsonLdScript = `<script id="pgpa-jsonld" type="application/ld+json">${escapeJsonLd(meta.jsonLd)}</script>`;
  html = html.replace('</head>', `    ${jsonLdScript}\n  </head>`);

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
    // Primary brand destination
    { enPath: '/', zhPath: '/zh', priority: '1.0' },
    // Primary navigation hierarchy
    { enPath: '/sports', zhPath: '/zh/sports', priority: '0.9' },
    { enPath: '/ubc', zhPath: '/zh/ubc', priority: '0.9' },
    { enPath: '/vssaa', zhPath: '/zh/vssaa', priority: '0.9' },
    ...getActiveVssaaSchools(articles).map((school) => ({
      enPath: getVssaaSchoolHref(school.slug, 'en'),
      zhPath: getVssaaSchoolHref(school.slug, 'zh'),
      priority: '0.8',
    })),
    { enPath: '/school-life', zhPath: '/zh/school-life', priority: '0.9' },
    ...getActiveSchoolLifeSchools(articles)
      .filter((school) => getSchoolLifeArticlesForSchool(articles, school.slug).length > 0)
      .map((school) => ({
        enPath: getSchoolLifeSchoolHref(school.slug, 'en'),
        zhPath: getSchoolLifeSchoolHref(school.slug, 'zh'),
        priority: '0.8',
      })),
    { enPath: '/supporters', zhPath: '/zh/supporters', priority: '0.8' },
    ...SUPPORTER_FEATURES_CONFIG.map((feature) => ({
      enPath: getSupporterFeatureHref(feature.slug, 'en'),
      zhPath: getSupporterFeatureHref(feature.slug, 'zh'),
      priority: '0.8',
    })),
    { enPath: '/photo-essays', zhPath: '/zh/photo-essays', priority: '0.9' },
    { enPath: '/posters', zhPath: '/zh/posters', priority: '0.8' },
    { enPath: '/selected-coverage', zhPath: '/zh/selected-coverage', priority: '0.9' },
    { enPath: '/about', zhPath: '/zh/about', priority: '0.9' },
    { enPath: '/contact', zhPath: '/zh/contact', priority: '0.9' },
    { enPath: '/contribute', zhPath: '/zh/contribute', priority: '0.8' },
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

  // Include only substantive contributor profiles (2+ works); exclude thin 1-item archives
  for (const author of getAllAuthors(articles, posters)) {
    if (!isAuthorProfileIndexable(author)) continue;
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
  return [
    'User-agent: *',
    'Allow: /',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Googlebot-Image',
    'Allow: /',
    '',
    `Sitemap: ${cleanOrigin}/sitemap.xml`,
    '',
  ].join('\n');
}
