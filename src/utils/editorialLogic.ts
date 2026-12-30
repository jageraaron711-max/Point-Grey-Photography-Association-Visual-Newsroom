import type {
  AlertFrequency,
  Article,
  ChannelId,
  Locale,
  PhotoEssayFilter,
  PosterEdition,
  SubscriberRecord,
  ThemeMode,
} from '../types/editorial';
import { getArticleCanonicalPath } from './router';

export type TimestampStyle = 'compact' | 'editorial';

export function formatRelativeTime(minutesAgo: number, style: TimestampStyle = 'editorial'): string {
  const safeMinutes = Math.max(1, Math.floor(minutesAgo));

  if (safeMinutes < 60) {
    return style === 'compact'
      ? `${safeMinutes}m ago`
      : `${safeMinutes} ${safeMinutes === 1 ? 'min' : 'mins'} ago`;
  }

  const hours = Math.floor(safeMinutes / 60);
  if (hours < 24) {
    if (style === 'compact') {
      return `${hours}h ago`;
    }
    return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
  }

  const days = Math.floor(hours / 24);
  if (style === 'compact') {
    return `${days}d ago`;
  }
  return `${days} ${days === 1 ? 'day' : 'days'} ago`;
}

/**
 * Formats an ISO date string (`YYYY-MM-DD` or full ISO timestamp) in `America/Vancouver`.
 */
export function formatVancouverDate(
  iso: string | undefined,
  locale: Locale = 'en',
): string | null {
  if (!iso) return null;
  const trimmed = iso.trim();
  if (!trimmed) return null;

  // Date-only YYYY-MM-DD: parse at noon Pacific to prevent timezone date shifting.
  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  const parsed = dateOnlyMatch
    ? new Date(`${trimmed}T12:00:00-08:00`)
    : new Date(trimmed);

  if (Number.isNaN(parsed.getTime())) return null;

  const formatter = new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-CA', {
    timeZone: 'America/Vancouver',
    year: 'numeric',
    month: locale === 'zh' ? 'long' : 'short',
    day: 'numeric',
  });

  return formatter.format(parsed);
}

export function getArticleSortTimestamp(article: Pick<Article, 'publishedAt' | 'eventDate'>): number | null {
  const raw = article.publishedAt ?? article.eventDate;
  if (!raw) return null;
  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? `${raw}T12:00:00-08:00` : raw;
  const ts = Date.parse(normalized);
  return Number.isNaN(ts) ? null : ts;
}

/**
 * Sorts articles strictly chronologically (newest verified publishedAt/eventDate first).
 * Dated articles always precede undated archive dispatches; ties preserve deterministic recency via minutesAgo.
 */
export function sortArticlesByDateDesc<T extends Pick<Article, 'publishedAt' | 'eventDate' | 'minutesAgo'>>(
  items: readonly T[],
): T[] {
  return [...items].sort((a, b) => {
    const tsA = getArticleSortTimestamp(a);
    const tsB = getArticleSortTimestamp(b);
    if (tsA !== null && tsB !== null && tsB !== tsA) {
      return tsB - tsA;
    }
    if (tsA !== null && tsB === null) return -1;
    if (tsA === null && tsB !== null) return 1;
    return a.minutesAgo - b.minutesAgo;
  });
}

export interface ArticleFilterOptions {
  channel?: ChannelId | 'front-page';
  topic?: string | null;
  query?: string;
  essayCategory?: PhotoEssayFilter;
}

export function filterArticles(articles: Article[], options: ArticleFilterOptions): Article[] {
  const { channel, topic, query, essayCategory } = options;
  const normalizedQuery = (query ?? '').trim().toLowerCase();
  const normalizedTopic = (topic ?? '').trim().toLowerCase();

  return articles.filter((article) => {
    if (channel && channel !== 'front-page' && article.channel !== channel) {
      return false;
    }

    if (essayCategory && essayCategory !== 'all' && article.channel === 'cityscapes') {
      if (article.essaySubCategory !== essayCategory) {
        return false;
      }
    }

    if (normalizedTopic) {
      const hasTopic = article.topics.some((t) => t.toLowerCase() === normalizedTopic);
      if (!hasTopic) {
        return false;
      }
    }

    if (normalizedQuery) {
      const haystack = [
        article.headline,
        article.deck,
        article.author,
        article.venue ?? '',
        article.categoryLabel,
        article.seriesLabel ?? '',
        article.eventDate ?? '',
        ...article.topics,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

const BILINGUAL_SEARCH_SYNONYMS: Record<string, string[]> = {
  whitecaps: ['白浪', '白浪队', 'whitecaps', 'southsiders', 'vancouver southsiders'],
  白浪: ['whitecaps', '白浪', '白浪队', 'southsiders'],
  白浪队: ['whitecaps', '白浪', 'southsiders'],
  southsiders: ['vancouver southsiders', 'southsiders', 'whitecaps', '白浪', '球迷文化'],
  'vancouver southsiders': ['vancouver southsiders', 'southsiders', 'whitecaps', '白浪'],
  'rain city brigade': ['rain city brigade', 'southsiders', 'whitecaps'],
  'the sisters': ['the sisters', 'southsiders', 'whitecaps'],
  supporters: ['supporter culture', 'southsiders', '球迷文化', '游行'],
  'supporter culture': ['supporter culture', 'southsiders', '球迷文化'],
  球迷文化: ['supporter culture', 'southsiders', '球迷文化', '白浪'],
  游行: ['march', 'southsiders', '游行'],
  canadians: ['加拿大人', '加拿大人队', 'nat bailey', 'vancouver canadians'],
  加拿大人: ['canadians', '加拿大人队', 'vancouver canadians'],
  thunderbirds: ['雷鸟', '雷鸟队', 'ubc', 'ubc thunderbirds'],
  雷鸟: ['thunderbirds', 'ubc', 'ubc thunderbirds'],
  ubc: ['ubc', 'ubc thunderbirds', '雷鸟', '雷鸟队'],
  pg: ['point grey', 'point grey secondary', 'point-grey', 'greyhounds'],
  pgss: ['point grey', 'point grey secondary', 'point-grey'],
  'point grey': ['point grey', 'point grey secondary', 'point-grey'],
  'point grey secondary': ['point grey', 'point grey secondary', 'point-grey'],
  magee: ['magee', 'magee secondary'],
  'magee secondary': ['magee', 'magee secondary'],
  vssaa: [
    'vssaa',
    'vancouver secondary schools athletic association',
    'high school sports',
    '中学体育',
  ],
  'vancouver secondary schools athletic association': ['vssaa'],
  中学体育: ['vssaa', '中学体育'],
  'school life': ['school life', '校园生活', 'stuco', 'clubs'],
  校园生活: ['school life', '校园生活'],
  vancouverfc: ['温哥华 fc', 'vancouver fc'],
  'vancouver fc': ['温哥华 fc', '温哥华fc', 'vfc'],
  '温哥华 fc': ['vancouver fc', 'vfc'],
  温哥华fc: ['vancouver fc', 'vfc'],
  rise: ['rise', '温哥华 rise', 'vancouver rise fc'],
  lions: ['bc lions', '雄狮'],
  volleyball: ['排球', 'volleyball'],
  排球: ['volleyball', '排球'],
  'field hockey': ['曲棍球', 'field hockey', 'field-hockey'],
  曲棍球: ['field hockey', 'field-hockey', '曲棍球'],
  soccer: ['足球', 'soccer'],
  足球: ['soccer', '足球'],
  stormframe: ['stormframe', '海报', 'poster', 'sf-01', 'sf-02', 'sf-03', 'sf-04', 'sf-05', 'sf-06'],
  海报: ['stormframe', 'poster', '海报'],
  poster: ['stormframe', 'poster', '海报'],
};

function matchesAliasKey(normalized: string, key: string): boolean {
  if (normalized === key) return true;
  // Short Latin abbreviations (<= 3 chars like 'pg', 'ubc') require word boundaries to prevent false positives
  if (/^[a-z0-9]{1,3}$/.test(key)) {
    const regex = new RegExp(`(^|[\\s\\-/·])${key}($|[\\s\\-/·])`, 'i');
    return regex.test(normalized);
  }
  return normalized.includes(key);
}

function expandBilingualTerms(rawQuery: string): string[] {
  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) return [];

  const terms = new Set<string>([normalized]);
  for (const [key, aliases] of Object.entries(BILINGUAL_SEARCH_SYNONYMS)) {
    if (matchesAliasKey(normalized, key)) {
      for (const alias of aliases) {
        terms.add(alias.toLowerCase());
      }
    }
  }
  return Array.from(terms);
}

export interface UnifiedSearchResult {
  articles: Article[];
  posters: PosterEdition[];
  totalArticlesCount: number;
  totalPostersCount: number;
}

export interface UnifiedSearchOptions {
  query?: string;
  topic?: string | null;
  type?: 'all' | 'articles' | 'posters';
}

const SCHOOL_SEARCH_LABELS: Record<string, string> = {
  'point-grey': 'point grey point grey secondary pg pgss greyhounds',
  magee: 'magee magee secondary',
  kitsilano: 'kitsilano kitsilano secondary kits',
  'lord-byng': 'lord byng lord byng secondary byng',
  churchill: 'churchill winston churchill sir winston churchill secondary',
  'eric-hamber': 'eric hamber eric hamber secondary hamber',
  'prince-of-wales': 'prince of wales prince of wales secondary pw',
  'university-hill': 'university hill university hill secondary uhill',
  'vancouver-technical': 'vancouver technical vantech van tech',
  templeton: 'templeton templeton secondary',
};

/**
 * Shared bilingual EN+ZH search across all articles and STORMFRAME posters,
 * deduplicated by stable ID so searching in either language returns consistent hits.
 */
export function searchNewsroom(
  articlesEn: Article[],
  articlesZh: Article[],
  postersEn: PosterEdition[],
  postersZh: PosterEdition[],
  displayLocale: Locale,
  options: UnifiedSearchOptions,
): UnifiedSearchResult {
  const rawQuery = (options.query ?? '').trim();
  const rawTopic = (options.topic ?? '').trim().toLowerCase();
  const type = options.type ?? 'all';

  const zhArticleMap = new Map(articlesZh.map((a) => [a.id, a]));
  const zhPosterMap = new Map(postersZh.map((p) => [p.id, p]));
  const expandedTerms = expandBilingualTerms(rawQuery);

  const matchedArticles: Article[] = [];
  const seenArticleIds = new Set<string>();

  for (const enArticle of articlesEn) {
    if (seenArticleIds.has(enArticle.id)) continue;
    const zhArticle = zhArticleMap.get(enArticle.id);

    if (rawTopic) {
      const allTopics = [
        ...enArticle.topics,
        ...(enArticle.supporterGroups ?? []),
        ...(enArticle.schools ?? []),
        ...(zhArticle?.topics ?? []),
      ].map((t) => t.toLowerCase());
      if (!allTopics.some((t) => t === rawTopic || t.includes(rawTopic))) {
        continue;
      }
    }

    if (expandedTerms.length > 0) {
      const schoolLabels = (enArticle.schools ?? []).map(
        (slug) => `${slug} ${SCHOOL_SEARCH_LABELS[slug] ?? ''}`,
      );
      const combinedHaystack = [
        enArticle.id,
        enArticle.slug,
        enArticle.primarySection,
        enArticle.teamId ?? '',
        enArticle.competition ?? '',
        enArticle.competition === 'VSSAA'
          ? 'vancouver secondary schools athletic association high school sports 中学体育'
          : '',
        enArticle.primarySection === 'campus' ? 'school life 校园生活' : '',
        enArticle.sport ?? '',
        enArticle.division ?? '',
        enArticle.divisionZh ?? '',
        enArticle.ageLevel ?? '',
        enArticle.genderCategory ?? '',
        enArticle.season ?? '',
        enArticle.schoolLifeCategory ?? '',
        ...schoolLabels,
        enArticle.headline,
        enArticle.deck,
        enArticle.author,
        enArticle.venue ?? '',
        enArticle.eventDate ?? '',
        enArticle.categoryLabel,
        enArticle.seriesLabel ?? '',
        enArticle.coverageScope ?? '',
        ...enArticle.topics,
        ...(enArticle.supporterGroups ?? []),
        ...(enArticle.supporterFeatureIds ?? []),
        ...(enArticle.photographers ?? []),
        zhArticle?.headline ?? '',
        zhArticle?.deck ?? '',
        zhArticle?.venue ?? '',
        zhArticle?.categoryLabel ?? '',
        zhArticle?.seriesLabel ?? '',
        ...(zhArticle?.topics ?? []),
      ]
        .join(' ')
        .toLowerCase();

      const matches = expandedTerms.some((term) => combinedHaystack.includes(term));
      if (!matches) continue;
    }

    seenArticleIds.add(enArticle.id);
    matchedArticles.push(displayLocale === 'zh' && zhArticle ? zhArticle : enArticle);
  }

  const matchedPosters: PosterEdition[] = [];
  const seenPosterIds = new Set<string>();

  for (const enPoster of postersEn) {
    if (seenPosterIds.has(enPoster.id)) continue;
    const zhPoster = zhPosterMap.get(enPoster.id);

    if (rawTopic && !rawQuery) {
      const topicHaystack = [
        enPoster.category,
        enPoster.title,
        enPoster.editionRun,
        zhPoster?.category ?? '',
        zhPoster?.title ?? '',
      ]
        .join(' ')
        .toLowerCase();
      if (!topicHaystack.includes(rawTopic)) continue;
    }

    if (expandedTerms.length > 0) {
      const combinedHaystack = [
        'stormframe',
        'poster',
        '海报',
        enPoster.id,
        enPoster.editionCode,
        enPoster.title,
        enPoster.subtitle,
        enPoster.category,
        enPoster.photographer,
        enPoster.designer ?? '',
        enPoster.location,
        enPoster.year,
        enPoster.editionRun,
        zhPoster?.title ?? '',
        zhPoster?.subtitle ?? '',
        zhPoster?.category ?? '',
        zhPoster?.location ?? '',
        zhPoster?.editionRun ?? '',
      ]
        .join(' ')
        .toLowerCase();

      const matches = expandedTerms.some((term) => combinedHaystack.includes(term));
      if (!matches) continue;
    }

    seenPosterIds.add(enPoster.id);
    matchedPosters.push(displayLocale === 'zh' && zhPoster ? zhPoster : enPoster);
  }

  const sortedArticles = sortArticlesByDateDesc(matchedArticles);

  return {
    articles: type === 'posters' ? [] : sortedArticles,
    posters: type === 'articles' ? [] : matchedPosters,
    totalArticlesCount: sortedArticles.length,
    totalPostersCount: matchedPosters.length,
  };
}

export interface ChannelBlockLayout {
  lead: Article | null;
  secondaryLead?: Article | null;
  compact: Article[];
}

export function getChannelLayout(articles: Article[], channelId: ChannelId): ChannelBlockLayout {
  const channelArticles = articles.filter((item) => item.channel === channelId);
  const channelLeads = channelArticles.filter((item) => item.placement === 'channel-lead');
  const explicitLead = channelLeads[0] ?? channelArticles[0] ?? null;

  if (!explicitLead) {
    return { lead: null, secondaryLead: null, compact: [] };
  }

  const secondaryLead = channelLeads[1] ?? null;
  const excludedLeadIds = new Set(
    [explicitLead.id, secondaryLead?.id].filter((id): id is string => Boolean(id)),
  );

  const explicitCompact = channelArticles.filter(
    (item) => !excludedLeadIds.has(item.id) && item.placement === 'channel-compact',
  );
  const heroForChannel = channelArticles.filter(
    (item) => !excludedLeadIds.has(item.id) && item.placement === 'hero',
  );

  const maxCompact =
    channelId === 'pro-sports' || channelId === 'cityscapes'
      ? 9
      : channelId === 'campus-sports' || channelId === 'campus-events'
        ? 8
        : 4;

  const compactCandidates = explicitCompact;

  const fallbackCandidates =
    compactCandidates.length >= maxCompact
      ? compactCandidates
      : [
          ...compactCandidates,
          ...heroForChannel,
          ...channelArticles.filter(
            (item) =>
              !excludedLeadIds.has(item.id) &&
              !compactCandidates.some((existing) => existing.id === item.id) &&
              !heroForChannel.some((existing) => existing.id === item.id),
          ),
        ];

  return {
    lead: explicitLead,
    secondaryLead,
    compact: fallbackCandidates.slice(0, maxCompact),
  };
}

export function getAdditionalChannelArticles(
  articles: Article[],
  channelId: ChannelId,
  layout: ChannelBlockLayout,
): Article[] {
  const shownIds = new Set(
    [
      layout.lead?.id,
      layout.secondaryLead?.id,
      ...layout.compact.map((item) => item.id),
    ].filter((id): id is string => Boolean(id)),
  );

  const remaining = articles.filter(
    (article) => article.channel === channelId && !shownIds.has(article.id),
  );

  const featuredCompactOverflow = remaining.filter(
    (article) =>
      article.placement === 'channel-compact' &&
      Boolean(article.galleryFrames && article.galleryFrames.length > 0),
  );
  const heroOverflow = remaining.filter((article) => article.placement === 'hero');
  const prioritizedIds = new Set([
    ...featuredCompactOverflow.map((article) => article.id),
    ...heroOverflow.map((article) => article.id),
  ]);
  const otherArchive = remaining.filter((article) => !prioritizedIds.has(article.id));

  return [...featuredCompactOverflow, ...heroOverflow, ...otherArchive];
}

/**
 * Returns an active breaking dispatch ONLY when `isBreaking` is true
 * and `breakingUntil` is a valid timestamp in the future relative to `nowMs`.
 */
export function getBreakingArticle(articles: Article[], nowMs: number = Date.now()): Article | null {
  return (
    articles.find((article) => {
      if (!article.isBreaking || !article.breakingUntil) return false;
      const expiryMs = Date.parse(article.breakingUntil);
      return Number.isFinite(expiryMs) && expiryMs > nowMs;
    }) ?? null
  );
}

/**
 * Returns the latest dated dispatches sorted strictly by verified `publishedAt || eventDate`
 * descending, deduplicated by ID and excluding any IDs already featured (such as the hero story).
 */
export function getLatestNewsStories(
  articles: Article[],
  excludeIds: string[] = ['hero-stanford-sideline'],
  limit: number = 4,
): Article[] {
  const excluded = new Set(excludeIds);
  const seen = new Set<string>();

  const dated = articles
    .filter((article) => {
      if (excluded.has(article.id) || seen.has(article.id)) return false;
      const ts = getArticleSortTimestamp(article);
      if (ts === null) return false;
      seen.add(article.id);
      return true;
    })
    .sort((a, b) => {
      const tsA = getArticleSortTimestamp(a) ?? 0;
      const tsB = getArticleSortTimestamp(b) ?? 0;
      if (tsB !== tsA) return tsB - tsA;
      return a.minutesAgo - b.minutesAgo;
    });

  return dated.slice(0, limit);
}

export function getAllChronologicalArticles(articles: Article[]): Article[] {
  return sortArticlesByDateDesc(articles);
}

export function toggleSavedArticleId(savedIds: string[], articleId: string): string[] {
  if (savedIds.includes(articleId)) {
    return savedIds.filter((id) => id !== articleId);
  }
  return [articleId, ...savedIds];
}

export interface EmailValidationResult {
  valid: boolean;
  error?: string;
}

export function validateSubscriptionEmail(email: string): EmailValidationResult {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter an email address to receive dispatch alerts.' };
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmed)) {
    return { valid: false, error: 'Enter a valid email address (for example, reader@example.com).' };
  }
  return { valid: true };
}

export interface RegisterSubscriberResult {
  ok: boolean;
  alreadySubscribed?: boolean;
  error?: string;
  record?: SubscriberRecord;
  subscribers: SubscriberRecord[];
}

export function registerSubscriber(
  subscribers: SubscriberRecord[],
  rawEmail: string,
  frequency: AlertFrequency,
  source: 'morning-briefing' | 'header-modal',
  nowIso: string = new Date().toISOString(),
): RegisterSubscriberResult {
  const validation = validateSubscriptionEmail(rawEmail);
  if (!validation.valid) {
    return {
      ok: false,
      error: validation.error,
      subscribers,
    };
  }

  const normalizedEmail = rawEmail.trim().toLowerCase();
  const existing = subscribers.find((item) => item.email.toLowerCase() === normalizedEmail);
  if (existing) {
    const updatedRecord: SubscriberRecord = {
      ...existing,
      frequency,
    };
    return {
      ok: true,
      alreadySubscribed: true,
      record: updatedRecord,
      subscribers: subscribers.map((item) =>
        item.email.toLowerCase() === normalizedEmail ? updatedRecord : item,
      ),
    };
  }

  const record: SubscriberRecord = {
    email: normalizedEmail,
    frequency,
    subscribedAt: nowIso,
    source,
  };

  return {
    ok: true,
    alreadySubscribed: false,
    record,
    subscribers: [record, ...subscribers],
  };
}

export function removeSubscriber(
  subscribers: SubscriberRecord[],
  email: string,
): SubscriberRecord[] {
  const normalized = email.trim().toLowerCase();
  return subscribers.filter((item) => item.email.toLowerCase() !== normalized);
}

export function getThoughtAtIndex<T>(thoughts: readonly T[], index: number): T | null {
  if (thoughts.length === 0) return null;
  const safeIndex = ((index % thoughts.length) + thoughts.length) % thoughts.length;
  return thoughts[safeIndex];
}

export function getAdjacentPosterIndex(
  currentIndex: number,
  total: number,
  direction: 'prev' | 'next',
): number {
  if (total <= 0) return -1;
  const delta = direction === 'next' ? 1 : -1;
  return (((currentIndex + delta) % total) + total) % total;
}

export function resolveIsDarkTheme(mode: ThemeMode, systemPrefersDark: boolean): boolean {
  if (mode === 'dark') return true;
  if (mode === 'light') return false;
  return systemPrefersDark;
}

export function getNextThemeMode(current: ThemeMode): ThemeMode {
  if (current === 'system') return 'light';
  if (current === 'light') return 'dark';
  return 'system';
}

export interface ArticleSharePayload {
  title: string;
  text: string;
  url: string;
}

export function buildArticleShareUrl(
  baseUrl: string,
  articleOrId: string | Pick<Article, 'id' | 'slug' | 'channel'>,
  frameNumber?: number,
  locale: Locale = 'en',
  clipNumber?: number,
): string {
  try {
    const parsed = new URL(baseUrl);
    parsed.hash = '';
    parsed.search = '';

    if (typeof articleOrId === 'string') {
      const safeId = articleOrId.trim();
      if (safeId) {
        parsed.searchParams.set('article', safeId);
      }
      if (locale === 'zh') {
        parsed.searchParams.set('lang', 'zh');
      }
    } else {
      parsed.pathname = getArticleCanonicalPath(articleOrId, locale);
    }

    if (frameNumber && frameNumber >= 1) {
      parsed.searchParams.set('frame', String(frameNumber));
    }
    if (clipNumber && clipNumber >= 1) {
      parsed.searchParams.set('clip', String(clipNumber));
    }
    return parsed.toString();
  } catch {
    if (typeof articleOrId === 'string') {
      return articleOrId ? `?article=${encodeURIComponent(articleOrId)}` : baseUrl;
    }
    const base = getArticleCanonicalPath(articleOrId, locale);
    const params = new URLSearchParams();
    if (frameNumber && frameNumber >= 1) params.set('frame', String(frameNumber));
    if (clipNumber && clipNumber >= 1) params.set('clip', String(clipNumber));
    const qs = params.toString();
    return qs ? `${base}?${qs}` : base;
  }
}

export function extractArticleIdFromUrl(search: string): string | null {
  try {
    const params = new URLSearchParams(search);
    const id = params.get('article')?.trim();
    return id ? id : null;
  } catch {
    return null;
  }
}

export function buildArticleSharePayload(
  article: Pick<Article, 'id' | 'slug' | 'channel' | 'headline' | 'deck'>,
  baseUrl: string,
  frameNumber?: number,
  locale: Locale = 'en',
  clipNumber?: number,
): ArticleSharePayload {
  const siteSuffix = locale === 'zh' ? 'PGPA 视觉新闻社' : 'PGPA Visual Newsroom';
  return {
    title: `${article.headline} — ${siteSuffix}`,
    text: article.deck,
    url: buildArticleShareUrl(baseUrl, article, frameNumber, locale, clipNumber),
  };
}
