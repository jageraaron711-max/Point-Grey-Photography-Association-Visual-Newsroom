import type {
  Article,
  CampusSubSection,
  ChannelId,
  Locale,
  NavSectionId,
  PhotoEssayFilter,
  PosterEdition,
  SportsSubSection,
} from '../types/editorial';

export type RouteKind =
  | 'home'
  | 'section'
  | 'article'
  | 'poster'
  | 'about'
  | 'contact'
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
  campusDivision?: CampusSubSection | 'all';
  essayCategory?: PhotoEssayFilter;
  articleId?: string;
  posterId?: string;
  frameIndex?: number;
  authorSlug?: string;
  searchQuery?: string;
  searchType?: 'all' | 'articles' | 'posters';
  topic?: string;
  langParam?: Locale;
  isLegacyArticleParam?: boolean;
}

export interface AuthorProfile {
  slug: string;
  name: string;
  roles: string[];
  articleCount: number;
  posterCount: number;
  articles: Article[];
  posters: PosterEdition[];
}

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
    case 'ubc-thunderbirds':
      return 'sports';
    case 'campus-sports':
    case 'campus-events':
      return 'campus-life';
    case 'cityscapes':
      return 'cityscapes';
  }
}

export function getSectionHref(section: NavSectionId): string {
  switch (section) {
    case 'latest':
      return '/latest';
    case 'sports':
      return '/sports';
    case 'campus-life':
      return '/campus';
    case 'cityscapes':
      return '/photo-essays';
    case 'posters':
      return '/posters';
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
  }
}

export function getArticleCanonicalPath(article: Pick<Article, 'channel' | 'slug' | 'id'>): string {
  const segment = getChannelPathSegment(article.channel);
  const slug = article.slug || article.id;
  return `/${segment}/${slug}`;
}

export function getPosterCanonicalPath(poster: Pick<PosterEdition, 'editionCode'>): string {
  return `/posters/${poster.editionCode}`;
}

export function getAuthorSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getAuthorHref(name: string): string {
  return `/authors/${getAuthorSlug(name)}`;
}

export function buildSearchHref(options: {
  q?: string;
  topic?: string;
  type?: 'all' | 'articles' | 'posters';
}): string {
  const params = new URLSearchParams();
  if (options.q?.trim()) params.set('q', options.q.trim());
  if (options.topic?.trim()) params.set('topic', options.topic.trim());
  if (options.type && options.type !== 'all') params.set('type', options.type);
  const qs = params.toString();
  return qs ? `/search?${qs}` : '/search';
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
        posterCount: 0,
        articles: [],
        posters: [],
      };
      map.set(slug, existing);
    }
    return existing;
  };

  for (const article of articles) {
    const entry = ensureAuthor(article.author);
    entry.articles.push(article);
    entry.articleCount = entry.articles.length;
    if (!entry.roles.includes('Photographer / Reporter')) {
      entry.roles.push('Photographer / Reporter');
    }
  }

  for (const poster of posters) {
    if (poster.photographer) {
      const photoAuthor = ensureAuthor(poster.photographer);
      if (!photoAuthor.posters.some((p) => p.id === poster.id)) {
        photoAuthor.posters.push(poster);
        photoAuthor.posterCount = photoAuthor.posters.length;
      }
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
      if (!designAuthor.roles.includes('Poster Design')) {
        designAuthor.roles.push('Poster Design');
      }
    }
  }

  return Array.from(map.values()).sort(
    (a, b) => b.articleCount + b.posterCount - (a.articleCount + a.posterCount) || a.name.localeCompare(b.name),
  );
}

export function parseRoute(
  urlInput: string,
  articles: Article[],
  posters: PosterEdition[],
): ParsedRoute {
  const url = urlInput.startsWith('http')
    ? new URL(urlInput)
    : new URL(urlInput, 'https://pgpa.local');

  const rawPath = url.pathname.replace(/\/+$/, '') || '/';
  const params = url.searchParams;
  const langRaw = params.get('lang');
  const langParam: Locale | undefined = langRaw === 'zh' || langRaw === 'en' ? langRaw : undefined;

  const frameRaw = params.get('frame');
  const parsedFrame = frameRaw ? Number.parseInt(frameRaw, 10) : NaN;
  const frameIndex = Number.isFinite(parsedFrame) && parsedFrame >= 1 ? parsedFrame - 1 : undefined;

  // Backward compatibility: support all 37 legacy /?article=<id> URLs anywhere
  const legacyArticleId = params.get('article')?.trim();
  if (legacyArticleId) {
    const matched = articles.find((a) => a.id === legacyArticleId || a.slug === legacyArticleId);
    if (matched) {
      return {
        kind: 'article',
        pathname: rawPath,
        articleId: matched.id,
        section: getSectionForChannel(matched.channel),
        frameIndex,
        langParam,
        isLegacyArticleParam: true,
      };
    }
    return {
      kind: 'not-found',
      pathname: rawPath,
      langParam,
    };
  }

  // Root front page
  if (rawPath === '/') {
    return { kind: 'home', pathname: '/', langParam };
  }

  // Static pages
  if (rawPath === '/latest') {
    return { kind: 'section', pathname: '/latest', section: 'latest', langParam };
  }
  if (rawPath === '/about') {
    return { kind: 'about', pathname: '/about', section: 'about', langParam };
  }
  if (rawPath === '/contact') {
    return { kind: 'contact', pathname: '/contact', section: 'contact', langParam };
  }
  if (rawPath === '/selected-coverage') {
    return { kind: 'selected-coverage', pathname: '/selected-coverage', langParam };
  }
  if (rawPath === '/saved') {
    return { kind: 'saved', pathname: '/saved', langParam };
  }
  if (rawPath === '/search') {
    const typeRaw = params.get('type');
    const searchType =
      typeRaw === 'articles' || typeRaw === 'posters' ? typeRaw : 'all';
    return {
      kind: 'search',
      pathname: '/search',
      searchQuery: params.get('q') ?? '',
      topic: params.get('topic') ?? '',
      searchType,
      langParam,
    };
  }

  // Sports section & divisions
  if (rawPath === '/sports' || rawPath === '/sports/pro' || rawPath === '/sports/ubc') {
    const divParam = params.get('division');
    let sportsDivision: SportsSubSection | 'all' = 'all';
    if (rawPath === '/sports/pro' || divParam === 'pro-sports') {
      sportsDivision = 'pro-sports';
    } else if (rawPath === '/sports/ubc' || divParam === 'ubc-thunderbirds') {
      sportsDivision = 'ubc-thunderbirds';
    }
    return {
      kind: 'section',
      pathname: rawPath,
      section: 'sports',
      sportsDivision,
      langParam,
    };
  }

  // Campus section & legacy /campus-life alias
  if (rawPath === '/campus' || rawPath === '/campus-life') {
    const divParam = params.get('division');
    const campusDivision: CampusSubSection | 'all' =
      divParam === 'campus-sports' || divParam === 'campus-events' ? divParam : 'all';
    return {
      kind: 'section',
      pathname: rawPath,
      section: 'campus-life',
      campusDivision,
      langParam,
    };
  }

  // Photo Essays section & legacy /cityscapes alias
  if (rawPath === '/photo-essays' || rawPath === '/cityscapes') {
    const catParam = params.get('category');
    const essayCategory: PhotoEssayFilter =
      catParam === 'urban' || catParam === 'nature' ? catParam : 'all';
    return {
      kind: 'section',
      pathname: rawPath,
      section: 'cityscapes',
      essayCategory,
      langParam,
    };
  }

  // Posters section & individual poster editions (/posters/SF-01)
  if (rawPath === '/posters') {
    return { kind: 'section', pathname: '/posters', section: 'posters', langParam };
  }
  if (rawPath.startsWith('/posters/')) {
    const code = decodeURIComponent(rawPath.slice('/posters/'.length)).trim();
    const matchedPoster = posters.find(
      (p) => p.editionCode.toLowerCase() === code.toLowerCase() || p.id.toLowerCase() === code.toLowerCase(),
    );
    if (matchedPoster) {
      return {
        kind: 'poster',
        pathname: rawPath,
        section: 'posters',
        posterId: matchedPoster.id,
        langParam,
      };
    }
    return { kind: 'not-found', pathname: rawPath, langParam };
  }

  // Author pages (/authors/aaron-peng)
  if (rawPath.startsWith('/authors/')) {
    const slug = decodeURIComponent(rawPath.slice('/authors/'.length)).trim().toLowerCase();
    const authors = getAllAuthors(articles, posters);
    if (authors.some((a) => a.slug === slug)) {
      return {
        kind: 'author',
        pathname: rawPath,
        authorSlug: slug,
        langParam,
      };
    }
    return { kind: 'not-found', pathname: rawPath, langParam };
  }

  // Canonical article routes: /<segment>/<slug>
  const parts = rawPath.split('/').filter(Boolean);
  if (parts.length === 2) {
    const [segment, rawSlug] = parts;
    const slug = decodeURIComponent(rawSlug);
    if (['sports', 'campus', 'campus-life', 'photo-essays', 'cityscapes', 'article'].includes(segment)) {
      const matched = articles.find((a) => a.slug === slug || a.id === slug);
      if (matched) {
        return {
          kind: 'article',
          pathname: rawPath,
          articleId: matched.id,
          section: getSectionForChannel(matched.channel),
          frameIndex,
          langParam,
        };
      }
    }
  }

  return { kind: 'not-found', pathname: rawPath, langParam };
}
