import type {
  Article,
  CampusSubSection,
  ChannelId,
  Locale,
  NavSectionId,
  PhotoEssayFilter,
  PosterEdition,
  SchoolLifeCategoryId,
  SportsSubSection,
  VssaaAgeLevel,
  VssaaFilterState,
  VssaaGenderCategory,
} from '../types/editorial';
import {
  isValidContactTopic,
  parseStrictPositiveInt,
  type ContactTopicId,
} from '../config/siteConfig';
import {
  getProTeamById,
  getSchoolBySlug,
  getSchoolLifeCategoryById,
  getSupporterFeatureBySlug,
  getVssaaSportById,
  SUPPORTER_TOPICS_CONFIG,
  UBC_SPORTS_CONFIG,
  VSSAA_AGE_LEVELS_CONFIG,
  VSSAA_GENDERS_CONFIG,
} from '../config/sections';
import { getArticleSortTimestamp } from './editorialLogic';

export type RouteKind =
  | 'home'
  | 'section'
  | 'article'
  | 'poster'
  | 'about'
  | 'contact'
  | 'contribute'
  | 'selected-coverage'
  | 'author'
  | 'search'
  | 'saved'
  | 'not-found';

export interface ParsedRoute {
  kind: RouteKind;
  pathname: string;
  section?: NavSectionId;
  sportsDivision?: SportsSubSection | 'all';
  proTeamId?: string;
  ubcSportId?: string;
  supporterFeatureSlug?: string;
  supporterTopicId?: string;
  vssaaSchoolSlug?: string;
  vssaaFilters?: VssaaFilterState;
  schoolLifeSchoolSlug?: string;
  schoolLifeCategory?: SchoolLifeCategoryId | 'all';
  campusDivision?: CampusSubSection | 'all';
  essayCategory?: PhotoEssayFilter;
  articleId?: string;
  posterId?: string;
  frameIndex?: number;
  clipIndex?: number;
  authorSlug?: string;
  searchQuery?: string;
  searchType?: 'all' | 'articles' | 'posters';
  topic?: string;
  langParam?: Locale;
  hasExplicitLangQuery?: boolean;
  isChinesePath?: boolean;
  isLegacyArticleParam?: boolean;
  contactTopic?: ContactTopicId;
  contactRefUrl?: string;
  contactFrame?: number;
  contactClip?: number;
}

export interface AuthorProfile {
  slug: string;
  name: string;
  roles: string[];
  articleCount: number;
  photographyCount: number;
  reportingCount: number;
  posterCount: number;
  posterDesignCount: number;
  posterPhotoCount: number;
  articles: Article[];
  posters: PosterEdition[];
}

export function stripLocalePrefix(pathname: string): { path: string; isChinesePath: boolean } {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/zh') {
    return { path: '/', isChinesePath: true };
  }
  if (normalized.startsWith('/zh/')) {
    return { path: normalized.slice(3) || '/', isChinesePath: true };
  }
  return { path: normalized, isChinesePath: false };
}

export function getLocalizedPath(rawUrl: string, locale: Locale = 'en'): string {
  const parsed = rawUrl.startsWith('http')
    ? new URL(rawUrl)
    : new URL(rawUrl, 'https://pgpa.local');

  const { path } = stripLocalePrefix(parsed.pathname);
  const localizedPathname =
    locale === 'zh' ? (path === '/' ? '/zh' : `/zh${path}`) : path;

  // Remove redundant ?lang= query when switching path locale cleanly
  const params = new URLSearchParams(parsed.search);
  params.delete('lang');
  const qs = params.toString();
  const hash = parsed.hash || '';

  return `${localizedPathname}${qs ? `?${qs}` : ''}${hash}`;
}

/**
 * Preserves ALL existing canonical article path segments so zero indexed URLs ever break:
 * - campus-sports & campus-events keep `/campus/<slug>` (including VSSAA matches migrated from Campus Sports!)
 * - pro-sports & ubc-thunderbirds keep `/sports/<slug>`
 * - cityscapes keeps `/photo-essays/<slug>`
 */
export function getChannelPathSegment(channel: ChannelId): string {
  switch (channel) {
    case 'pro-sports':
    case 'ubc-thunderbirds':
      return 'sports';
    case 'campus-sports':
    case 'campus-events':
      return 'campus';
    case 'cityscapes':
      return 'photo-essays';
  }
}

export function getSectionForChannel(channel: ChannelId): NavSectionId {
  switch (channel) {
    case 'pro-sports':
      return 'pro-sports';
    case 'ubc-thunderbirds':
      return 'ubc';
    case 'campus-sports':
      return 'vssaa';
    case 'campus-events':
      return 'campus';
    case 'cityscapes':
      return 'cityscapes';
  }
}

export function getSectionForArticle(
  article: Pick<Article, 'primarySection' | 'channel'>,
): NavSectionId {
  if (article.primarySection === 'photo-essays') {
    return 'cityscapes';
  }
  return article.primarySection ?? getSectionForChannel(article.channel);
}

export function getSectionHref(section: NavSectionId, locale: Locale = 'en'): string {
  let base: string;
  switch (section) {
    case 'pro-sports':
      base = '/sports';
      break;
    case 'ubc':
      base = '/ubc';
      break;
    case 'vssaa':
      base = '/vssaa';
      break;
    case 'campus':
      base = '/school-life';
      break;
    case 'supporter-culture':
      base = '/supporters';
      break;
    case 'cityscapes':
      base = '/photo-essays';
      break;
    case 'posters':
      base = '/posters';
      break;
    case 'latest':
      base = '/latest';
      break;
    case 'about':
      base = '/about';
      break;
    case 'contact':
      base = '/contact';
      break;
    case 'contribute':
      base = '/contribute';
      break;
  }
  return locale === 'zh' ? `/zh${base}` : base;
}

export function getProTeamHref(teamId: string | 'all', locale: Locale = 'en'): string {
  const base = getSectionHref('pro-sports', locale);
  if (!teamId || teamId === 'all') return base;
  return `${base}?team=${encodeURIComponent(teamId)}`;
}

export function getUbcSportHref(sportId: string | 'all', locale: Locale = 'en'): string {
  const base = getSectionHref('ubc', locale);
  if (!sportId || sportId === 'all') return base;
  return `${base}?sport=${encodeURIComponent(sportId)}`;
}

export function getVssaaSchoolHref(
  schoolSlug?: string | null,
  locale: Locale = 'en',
  filters?: Omit<VssaaFilterState, 'schoolSlug'>,
): string {
  const basePath = schoolSlug
    ? `/vssaa/${encodeURIComponent(schoolSlug.trim().toLowerCase())}`
    : '/vssaa';
  const localized = locale === 'zh' ? `/zh${basePath}` : basePath;
  const params = new URLSearchParams();
  if (filters?.sport) params.set('sport', filters.sport);
  if (filters?.ageLevel) params.set('age', filters.ageLevel);
  if (filters?.genderCategory) params.set('gender', filters.genderCategory);
  if (filters?.season) params.set('season', filters.season);
  if (filters?.photographer) params.set('photographer', filters.photographer);
  const qs = params.toString();
  return qs ? `${localized}?${qs}` : localized;
}

export function getSchoolLifeSchoolHref(
  schoolSlug?: string | null,
  locale: Locale = 'en',
  categoryId?: SchoolLifeCategoryId | 'all',
): string {
  const basePath = schoolSlug
    ? `/school-life/${encodeURIComponent(schoolSlug.trim().toLowerCase())}`
    : '/school-life';
  const localized = locale === 'zh' ? `/zh${basePath}` : basePath;
  if (!categoryId || categoryId === 'all') return localized;
  return `${localized}?category=${encodeURIComponent(categoryId)}`;
}

export function getSchoolLifeHref(
  categoryId?: SchoolLifeCategoryId | 'all',
  locale: Locale = 'en',
  schoolSlug?: string | null,
): string {
  return getSchoolLifeSchoolHref(schoolSlug, locale, categoryId);
}

export function getContributeHref(locale: Locale = 'en'): string {
  return getSectionHref('contribute', locale);
}

export function getSupporterFeatureHref(slug: string, locale: Locale = 'en'): string {
  const base = `/supporters/${encodeURIComponent(slug)}`;
  return locale === 'zh' ? `/zh${base}` : base;
}

export function getSupporterTopicHref(
  topicId: string | 'all',
  featureSlug?: string,
  locale: Locale = 'en',
): string {
  const base = featureSlug
    ? getSupporterFeatureHref(featureSlug, locale)
    : getSectionHref('supporter-culture', locale);
  if (!topicId || topicId === 'all') return base;
  return `${base}?topic=${encodeURIComponent(topicId)}`;
}

export function getArticleCanonicalPath(
  article: Pick<Article, 'channel' | 'slug' | 'id'>,
  locale: Locale = 'en',
): string {
  const segment = getChannelPathSegment(article.channel);
  const slug = article.slug || article.id;
  const base = `/${segment}/${slug}`;
  return locale === 'zh' ? `/zh${base}` : base;
}

export function getPosterCanonicalPath(
  poster: Pick<PosterEdition, 'editionCode'>,
  locale: Locale = 'en',
): string {
  const base = `/posters/${poster.editionCode}`;
  return locale === 'zh' ? `/zh${base}` : base;
}

export function getAuthorSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getAuthorHref(name: string, locale: Locale = 'en'): string {
  const base = `/authors/${getAuthorSlug(name)}`;
  return locale === 'zh' ? `/zh${base}` : base;
}

export function buildSearchHref(
  options: {
    q?: string;
    topic?: string;
    type?: 'all' | 'articles' | 'posters';
    locale?: Locale;
  },
  localeArg?: Locale,
): string {
  const params = new URLSearchParams();
  if (options.q?.trim()) params.set('q', options.q.trim());
  if (options.topic?.trim()) params.set('topic', options.topic.trim());
  if (options.type && options.type !== 'all') params.set('type', options.type);
  const qs = params.toString();
  const effectiveLocale = localeArg ?? options.locale ?? 'en';
  const base = effectiveLocale === 'zh' ? '/zh/search' : '/search';
  return qs ? `${base}?${qs}` : base;
}

export function getAllAuthors(articles: Article[], posters: PosterEdition[]): AuthorProfile[] {
  const map = new Map<string, AuthorProfile>();

  const ensureAuthor = (name: string) => {
    const slug = getAuthorSlug(name);
    let existing = map.get(slug);
    if (!existing) {
      existing = {
        slug,
        name,
        roles: [],
        articleCount: 0,
        photographyCount: 0,
        reportingCount: 0,
        posterCount: 0,
        posterDesignCount: 0,
        posterPhotoCount: 0,
        articles: [],
        posters: [],
      };
      map.set(slug, existing);
    }
    return existing;
  };

  for (const article of articles) {
    const hasExplicitPhotographers = Array.isArray(article.photographers);
    const photographerNames = hasExplicitPhotographers
      ? article.photographers!
      : [article.author];

    const authorEntry = ensureAuthor(article.author);
    if (!authorEntry.articles.some((a) => a.id === article.id)) {
      authorEntry.articles.push(article);
      authorEntry.articleCount = authorEntry.articles.length;
    }

    const authorIsPhotographer = photographerNames.includes(article.author);
    if (authorIsPhotographer) {
      authorEntry.photographyCount += 1;
      if (!authorEntry.roles.includes('Photography')) {
        authorEntry.roles.push('Photography');
      }
    } else {
      authorEntry.reportingCount += 1;
      const roleLabel = article.videoMeta ? 'Reporting & Video Editing' : 'Reporting';
      if (!authorEntry.roles.includes(roleLabel)) {
        authorEntry.roles.push(roleLabel);
      }
    }

    for (const photog of photographerNames) {
      if (photog === article.author) continue;
      const pEntry = ensureAuthor(photog);
      if (!pEntry.articles.some((a) => a.id === article.id)) {
        pEntry.articles.push(article);
        pEntry.articleCount = pEntry.articles.length;
      }
      pEntry.photographyCount += 1;
      if (!pEntry.roles.includes('Photography')) {
        pEntry.roles.push('Photography');
      }
    }
  }

  for (const poster of posters) {
    if (poster.photographer) {
      const photoAuthor = ensureAuthor(poster.photographer);
      if (!photoAuthor.posters.some((p) => p.id === poster.id)) {
        photoAuthor.posters.push(poster);
        photoAuthor.posterCount = photoAuthor.posters.length;
      }
      photoAuthor.posterPhotoCount += 1;
      if (!photoAuthor.roles.includes('Photography')) {
        photoAuthor.roles.push('Photography');
      }
    }
    if (poster.designer) {
      const designAuthor = ensureAuthor(poster.designer);
      if (!designAuthor.posters.some((p) => p.id === poster.id)) {
        designAuthor.posters.push(poster);
        designAuthor.posterCount = designAuthor.posters.length;
      }
      designAuthor.posterDesignCount += 1;
      if (!designAuthor.roles.includes('Poster Design')) {
        designAuthor.roles.push('Poster Design');
      }
    }
  }

  for (const profile of map.values()) {
    profile.articles.sort((a, b) => {
      const tsA = getArticleSortTimestamp(a);
      const tsB = getArticleSortTimestamp(b);
      if (tsA !== null && tsB !== null && tsB !== tsA) return tsB - tsA;
      if (tsA !== null && tsB === null) return -1;
      if (tsA === null && tsB !== null) return 1;
      return a.minutesAgo - b.minutesAgo;
    });
  }

  return Array.from(map.values()).sort(
    (a, b) =>
      b.articleCount + b.posterCount - (a.articleCount + a.posterCount) ||
      a.name.localeCompare(b.name),
  );
}

function parseVssaaQueryFilters(params: URLSearchParams, schoolSlug?: string): VssaaFilterState {
  const sportRaw = params.get('sport')?.trim().toLowerCase();
  const sport = getVssaaSportById(sportRaw)?.id;

  const ageRaw = params.get('age')?.trim().toLowerCase();
  const ageLevel = VSSAA_AGE_LEVELS_CONFIG.find((a) => a.id === ageRaw)?.id as
    | VssaaAgeLevel
    | undefined;

  const genderRaw = params.get('gender')?.trim().toLowerCase();
  const genderCategory = VSSAA_GENDERS_CONFIG.find((g) => g.id === genderRaw)?.id as
    | VssaaGenderCategory
    | undefined;

  const season = params.get('season')?.trim() || undefined;
  const photographer = params.get('photographer')?.trim() || undefined;

  return {
    ...(schoolSlug ? { schoolSlug } : {}),
    ...(sport ? { sport } : {}),
    ...(ageLevel ? { ageLevel } : {}),
    ...(genderCategory ? { genderCategory } : {}),
    ...(season ? { season } : {}),
    ...(photographer ? { photographer } : {}),
  };
}

export function parseRoute(
  urlInput: string,
  articles: Article[],
  posters: PosterEdition[],
): ParsedRoute {
  const url = urlInput.startsWith('http')
    ? new URL(urlInput)
    : new URL(urlInput, 'https://pgpa.local');

  const originalPath = url.pathname.replace(/\/+$/, '') || '/';
  const { path: rawPath, isChinesePath } = stripLocalePrefix(originalPath);
  const params = url.searchParams;
  const langRaw = params.get('lang');
  const explicitLang: Locale | undefined =
    langRaw === 'zh' || langRaw === 'en' ? langRaw : undefined;
  const hasExplicitLangQuery = Boolean(explicitLang);
  const langParam: Locale = explicitLang ?? (isChinesePath ? 'zh' : 'en');

  const parsedFrame = parseStrictPositiveInt(params.get('frame'));
  const frameIndex = parsedFrame !== undefined ? parsedFrame - 1 : undefined;
  const parsedClip = parseStrictPositiveInt(params.get('clip'));
  const clipIndex = parsedClip !== undefined ? parsedClip - 1 : undefined;

  // Backward compatibility: support all legacy /?article=<id> URLs anywhere
  const legacyArticleId = params.get('article')?.trim();
  if (legacyArticleId) {
    const matched = articles.find((a) => a.id === legacyArticleId || a.slug === legacyArticleId);
    if (matched) {
      return {
        kind: 'article',
        pathname: originalPath,
        articleId: matched.id,
        section: getSectionForArticle(matched),
        frameIndex,
        clipIndex,
        langParam,
        hasExplicitLangQuery,
        isChinesePath,
        isLegacyArticleParam: true,
      };
    }
    return {
      kind: 'not-found',
      pathname: originalPath,
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }

  // Root front page
  if (rawPath === '/') {
    return { kind: 'home', pathname: originalPath, langParam, hasExplicitLangQuery, isChinesePath };
  }

  // Static pages
  if (rawPath === '/latest') {
    return {
      kind: 'section',
      pathname: originalPath,
      section: 'latest',
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }
  if (rawPath === '/about') {
    return {
      kind: 'about',
      pathname: originalPath,
      section: 'about',
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }
  if (rawPath === '/contribute') {
    return {
      kind: 'contribute',
      pathname: originalPath,
      section: 'contribute',
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }
  if (rawPath === '/contact') {
    const topicRaw = params.get('topic');
    const contactTopic = isValidContactTopic(topicRaw) ? topicRaw : undefined;
    const contactRefUrl = params.get('url')?.trim() || undefined;
    return {
      kind: 'contact',
      pathname: originalPath,
      section: 'contact',
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
      contactTopic,
      contactRefUrl,
      contactFrame: parsedFrame,
      contactClip: parsedClip,
    };
  }
  if (rawPath === '/selected-coverage') {
    return {
      kind: 'selected-coverage',
      pathname: originalPath,
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }
  if (rawPath === '/saved') {
    return { kind: 'saved', pathname: originalPath, langParam, hasExplicitLangQuery, isChinesePath };
  }
  if (rawPath === '/search') {
    const typeRaw = params.get('type');
    const searchType = typeRaw === 'articles' || typeRaw === 'posters' ? typeRaw : 'all';
    return {
      kind: 'search',
      pathname: originalPath,
      searchQuery: params.get('q') ?? '',
      topic: params.get('topic') ?? '',
      searchType,
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }

  // VSSAA High School Sports (/vssaa and /vssaa/<school-slug>)
  if (rawPath === '/vssaa') {
    return {
      kind: 'section',
      pathname: originalPath,
      section: 'vssaa',
      vssaaFilters: parseVssaaQueryFilters(params),
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }
  if (rawPath.startsWith('/vssaa/')) {
    const slugRaw = decodeURIComponent(rawPath.slice('/vssaa/'.length)).trim().toLowerCase();
    const matchedSchool = getSchoolBySlug(slugRaw);
    if (matchedSchool && matchedSchool.enabled) {
      return {
        kind: 'section',
        pathname: originalPath,
        section: 'vssaa',
        vssaaSchoolSlug: matchedSchool.slug,
        vssaaFilters: parseVssaaQueryFilters(params, matchedSchool.slug),
        langParam,
        hasExplicitLangQuery,
        isChinesePath,
      };
    }
    // Check if an article slug was navigated under /vssaa/<slug>
    const matchedArticle = articles.find((a) => a.slug === slugRaw || a.id === slugRaw);
    if (matchedArticle) {
      return {
        kind: 'article',
        pathname: originalPath,
        articleId: matchedArticle.id,
        section: getSectionForArticle(matchedArticle),
        frameIndex,
        clipIndex,
        langParam,
        hasExplicitLangQuery,
        isChinesePath,
      };
    }
    return {
      kind: 'not-found',
      pathname: originalPath,
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }

  // UBC primary section (/ubc) + legacy /sports/ubc and /sports?division=ubc-thunderbirds
  if (
    rawPath === '/ubc' ||
    rawPath === '/sports/ubc' ||
    (rawPath === '/sports' && params.get('division') === 'ubc-thunderbirds')
  ) {
    const sportRaw = params.get('sport')?.trim().toLowerCase();
    const validSport =
      sportRaw && UBC_SPORTS_CONFIG.some((s) => s.id === sportRaw) ? sportRaw : undefined;
    return {
      kind: 'section',
      pathname: originalPath,
      section: 'ubc',
      ubcSportId: validSport,
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }

  // Pro Sports primary section (/sports, /sports/pro, /sports?team=...)
  if (rawPath === '/sports' || rawPath === '/sports/pro') {
    const teamRaw = params.get('team')?.trim().toLowerCase();
    const matchedTeam = getProTeamById(teamRaw);
    return {
      kind: 'section',
      pathname: originalPath,
      section: 'pro-sports',
      sportsDivision: 'pro-sports',
      proTeamId: matchedTeam?.id,
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }

  // Supporter Culture primary section (/supporters & /supporters/<feature-slug>)
  if (rawPath === '/supporters') {
    const topicRaw = params.get('topic')?.trim().toLowerCase();
    const validTopic =
      topicRaw && SUPPORTER_TOPICS_CONFIG.some((t) => t.id === topicRaw) ? topicRaw : undefined;
    return {
      kind: 'section',
      pathname: originalPath,
      section: 'supporter-culture',
      supporterTopicId: validTopic,
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }
  if (rawPath.startsWith('/supporters/')) {
    const featureSlugRaw = decodeURIComponent(rawPath.slice('/supporters/'.length)).trim();
    const matchedFeature = getSupporterFeatureBySlug(featureSlugRaw);
    if (matchedFeature) {
      const topicRaw = params.get('topic')?.trim().toLowerCase();
      const validTopic =
        topicRaw && SUPPORTER_TOPICS_CONFIG.some((t) => t.id === topicRaw) ? topicRaw : undefined;
      return {
        kind: 'section',
        pathname: originalPath,
        section: 'supporter-culture',
        supporterFeatureSlug: matchedFeature.slug,
        supporterTopicId: validTopic,
        langParam,
        hasExplicitLangQuery,
        isChinesePath,
      };
    }
    const matchedArticle = articles.find(
      (a) => a.slug === featureSlugRaw || a.id === featureSlugRaw,
    );
    if (matchedArticle) {
      return {
        kind: 'article',
        pathname: originalPath,
        articleId: matchedArticle.id,
        section: getSectionForArticle(matchedArticle),
        frameIndex,
        clipIndex,
        langParam,
        hasExplicitLangQuery,
        isChinesePath,
      };
    }
    return {
      kind: 'not-found',
      pathname: originalPath,
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }

  // School Life primary section (/school-life & backward-compatible aliases /campus, /campus-life)
  // Legacy /campus?division=campus-sports redirects cleanly into VSSAA!
  if (rawPath === '/school-life' || rawPath === '/campus' || rawPath === '/campus-life') {
    const divParam = params.get('division');
    if (divParam === 'campus-sports') {
      return {
        kind: 'section',
        pathname: originalPath,
        section: 'vssaa',
        vssaaFilters: {},
        langParam,
        hasExplicitLangQuery,
        isChinesePath,
      };
    }
    const catParam = params.get('category')?.trim().toLowerCase();
    const matchedCategory = getSchoolLifeCategoryById(catParam)?.id;
    const campusDivision: CampusSubSection | 'all' =
      divParam === 'campus-events' ? 'campus-events' : 'all';
    return {
      kind: 'section',
      pathname: originalPath,
      section: 'campus',
      schoolLifeCategory: matchedCategory ?? 'all',
      campusDivision,
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }
  if (rawPath.startsWith('/school-life/')) {
    const slugRaw = decodeURIComponent(rawPath.slice('/school-life/'.length)).trim().toLowerCase();
    const matchedSchool = getSchoolBySlug(slugRaw);
    if (matchedSchool && matchedSchool.enabled) {
      const catParam = params.get('category')?.trim().toLowerCase();
      const matchedCategory = getSchoolLifeCategoryById(catParam)?.id;
      return {
        kind: 'section',
        pathname: originalPath,
        section: 'campus',
        schoolLifeSchoolSlug: matchedSchool.slug,
        schoolLifeCategory: matchedCategory ?? 'all',
        langParam,
        hasExplicitLangQuery,
        isChinesePath,
      };
    }
    const matchedArticle = articles.find((a) => a.slug === slugRaw || a.id === slugRaw);
    if (matchedArticle) {
      return {
        kind: 'article',
        pathname: originalPath,
        articleId: matchedArticle.id,
        section: getSectionForArticle(matchedArticle),
        frameIndex,
        clipIndex,
        langParam,
        hasExplicitLangQuery,
        isChinesePath,
      };
    }
    return {
      kind: 'not-found',
      pathname: originalPath,
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }

  // Photo Essays / Cityscapes section
  if (rawPath === '/photo-essays' || rawPath === '/cityscapes') {
    const catParam = params.get('category');
    const essayCategory: PhotoEssayFilter =
      catParam === 'urban' || catParam === 'nature' ? catParam : 'all';
    return {
      kind: 'section',
      pathname: originalPath,
      section: 'cityscapes',
      essayCategory,
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }

  // Posters section & individual poster editions (/posters/SF-01)
  if (rawPath === '/posters') {
    return {
      kind: 'section',
      pathname: originalPath,
      section: 'posters',
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }
  if (rawPath.startsWith('/posters/')) {
    const code = decodeURIComponent(rawPath.slice('/posters/'.length)).trim();
    const matchedPoster = posters.find(
      (p) =>
        p.editionCode.toLowerCase() === code.toLowerCase() ||
        p.id.toLowerCase() === code.toLowerCase(),
    );
    if (matchedPoster) {
      return {
        kind: 'poster',
        pathname: originalPath,
        section: 'posters',
        posterId: matchedPoster.id,
        langParam,
        hasExplicitLangQuery,
        isChinesePath,
      };
    }
    return {
      kind: 'not-found',
      pathname: originalPath,
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }

  // Author pages (/authors/aaron-peng)
  if (rawPath.startsWith('/authors/')) {
    const slug = decodeURIComponent(rawPath.slice('/authors/'.length)).trim().toLowerCase();
    const authors = getAllAuthors(articles, posters);
    if (authors.some((a) => a.slug === slug)) {
      return {
        kind: 'author',
        pathname: originalPath,
        authorSlug: slug,
        langParam,
        hasExplicitLangQuery,
        isChinesePath,
      };
    }
    return {
      kind: 'not-found',
      pathname: originalPath,
      langParam,
      hasExplicitLangQuery,
      isChinesePath,
    };
  }

  // Canonical article routes: /<segment>/<slug>
  const parts = rawPath.split('/').filter(Boolean);
  if (parts.length === 2) {
    const [segment, rawSlug] = parts;
    const slug = decodeURIComponent(rawSlug);
    if (
      [
        'sports',
        'campus',
        'campus-life',
        'school-life',
        'vssaa',
        'photo-essays',
        'cityscapes',
        'article',
        'ubc',
      ].includes(segment)
    ) {
      const matched = articles.find((a) => a.slug === slug || a.id === slug);
      if (matched) {
        return {
          kind: 'article',
          pathname: originalPath,
          articleId: matched.id,
          section: getSectionForArticle(matched),
          frameIndex,
          clipIndex,
          langParam,
          hasExplicitLangQuery,
          isChinesePath,
        };
      }
    }
  }

  return { kind: 'not-found', pathname: originalPath, langParam, hasExplicitLangQuery, isChinesePath };
}
