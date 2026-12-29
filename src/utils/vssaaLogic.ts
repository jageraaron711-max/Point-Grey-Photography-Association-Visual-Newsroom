import type {
  Article,
  Locale,
  SchoolConfig,
  SchoolLifeCategoryConfig,
  SchoolLifeCategoryId,
  VssaaAgeLevel,
  VssaaFilterState,
  VssaaGenderCategory,
  VssaaSportConfig,
} from '../types/editorial';
import {
  getProTeamById,
  getSchoolBySlug,
  getSchoolLifeCategoryById,
  getVssaaSportById,
  SCHOOL_LIFE_CATEGORIES_CONFIG,
  SCHOOLS_CONFIG,
  VSSAA_AGE_LEVELS_CONFIG,
  VSSAA_GENDERS_CONFIG,
  VSSAA_SCHOOL_SPORT_TABS,
  VSSAA_SPORTS_CONFIG,
} from '../config/sections';
import { getArticleSortTimestamp, sortArticlesByDateDesc } from './editorialLogic';

function sortArticlesChronologically(items: Article[]): Article[] {
  return sortArticlesByDateDesc(items);
}

/**
 * Returns all confirmed VSSAA high school sports articles.
 * Non-competition school life articles and unverified non-VSSAA items are excluded.
 */
export function getVssaaArticles(articles: Article[]): Article[] {
  return sortArticlesChronologically(
    articles.filter((article) => article.primarySection === 'vssaa'),
  );
}

/**
 * Returns VSSAA articles involving a specific school slug (multi-school aware).
 * For example, a Point Grey vs. Magee match with `schools: ['point-grey', 'magee']`
 * appears automatically on both `/vssaa/point-grey` and `/vssaa/magee`.
 */
export function getVssaaArticlesForSchool(articles: Article[], schoolSlug: string): Article[] {
  const normalized = schoolSlug.trim().toLowerCase();
  return getVssaaArticles(articles).filter((article) =>
    article.schools?.some((s) => s.toLowerCase() === normalized),
  );
}

/**
 * Returns enabled VSSAA schools (e.g., Point Grey and Magee) whenever VSSAA coverage exists.
 * Disabled future schools stay hidden until enabled in SCHOOLS_CONFIG.
 */
export function getActiveVssaaSchools(articles: Article[]): SchoolConfig[] {
  if (getVssaaArticles(articles).length === 0) return [];
  return SCHOOLS_CONFIG.filter((school) => school.enabled);
}

/**
 * Checks whether a school has an active dedicated `/vssaa/<slug>` page.
 */
export function isActiveVssaaSchoolSlug(articles: Article[], schoolSlug: string): boolean {
  const normalized = schoolSlug.trim().toLowerCase();
  return getActiveVssaaSchools(articles).some((s) => s.slug === normalized);
}

/**
 * Filters VSSAA articles by any combination of school, sport, age level, gender, season, and photographer.
 */
export function filterVssaaArticles(
  articles: Article[],
  filters: VssaaFilterState,
): Article[] {
  let result = getVssaaArticles(articles);

  if (filters.schoolSlug) {
    const slug = filters.schoolSlug.trim().toLowerCase();
    result = result.filter((a) => a.schools?.includes(slug));
  }
  if (filters.sport) {
    const sport = filters.sport.trim().toLowerCase();
    result = result.filter((a) => a.sport?.toLowerCase() === sport);
  }
  if (filters.ageLevel) {
    result = result.filter((a) => a.ageLevel === filters.ageLevel);
  }
  if (filters.genderCategory) {
    result = result.filter((a) => a.genderCategory === filters.genderCategory);
  }
  if (filters.season) {
    const season = filters.season.trim().toLowerCase();
    result = result.filter((a) => a.season?.toLowerCase() === season);
  }
  if (filters.photographer) {
    const photographer = filters.photographer.trim().toLowerCase();
    result = result.filter(
      (a) =>
        a.author.toLowerCase() === photographer ||
        a.photographers?.some((p) => p.toLowerCase() === photographer),
    );
  }

  return result;
}

export interface AvailableVssaaFilters {
  sports: VssaaSportConfig[];
  ageLevels: { id: VssaaAgeLevel; labelEn: string; labelZh: string }[];
  genders: { id: VssaaGenderCategory; labelEn: string; labelZh: string }[];
  seasons: string[];
  photographers: string[];
}

/**
 * Computes ONLY non-empty filter options from the active VSSAA pool (all schools or a specific school).
 * Never displays sports, divisions, genders, seasons, or photographers without published coverage.
 */
export function getAvailableVssaaFilters(
  articles: Article[],
  schoolSlug?: string,
): AvailableVssaaFilters {
  const scoped = schoolSlug
    ? getVssaaArticlesForSchool(articles, schoolSlug)
    : getVssaaArticles(articles);

  const sportSet = new Set<string>();
  const ageSet = new Set<VssaaAgeLevel>();
  const genderSet = new Set<VssaaGenderCategory>();
  const seasonSet = new Set<string>();
  const photographerSet = new Set<string>();

  for (const article of scoped) {
    if (article.sport) sportSet.add(article.sport.toLowerCase());
    if (article.ageLevel) ageSet.add(article.ageLevel);
    if (article.genderCategory) genderSet.add(article.genderCategory);
    if (article.season) seasonSet.add(article.season);
    if (article.author) photographerSet.add(article.author);
    for (const p of article.photographers ?? []) {
      if (p) photographerSet.add(p);
    }
  }

  return {
    sports: VSSAA_SPORTS_CONFIG.filter((s) => sportSet.has(s.id)),
    ageLevels: VSSAA_AGE_LEVELS_CONFIG.filter((a) => ageSet.has(a.id)),
    genders: VSSAA_GENDERS_CONFIG.filter((g) => genderSet.has(g.id)),
    seasons: Array.from(seasonSet).sort((a, b) => b.localeCompare(a)),
    photographers: Array.from(photographerSet).sort((a, b) => a.localeCompare(b)),
  };
}

/**
 * Returns the curated sport sub-bar tabs for a dedicated VSSAA school page
 * (e.g. Point Grey: Soccer, Basketball, Volleyball; Magee: Swimming, Soccer, Basketball, Volleyball, Ice Hockey).
 */
export function getVssaaSchoolSportTabs(schoolSlug?: string | null): VssaaSportConfig[] {
  if (!schoolSlug) return [];
  const normalized = schoolSlug.trim().toLowerCase();
  const sportIds = VSSAA_SCHOOL_SPORT_TABS[normalized] ?? [];
  return sportIds
    .map((id) => getVssaaSportById(id))
    .filter((sport): sport is VssaaSportConfig => Boolean(sport));
}

/**
 * Counts how many secondary dropdown filters (excluding schoolSlug) are currently active.
 */
export function countActiveVssaaFilters(filters: VssaaFilterState): number {
  let count = 0;
  if (filters.sport) count += 1;
  if (filters.ageLevel) count += 1;
  if (filters.genderCategory) count += 1;
  if (filters.season) count += 1;
  if (filters.photographer) count += 1;
  return count;
}

/**
 * Returns enabled schools for School Life navigation (e.g., Point Grey and Magee)
 * whenever School Life coverage exists, keeping disabled future schools hidden.
 */
export function getActiveSchoolLifeSchools(articles: Article[]): SchoolConfig[] {
  const hasSchoolLife = articles.some((article) => article.primarySection === 'campus');
  if (!hasSchoolLife) return [];
  return SCHOOLS_CONFIG.filter((school) => school.enabled);
}

/**
 * Checks whether a school slug has an active dedicated `/school-life/<slug>` page.
 */
export function isActiveSchoolLifeSchoolSlug(articles: Article[], schoolSlug: string): boolean {
  const normalized = schoolSlug.trim().toLowerCase();
  return getActiveSchoolLifeSchools(articles).some((s) => s.slug === normalized);
}

/**
 * Returns School Life articles (formerly Campus Events & non-competition school photography),
 * optionally scoped to a specific school slug (e.g., 'point-grey' or 'magee') and/or category,
 * sorted strictly chronologically (newest first).
 */
export function getSchoolLifeArticles(
  articles: Article[],
  categoryId?: SchoolLifeCategoryId | 'all' | null,
  schoolSlug?: string | null,
): Article[] {
  let pool = sortArticlesChronologically(
    articles.filter((article) => article.primarySection === 'campus'),
  );
  if (schoolSlug) {
    const normalized = schoolSlug.trim().toLowerCase();
    pool = pool.filter((article) =>
      article.schools?.some((s) => s.toLowerCase() === normalized),
    );
  }
  if (!categoryId || categoryId === 'all') return pool;
  return pool.filter((article) => article.schoolLifeCategory === categoryId);
}

/**
 * Returns School Life articles for a specific school slug (chronologically ordered).
 */
export function getSchoolLifeArticlesForSchool(
  articles: Article[],
  schoolSlug: string,
): Article[] {
  return getSchoolLifeArticles(articles, 'all', schoolSlug);
}

/**
 * Returns ONLY School Life categories that have >= 1 published article in the active school scope.
 */
export function getAvailableSchoolLifeCategories(
  articles: Article[],
  schoolSlug?: string | null,
): SchoolLifeCategoryConfig[] {
  const pool = getSchoolLifeArticles(articles, 'all', schoolSlug);
  const present = new Set(pool.map((a) => a.schoolLifeCategory).filter(Boolean));
  return SCHOOL_LIFE_CATEGORIES_CONFIG.filter((cat) => present.has(cat.id));
}

/**
 * Returns a clean, non-repetitive editorial kicker (e.g., "VSSAA · BOYS SOCCER",
 * "SCHOOL LIFE · STUDENT COUNCIL", "PRO SPORTS · VANCOUVER FC", "UBC · MEN'S SOCCER")
 * without stacked/redundant labels like "CAMPUS LIFE / CAMPUS SPORTS · BOYS SOCCER".
 */
export function formatEditorialKicker(
  article: Pick<
    Article,
    | 'primarySection'
    | 'teamId'
    | 'ubcSportId'
    | 'competition'
    | 'sport'
    | 'division'
    | 'divisionZh'
    | 'schoolLifeCategory'
    | 'categoryLabel'
    | 'seriesLabel'
    | 'essaySubCategory'
  >,
  locale: Locale,
): { primary: string; secondary?: string } {
  const isZh = locale === 'zh';

  if (article.primarySection === 'vssaa') {
    const sportMeta = getVssaaSportById(article.sport);
    const secondary = isZh
      ? article.divisionZh ?? sportMeta?.labelZh ?? undefined
      : article.division ?? sportMeta?.labelEn ?? undefined;
    return {
      primary: 'VSSAA',
      secondary,
    };
  }

  if (article.primarySection === 'campus') {
    const catMeta = getSchoolLifeCategoryById(article.schoolLifeCategory);
    return {
      primary: isZh ? '校园生活' : 'School Life',
      secondary: catMeta ? (isZh ? catMeta.labelZh : catMeta.labelEn) : undefined,
    };
  }

  if (article.primarySection === 'pro-sports') {
    const team = getProTeamById(article.teamId);
    return {
      primary: isZh ? '职业体育' : 'Pro Sports',
      secondary: team ? (isZh ? team.nameZh : team.nameEn) : undefined,
    };
  }

  if (article.primarySection === 'ubc') {
    return {
      primary: 'UBC',
      secondary: isZh ? '雷鸟男足' : 'Men’s Soccer',
    };
  }

  if (article.primarySection === 'supporter-culture') {
    return {
      primary: 'Vancouver Southsiders',
      secondary: isZh ? '赛前球迷文化' : 'Supporter Culture',
    };
  }

  if (article.primarySection === 'photo-essays') {
    return {
      primary: isZh ? '城市景观' : 'Cityscapes',
      secondary:
        article.essaySubCategory === 'nature'
          ? isZh
            ? '自然风光'
            : 'Nature & Landscape'
          : isZh
            ? '城市与航拍'
            : 'Urban & Aerial',
    };
  }

  return {
    primary: article.categoryLabel,
    secondary: article.seriesLabel || undefined,
  };
}

/**
 * Ranks related articles by shared schools, teams, sports, and explicit editorial links.
 * Strictly excludes the current article and deduplicates by ID.
 */
export function getSmartRelatedArticles(
  current: Article,
  allArticles: Article[],
  limit: number = 4,
): Article[] {
  const explicitIds = new Set(current.relatedArticleIds ?? []);
  const currentSchools = new Set(current.schools ?? []);

  const scored = allArticles
    .filter((candidate) => candidate.id !== current.id)
    .map((candidate) => {
      let score = 0;

      if (explicitIds.has(candidate.id)) score += 30;
      if (current.teamId && candidate.teamId === current.teamId) score += 25;
      if (current.sport && candidate.sport === current.sport) score += 18;
      if (current.primarySection === candidate.primarySection) score += 10;
      if (current.eventGroupId && candidate.eventGroupId === current.eventGroupId) score += 40;

      if (currentSchools.size > 0 && candidate.schools?.length) {
        let sharedCount = 0;
        for (const s of candidate.schools) {
          if (currentSchools.has(s)) sharedCount += 1;
        }
        // Extra boost when sharing a non-home school (e.g., Magee) or multiple schools
        score += sharedCount * 14;
      }

      if (
        current.schoolLifeCategory &&
        candidate.schoolLifeCategory === current.schoolLifeCategory
      ) {
        score += 12;
      }

      const ts = getArticleSortTimestamp(candidate) ?? 0;
      return { candidate, score, ts };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || b.ts - a.ts);

  return scored.slice(0, limit).map((entry) => entry.candidate);
}

/**
 * Finds active covered schools matching a search query (including abbreviations like "PG" or "Magee")
 * using word-boundary awareness so short abbreviations never trigger false positives.
 */
export function findMatchingActiveSchools(
  rawQuery: string,
  articles: Article[],
): SchoolConfig[] {
  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) return [];

  const activeSchools = getActiveVssaaSchools(articles);
  return activeSchools.filter((school) => {
    const candidates = [
      school.slug,
      school.nameEn,
      school.nameZh,
      school.shortNameEn,
      school.shortNameZh,
      ...school.abbreviations,
    ].map((c) => c.toLowerCase());

    return candidates.some((candidate) => {
      if (candidate === normalized) return true;
      if (candidate.length >= 4 && (candidate.includes(normalized) || normalized.includes(candidate))) {
        return true;
      }
      // Word-boundary check for short abbreviations like "pg"
      if (candidate.length <= 3) {
        const regex = new RegExp(`(^|[\\s\\-/·])${candidate.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[\\s\\-/·])`, 'i');
        return regex.test(normalized);
      }
      return false;
    });
  });
}

/**
 * Returns display names for an article's participating schools alongside whether a dedicated school page is active.
 */
export function getArticleSchoolBadges(
  article: Pick<Article, 'schools'>,
  allArticles: Article[],
  locale: Locale,
): Array<{ slug: string; label: string; shortLabel: string; hasDedicatedPage: boolean }> {
  if (!article.schools || article.schools.length === 0) return [];
  const activeSlugs = new Set(getActiveVssaaSchools(allArticles).map((s) => s.slug));

  return article.schools
    .map((slug) => {
      const config = getSchoolBySlug(slug);
      if (!config) return null;
      return {
        slug: config.slug,
        label: locale === 'zh' ? config.nameZh : config.nameEn,
        shortLabel: locale === 'zh' ? config.shortNameZh : config.shortNameEn,
        hasDedicatedPage: activeSlugs.has(config.slug),
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);
}
