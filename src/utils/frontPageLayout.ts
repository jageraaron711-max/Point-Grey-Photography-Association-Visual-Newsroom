import type {
  Article,
  CampusSubSection,
  PosterEdition,
  PrimarySectionId,
  ProTeamConfig,
  SchoolConfig,
  SupporterTopicConfig,
  UbcSportConfig,
} from '../types/editorial';
import {
  FEATURED_PRO_TEAMS,
  FRONT_PAGE_CURATION,
  PRO_TEAMS_CONFIG,
  SUPPORTER_TOPICS_CONFIG,
  UBC_SPORTS_CONFIG,
} from '../config/sections';
import { getArticleSortTimestamp } from './editorialLogic';
import { getActiveVssaaSchools, getVssaaArticles } from './vssaaLogic';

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
 * Returns real Pro Sports articles only (never UBC, VSSAA or Supporter Culture).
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
 * Returns School Life articles only (formerly Campus Events & non-competition school photography; never VSSAA or UBC).
 */
export function getCampusArticles(
  articles: Article[],
  division: CampusSubSection | 'all' = 'all',
): Article[] {
  const schoolLifeOnly = articles.filter((article) => article.primarySection === 'campus');
  if (division === 'all') return schoolLifeOnly;
  return schoolLifeOnly.filter((article) => article.channel === division);
}

/**
 * Returns UBC Thunderbirds articles only (never VSSAA, School Life, or Pro Sports).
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
  /** Section 1: Featured Coverage (1 large photo left + 2 smaller supporting stories right) */
  featuredLead: Article | null;
  featuredSupporting: Article[];
  /** Section 2: Latest Coverage (strictly dated dispatches only; never undated archive items) */
  latestCoverage: Article[];
  /** Section 3: Pro Sports (BC Lions, Vancouver FC, Vancouver Canadians, Vancouver Rise FC) */
  proSportsSlots: FrontPageProSlot[];
  /** Section 4: VSSAA High School Sports */
  vssaaLead: Article | null;
  vssaaReports: Article[];
  vssaaSchools: SchoolConfig[];
  /** Section 5: UBC & School Life side-by-side */
  ubcStory: Article | null;
  schoolLifeStory: Article | null;
  schoolLifeSecondary: Article | null;
  /** Section 6: Supporters (Vancouver Southsiders) */
  supporterStory: Article | null;
  supporterSecondary: Article | null;
  /** Section 7: Cityscapes & Posters */
  photoEssayLead: Article | null;
  photoEssayLinks: Article[];
  featuredPoster: PosterEdition | null;
  /** Backward-compatible summary fields */
  usedArticleIds: string[];
}

/**
 * Builds the strictly deduplicated 7-section front page directly from real articles:
 * 1. Featured Coverage (1 large featured photo + 2 supporting stories)
 * 2. Latest Coverage (strictly dated articles ordered by verified publishedAt / eventDate descending; never undated archive items)
 * 3. Pro Sports (BC Lions, Vancouver FC, Vancouver Canadians, Vancouver Rise FC — deduplicated)
 * 4. VSSAA (featured school match photo + latest match reports + active covered schools)
 * 5. UBC & School Life (balanced side-by-side editorial sections)
 * 6. Supporters (Vancouver Southsiders)
 * 7. Cityscapes & Posters (Cityscapes preview + STORMFRAME poster)
 */
export function buildFrontPageModel(
  articles: Article[],
  posters: PosterEdition[],
  proTeams: readonly ProTeamConfig[] = PRO_TEAMS_CONFIG.length > 0
    ? PRO_TEAMS_CONFIG
    : FEATURED_PRO_TEAMS,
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

  // SECTION 1: Featured Coverage (1 large lead + 2 supporting stories)
  const featuredLead = pickPreferred(articles, FRONT_PAGE_CURATION.preferredHeroLeadId);
  if (featuredLead) usedIds.add(featuredLead.id);

  const featuredSupporting: Article[] = [];
  for (const preferredId of FRONT_PAGE_CURATION.preferredFeaturedSupportingIds) {
    if (featuredSupporting.length >= 2) break;
    const match = pickPreferred(articles, preferredId);
    if (match) {
      featuredSupporting.push(match);
      usedIds.add(match.id);
    }
  }
  while (featuredSupporting.length < 2) {
    const next = pickPreferred(articles);
    if (!next) break;
    featuredSupporting.push(next);
    usedIds.add(next.id);
  }

  // SECTION 2: Latest Coverage (strictly verified dated dispatches only; never undated archive entries)
  const datedPool = articles
    .filter((article) => {
      if (usedIds.has(article.id)) return false;
      return Boolean(article.publishedAt || article.eventDate);
    })
    .sort((a, b) => {
      // Prefer explicit publishedAt first when present, then verified eventDate descending
      const hasPubA = a.publishedAt ? 1 : 0;
      const hasPubB = b.publishedAt ? 1 : 0;
      if (hasPubA !== hasPubB) return hasPubB - hasPubA;
      const tsA = getArticleSortTimestamp(a) ?? 0;
      const tsB = getArticleSortTimestamp(b) ?? 0;
      if (tsB !== tsA) return tsB - tsA;
      return a.minutesAgo - b.minutesAgo;
    });

  const latestCoverage: Article[] = [];
  for (const candidate of datedPool) {
    if (latestCoverage.length >= 4) break;
    latestCoverage.push(candidate);
    usedIds.add(candidate.id);
  }

  // SECTION 3: Pro Sports (prioritize one fresh story per pro team: BC Lions, Vancouver FC, Vancouver Canadians, Vancouver Rise FC)
  const proPool = getProSportsArticles(articles);
  const proTeamOrder = ['bc-lions', 'vancouver-fc', 'vancouver-canadians', 'vancouver-rise-fc'];
  const orderedTeams = [
    ...proTeamOrder
      .map((id) => proTeams.find((t) => t.id === id))
      .filter((t): t is ProTeamConfig => Boolean(t)),
    ...proTeams.filter((t) => !proTeamOrder.includes(t.id)),
  ];

  const proSportsSlots: FrontPageProSlot[] = [];
  for (const team of orderedTeams) {
    if (proSportsSlots.length >= 4) break;
    const teamArticles = proPool.filter((article) => article.teamId === team.id);
    const chosen = pickPreferred(
      teamArticles,
      FRONT_PAGE_CURATION.preferredTeamArticleIds[team.id],
    );
    if (chosen) {
      proSportsSlots.push({ team, article: chosen });
      usedIds.add(chosen.id);
    }
  }
  // Fill up to 3–4 slots with remaining unused Pro Sports dispatches if a team's only story was already in Featured
  while (proSportsSlots.length < 3) {
    const fallback = pickPreferred(proPool);
    if (!fallback) break;
    const team =
      proTeams.find((t) => t.id === fallback.teamId) ??
      orderedTeams[0];
    if (!team) break;
    proSportsSlots.push({ team, article: fallback });
    usedIds.add(fallback.id);
  }

  // SECTION 4: VSSAA High School Sports
  const vssaaPool = getVssaaArticles(articles);
  const vssaaSchools = getActiveVssaaSchools(articles);
  const vssaaLead = pickPreferred(vssaaPool, FRONT_PAGE_CURATION.preferredVssaaLeadId);
  if (vssaaLead) usedIds.add(vssaaLead.id);

  const vssaaReports: Article[] = [];
  for (const candidate of vssaaPool) {
    if (vssaaReports.length >= 3) break;
    if (!usedIds.has(candidate.id)) {
      vssaaReports.push(candidate);
      usedIds.add(candidate.id);
    }
  }

  // SECTION 5: UBC & School Life
  const ubcStory = pickPreferred(
    getUbcArticles(articles),
    FRONT_PAGE_CURATION.preferredUbcArticleId,
  );
  if (ubcStory) usedIds.add(ubcStory.id);

  const schoolLifePool = getCampusArticles(articles);
  const schoolLifeStory = pickPreferred(
    schoolLifePool,
    FRONT_PAGE_CURATION.preferredSchoolLifeArticleId,
  );
  if (schoolLifeStory) usedIds.add(schoolLifeStory.id);

  const schoolLifeSecondary = pickPreferred(schoolLifePool);
  if (schoolLifeSecondary) usedIds.add(schoolLifeSecondary.id);

  // SECTION 6: Supporters (Vancouver Southsiders)
  const supporterPool = getSupporterArticles(articles);
  const supporterStory = pickPreferred(
    supporterPool,
    FRONT_PAGE_CURATION.preferredSupporterArticleId,
  );
  if (supporterStory) usedIds.add(supporterStory.id);

  const supporterSecondary = pickPreferred(supporterPool);
  if (supporterSecondary) usedIds.add(supporterSecondary.id);

  // SECTION 7: Cityscapes & STORMFRAME Posters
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
    featuredLead,
    featuredSupporting,
    latestCoverage,
    proSportsSlots,
    vssaaLead,
    vssaaReports,
    vssaaSchools,
    ubcStory,
    schoolLifeStory,
    schoolLifeSecondary,
    supporterStory,
    supporterSecondary,
    photoEssayLead,
    photoEssayLinks,
    featuredPoster,
    usedArticleIds: Array.from(usedIds),
  };
}
