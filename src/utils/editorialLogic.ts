import type { Article, ChannelId, Locale } from '../types/editorial';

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

export interface ArticleFilterOptions {
  channel?: ChannelId | 'front-page';
  topic?: string | null;
  query?: string;
}

export function filterArticles(articles: Article[], options: ArticleFilterOptions): Article[] {
  const { channel, topic, query } = options;
  const normalizedQuery = (query ?? '').trim().toLowerCase();
  const normalizedTopic = (topic ?? '').trim().toLowerCase();

  return articles.filter((article) => {
    if (channel && channel !== 'front-page' && article.channel !== channel) {
      return false;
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
        article.categoryLabel,
        article.seriesLabel,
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

export interface ChannelBlockLayout {
  lead: Article | null;
  secondaryLead?: Article | null;
  compact: Article[];
}

/**
 * Builds the editorial layout for a channel: 1 primary lead (plus optional stacked secondary lead
 * when a channel defines two `channel-lead` features) paired with compact stories.
 */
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
    channelId === 'pro-sports'
      ? 5
      : channelId === 'cityscapes' ||
          channelId === 'campus-sports' ||
          channelId === 'campus-events'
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

/**
 * Returns remaining channel articles not already shown in the primary layout block,
 * prioritizing photo-essay compact overflow and front-page hero dispatches ahead of older archive entries.
 */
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

export const LATEST_NEWS_FEATURED_IDS = [
  'pro-vfc-callum-irving-retirement',
  'pro-whitecaps-playoff-march',
  'hero-stanford-sideline',
  'city-justin-vancouver-aerial',
] as const;

/**
 * Returns the highest-priority breaking dispatch when one is active.
 */
export function getBreakingArticle(articles: Article[]): Article | null {
  return articles.find((article) => article.isBreaking) ?? null;
}

/**
 * Selects the curated Latest News sidebar items in editorial order,
 * falling back to `placement === 'latest'` items if none of the featured IDs exist.
 */
export function getLatestNewsStories(articles: Article[]): Article[] {
  const byId = new Map(articles.map((article) => [article.id, article]));
  const curated = LATEST_NEWS_FEATURED_IDS.map((id) => byId.get(id)).filter(
    (article): article is Article => Boolean(article),
  );

  if (curated.length > 0) {
    return curated;
  }

  return articles
    .filter((article) => article.placement === 'latest')
    .sort((a, b) => a.minutesAgo - b.minutesAgo);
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
    return { valid: false, error: 'Enter a valid email address (for example, reader@pgss.ca).' };
  }
  return { valid: true };
}

export interface RegisterSubscriberResult {
  ok: boolean;
  alreadySubscribed?: boolean;
  error?: string;
  record?: import('../types/editorial').SubscriberRecord;
  subscribers: import('../types/editorial').SubscriberRecord[];
}

export function registerSubscriber(
  subscribers: import('../types/editorial').SubscriberRecord[],
  rawEmail: string,
  frequency: import('../types/editorial').AlertFrequency,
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
    const updatedRecord: import('../types/editorial').SubscriberRecord = {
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

  const record: import('../types/editorial').SubscriberRecord = {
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
  subscribers: import('../types/editorial').SubscriberRecord[],
  email: string,
): import('../types/editorial').SubscriberRecord[] {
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

export function resolveIsDarkTheme(
  mode: import('../types/editorial').ThemeMode,
  systemPrefersDark: boolean,
): boolean {
  if (mode === 'dark') return true;
  if (mode === 'light') return false;
  return systemPrefersDark;
}

export function getNextThemeMode(
  current: import('../types/editorial').ThemeMode,
): import('../types/editorial').ThemeMode {
  if (current === 'system') return 'light';
  if (current === 'light') return 'dark';
  return 'system';
}

export interface SpeechSegment {
  id: string;
  kind: 'headline' | 'deck' | 'paragraph' | 'quote';
  label: string;
  text: string;
  paragraphIndex?: number;
}

export const SPEECH_RATE_OPTIONS = [1, 1.25, 1.5, 0.85] as const;

export function buildArticleSpeechSegments(
  article: Pick<Article, 'headline' | 'deck' | 'body' | 'pullQuote'>,
  locale: Locale = 'en',
): SpeechSegment[] {
  const segments: SpeechSegment[] = [];
  const isZh = locale === 'zh';

  const headline = article.headline.trim();
  if (headline) {
    segments.push({
      id: 'headline',
      kind: 'headline',
      label: isZh ? '标题' : 'Headline',
      text: headline,
    });
  }

  const deck = article.deck.trim();
  if (deck) {
    segments.push({
      id: 'deck',
      kind: 'deck',
      label: isZh ? '导语' : 'Summary',
      text: deck,
    });
  }

  const nonEmptyParagraphs = article.body
    .map((text, originalIndex) => ({ text: text.trim(), originalIndex }))
    .filter((entry) => entry.text.length > 0);

  nonEmptyParagraphs.forEach((entry, idx) => {
    segments.push({
      id: `paragraph-${entry.originalIndex}`,
      kind: 'paragraph',
      label: isZh
        ? `第 ${idx + 1} / ${nonEmptyParagraphs.length} 段`
        : `Paragraph ${idx + 1} of ${nonEmptyParagraphs.length}`,
      text: entry.text,
      paragraphIndex: entry.originalIndex,
    });
  });

  const quoteText = article.pullQuote?.text?.trim();
  if (quoteText) {
    segments.push({
      id: 'quote',
      kind: 'quote',
      label: isZh ? '精选引语' : 'Pull Quote',
      text: quoteText,
    });
  }

  return segments;
}

export function getNextSpeechRate(current: number): number {
  const idx = SPEECH_RATE_OPTIONS.findIndex((rate) => Math.abs(rate - current) < 0.01);
  if (idx === -1) return SPEECH_RATE_OPTIONS[0];
  return SPEECH_RATE_OPTIONS[(idx + 1) % SPEECH_RATE_OPTIONS.length];
}

export function estimateListeningMinutes(
  segments: readonly Pick<SpeechSegment, 'text'>[],
  rate = 1,
): number {
  const totalUnits = segments.reduce((sum, segment) => {
    const text = segment.text.trim();
    if (!text) return sum;
    const cjkChars = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
    const latinWords = text
      .replace(/[\u4e00-\u9fff]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    return sum + latinWords + cjkChars * 0.65;
  }, 0);
  if (totalUnits === 0) return 0;
  const safeRate = rate > 0 ? rate : 1;
  return Math.max(1, Math.round(totalUnits / (165 * safeRate)));
}

export interface ArticleSharePayload {
  title: string;
  text: string;
  url: string;
}

export function buildArticleShareUrl(baseUrl: string, articleId: string): string {
  const safeId = articleId.trim();
  try {
    const parsed = new URL(baseUrl);
    if (safeId) {
      parsed.searchParams.set('article', safeId);
    } else {
      parsed.searchParams.delete('article');
    }
    parsed.hash = '';
    return parsed.toString();
  } catch {
    return safeId ? `?article=${encodeURIComponent(safeId)}` : baseUrl;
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
  article: Pick<Article, 'id' | 'headline' | 'deck'>,
  baseUrl: string,
): ArticleSharePayload {
  return {
    title: `${article.headline} — PG Visual Newsroom`,
    text: article.deck,
    url: buildArticleShareUrl(baseUrl, article.id),
  };
}

