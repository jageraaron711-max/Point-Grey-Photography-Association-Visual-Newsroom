import type {
  Article,
  CampusSubSection,
  PosterEdition,
  PrimarySectionId,
  ProTeamConfig,
  SupporterTopicConfig,
  UbcSportConfig,
} from '../types/editorial';
import {
  FEATURED_PRO_TEAMS,
  FRONT_PAGE_CURATION,
  SUPPORTER_TOPICS_CONFIG,
  UBC_SPORTS_CONFIG,
} from '../config/sections';
import { getArticleSortTimestamp } from './editorialLogic';

export function getArticlePhotoCount(article: Pick<Article, 'galleryFrames'>): number {
  return article.galleryFrames && article.galleryFrames.length > 0
    ? article.galleryFrames.length
    : 1;
}

function sortByDateDesc(items: Article[]): Article[] {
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

export function getArticlesForPrimarySection(
  articles: Article[],
  section: PrimarySectionId,
): Article[] {
  return articles.filter((article) => article.primarySection === section);
}

/**
 * Returns real Pro Sports articles only (never UBC or Supporter Culture).
 * When a teamId is provided, strictly filters to that teamId.
 */
export function getProSportsArticles(
  articles: Article[],
  teamId?: string | null,
): Article[] {
  const proOnly = articles.filter((article) => article.primarySection === 'pro-sports');
  if (!teamId || teamId === 'all') {
    return proOnly;
  }
  return proOnly.filter((article) => article.teamId === teamId);
}

/**
 * Returns Campus articles only (high school sports & events; never UBC).
 */
export function getCampusArticles(
  articles: Article[],
  division: CampusSubSection | 'all' = 'all',
): Article[] {
  const campusOnly = articles.filter((article) => article.primarySection === 'campus');
  if (division === 'all') return campusOnly;
  return campusOnly.filter((article) => article.channel === division);
}

/**
 * Returns UBC Thunderbirds articles only (never high school campus or pro sports).
 */
export function getUbcArticles(articles: Article[], sportId?: string | null): Article[] {
  const ubcOnly = articles.filter((article) => article.primarySection === 'ubc');
  if (!sportId || sportId === 'all') return ubcOnly;
  return ubcOnly.filter((article) => article.ubcSportId === sportId);
}

/**
 * Returns ONLY UBC sports that have at least one published article.
 */
export function getAvailableUbcSports(articles: Article[]): UbcSportConfig[] {
  const ubcOnly = getUbcArticles(articles);
  const presentIds = new Set(ubcOnly.map((a) => a.ubcSportId).filter(Boolean));
  return UBC_SPORTS_CONFIG.filter((sport) => presentIds.has(sport.id));
}

/**
 * Returns Supporter Culture articles, optionally filtered by feature slug (e.g. vancouver-southsiders)
 * and/or topic ID (e.g. march-to-the-match).
 */
export function getSupporterArticles(
  articles: Article[],
  options?: { featureId?: string | null; topicId?: string | null },
): Article[] {
  let result = articles.filter((article) => article.primarySection === 'supporter-culture');
  if (options?.featureId) {
    result = result.filter((article) =>
      article.supporterFeatureIds?.includes(options.featureId!),
    );
  }
  if (options?.topicId && options.topicId !== 'all') {
    result = result.filter((article) =>
      article.supporterTopicIds?.includes(options.topicId!),
    );
  }
  return result;
}

/**
 * Returns ONLY supporter topics that have at least one published article in the active scope.
 */
export function getAvailableSupporterTopics(
  articles: Article[],
  featureId?: string | null,
): SupporterTopicConfig[] {
  const scoped = getSupporterArticles(articles, { featureId });
  const present = new Set<string>();
  for (const article of scoped) {
    for (const topicId of article.supporterTopicIds ?? []) {
      present.add(topicId);
    }
  }
  return SUPPORTER_TOPICS_CONFIG.filter((topic) => present.has(topic.id));
}

export interface FrontPageProSlot {
  team: ProTeamConfig;
  article: Article;
}

export interface FrontPageModel {
  heroSlot: FrontPageProSlot | null;
  secondaryProSlots: FrontPageProSlot[];
  campusStory: Article | null;
  ubcStory: Article | null;
  supporterStory: Article | null;
  photoEssayLead: Article | null;
  photoEssayLinks: Article[];
  featuredPoster: PosterEdition | null;
  usedArticleIds: string[];
}

/**
 * Builds the strictly deduplicated 4-section front page directly from real articles.
 * - Row 1: One dominant Pro Sports lead + remaining featured teams (max 1 article per featured team; never repeats an article).
 * - Row 2: Campus, UBC, Supporter Culture (1 real story each, omitting any empty slot without duplicating).
 * - Row 3: Compact Photo Essays preview + 1 STORMFRAME poster plate.
 */
export function buildFrontPageModel(
  articles: Article[],
  posters: PosterEdition[],
  featuredTeams: readonly ProTeamConfig[] = FEATURED_PRO_TEAMS,
): FrontPageModel {
  const usedIds = new Set<string>();

  const pickPreferred = (pool: Article[], preferredId?: string): Article | null => {
    const eligible = pool.filter((item) => !usedIds.has(item.id));
    if (eligible.length === 0) return null;
    if (preferredId) {
      const exact = eligible.find((item) => item.id === preferredId);
      if (exact) return exact;
    }
    return sortByDateDesc(eligible)[0] ?? null;
  };

  // 1. Pro Sports Hero Lead + Right Rail (one story per featured team, strictly deduplicated)
  const proPool = getProSportsArticles(articles);
  const preferredHero = pickPreferred(proPool, FRONT_PAGE_CURATION.preferredHeroProArticleId);

  let heroSlot: FrontPageProSlot | null = null;
  if (preferredHero) {
    const matchedTeam =
      featuredTeams.find((team) => team.id === preferredHero.teamId) ?? featuredTeams[0];
    if (matchedTeam) {
      heroSlot = { team: matchedTeam, article: preferredHero };
      usedIds.add(preferredHero.id);
    }
  }

  const secondaryProSlots: FrontPageProSlot[] = [];
  for (const team of featuredTeams) {
    if (heroSlot && team.id === heroSlot.team.id) continue;
    const teamArticles = proPool.filter((article) => article.teamId === team.id);
    const chosen = pickPreferred(
      teamArticles,
      FRONT_PAGE_CURATION.preferredTeamArticleIds[team.id],
    );
    if (chosen) {
      if (!heroSlot) {
        heroSlot = { team, article: chosen };
      } else {
        secondaryProSlots.push({ team, article: chosen });
      }
      usedIds.add(chosen.id);
    }
  }

  // 2. Three-column primary sections: Campus, UBC, Supporter Culture
  const campusStory = pickPreferred(
    getCampusArticles(articles),
    FRONT_PAGE_CURATION.preferredCampusArticleId,
  );
  if (campusStory) usedIds.add(campusStory.id);

  const ubcStory = pickPreferred(
    getUbcArticles(articles),
    FRONT_PAGE_CURATION.preferredUbcArticleId,
  );
  if (ubcStory) usedIds.add(ubcStory.id);

  const supporterStory = pickPreferred(
    getSupporterArticles(articles),
    FRONT_PAGE_CURATION.preferredSupporterArticleId,
  );
  if (supporterStory) usedIds.add(supporterStory.id);

  // 3. Compact secondary row: Photo Essays + 1 STORMFRAME poster
  const essayPool = articles.filter((article) => article.primarySection === 'photo-essays');
  const photoEssayLead = pickPreferred(essayPool, FRONT_PAGE_CURATION.preferredPhotoEssayId);
  if (photoEssayLead) usedIds.add(photoEssayLead.id);

  const photoEssayLinks: Article[] = [];
  for (const candidate of essayPool) {
    if (photoEssayLinks.length >= 2) break;
    if (!usedIds.has(candidate.id)) {
      photoEssayLinks.push(candidate);
      usedIds.add(candidate.id);
    }
  }

  const featuredPoster =
    posters.find((p) => p.id === FRONT_PAGE_CURATION.preferredPosterId) ?? posters[0] ?? null;

  return {
    heroSlot,
    secondaryProSlots,
    campusStory,
    ubcStory,
    supporterStory,
    photoEssayLead,
    photoEssayLinks,
    featuredPoster,
    usedArticleIds: Array.from(usedIds),
  };
}
