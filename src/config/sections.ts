import type {
  Locale,
  PrimarySectionId,
  ProTeamConfig,
  SupporterFeatureConfig,
  SupporterTopicConfig,
  UbcSportConfig,
} from '../types/editorial';

export const PRIMARY_SECTION_IDS: readonly PrimarySectionId[] = [
  'campus',
  'pro-sports',
  'ubc',
  'supporter-culture',
] as const;

/**
 * Config-driven Pro Sports team registry.
 * Featured teams appear in exact array order in the Pro Sports team bar, dropdowns, and homepage hero.
 * Editors can add future teams here without modifying homepage components.
 */
export const PRO_TEAMS_CONFIG: readonly ProTeamConfig[] = [
  {
    id: 'vancouver-canadians',
    nameEn: 'Vancouver Canadians',
    nameZh: 'Vancouver Canadians',
    sportEn: 'Baseball',
    sportZh: '棒球',
    leagueEn: 'Northwest League',
    leagueZh: '西北联盟',
    featured: true,
  },
  {
    id: 'vancouver-rise-fc',
    nameEn: 'Vancouver Rise FC',
    nameZh: 'Vancouver Rise FC',
    sportEn: 'Soccer',
    sportZh: '足球',
    leagueEn: 'Northern Super League',
    leagueZh: '北美北部超级联赛',
    featured: true,
  },
  {
    id: 'vancouver-fc',
    nameEn: 'Vancouver FC',
    nameZh: 'Vancouver FC',
    sportEn: 'Soccer',
    sportZh: '足球',
    leagueEn: 'Canadian Premier League',
    leagueZh: '加拿大超级联赛',
    featured: true,
  },
  // Archive/non-featured pro team: reachable via All Pro Sports, search, permalink, and Selected Coverage.
  {
    id: 'bc-lions',
    nameEn: 'BC Lions',
    nameZh: 'BC Lions',
    sportEn: 'Football',
    sportZh: '橄榄球',
    leagueEn: 'Canadian Football League',
    leagueZh: '加拿大橄榄球联盟',
    featured: false,
  },
] as const;

export const FEATURED_PRO_TEAMS: readonly ProTeamConfig[] = PRO_TEAMS_CONFIG.filter(
  (team) => team.featured,
);

export function getProTeamById(teamId: string | null | undefined): ProTeamConfig | undefined {
  if (!teamId) return undefined;
  return PRO_TEAMS_CONFIG.find((team) => team.id === teamId);
}

export function isFeaturedProTeamId(teamId: string | null | undefined): boolean {
  if (!teamId) return false;
  return FEATURED_PRO_TEAMS.some((team) => team.id === teamId);
}

/**
 * UBC Thunderbirds sport filters.
 * Only sports that actually have >= 1 published article are displayed in the UI.
 */
export const UBC_SPORTS_CONFIG: readonly UbcSportConfig[] = [
  { id: 'mens-soccer', labelEn: 'Soccer', labelZh: '足球' },
  { id: 'basketball', labelEn: 'Basketball', labelZh: '篮球' },
  { id: 'volleyball', labelEn: 'Volleyball', labelZh: '排球' },
  { id: 'football', labelEn: 'Football', labelZh: '橄榄球' },
  { id: 'hockey', labelEn: 'Hockey', labelZh: '冰球' },
] as const;

/**
 * Supporter Culture features.
 * First feature: Vancouver Southsiders, published independently by PGPA Visual Newsroom.
 */
export const VANCOUVER_SOUTHSIDERS_WEBSITE = 'https://vancouversouthsiders.ca/';

export const SUPPORTER_FEATURES_CONFIG: readonly SupporterFeatureConfig[] = [
  {
    id: 'vancouver-southsiders',
    slug: 'vancouver-southsiders',
    nameEn: 'Vancouver Southsiders',
    nameZh: 'Vancouver Southsiders',
    descriptionEn:
      'Independent PGPA reporting on Vancouver Southsiders, matchday marches and supporter life in Vancouver.',
    descriptionZh: 'PGPA 独立记录温哥华球迷的赛前游行、看台文化与志愿者故事。',
    independenceNoteEn:
      'Published independently by PGPA Visual Newsroom. Pre-match street photography does not imply joint operation, official partnership, club endorsement, or stadium credentialing.',
    independenceNoteZh:
      '由 PGPA 视觉新闻社独立采编发布。赛前街道与看台文化纪实不代表联合运营、官方合作、俱乐部认可或场内持证拍摄。',
    websiteUrl: VANCOUVER_SOUTHSIDERS_WEBSITE,
    websiteLabel: 'vancouversouthsiders.ca',
  },
] as const;

export function getSupporterFeatureBySlug(
  slug: string | null | undefined,
): SupporterFeatureConfig | undefined {
  if (!slug) return undefined;
  const clean = slug.trim().toLowerCase();
  return SUPPORTER_FEATURES_CONFIG.find(
    (feature) => feature.slug.toLowerCase() === clean || feature.id.toLowerCase() === clean,
  );
}

/**
 * Future-ready Supporter Culture topics.
 * Topics with 0 published dispatches are never rendered in filters.
 */
export const SUPPORTER_TOPICS_CONFIG: readonly SupporterTopicConfig[] = [
  { id: 'march-to-the-match', labelEn: 'March to the Match', labelZh: '赛前游行' },
  { id: 'tifo', labelEn: 'Tifo', labelZh: '看台 Tifo' },
  { id: 'volunteer-stories', labelEn: 'Volunteer Stories', labelZh: '志愿者故事' },
] as const;

export const SUPPORTER_EVENT_GROUPS: Record<
  string,
  {
    titleEn: string;
    titleZh: string;
    subtitleEn: string;
    subtitleZh: string;
  }
> = {
  'whitecaps-playoff-opener-march': {
    titleEn: '2026 MLS Playoff Opener · Pre-Match Supporter March to BC Place',
    titleZh: '2026 MLS 季后赛首战 · 赛前球迷游行至 BC Place',
    subtitleEn:
      'Two independent PGPA street-photography perspectives from the same downtown march along Granville and Homer Streets outside BC Place.',
    subtitleZh:
      '同一次温哥华市中心赛前游行的两组独立 PGPA 街头纪实视角，分别保留摄影师个人署名与独立图集（场外公共街道拍摄）。',
  },
};

/**
 * Editorial front-page curation defaults.
 * All headlines, photos, dates, bylines and photo counts are read directly from real articles.
 */
export const FRONT_PAGE_CURATION = {
  preferredHeroProArticleId: 'pro-vfc-inter-toronto-3-3',
  preferredTeamArticleIds: {
    'vancouver-canadians': 'pro-vancouver-canadians-g2',
    'vancouver-rise-fc': 'hero-stanford-sideline',
    'vancouver-fc': 'pro-vfc-inter-toronto-3-3',
  } as Record<string, string>,
  preferredCampusArticleId: 'campus-pg-stuco-fall-fiesta',
  preferredUbcArticleId: 'school-lead',
  preferredSupporterArticleId: 'pro-whitecaps-march-amber-hao',
  preferredPhotoEssayId: 'city-lead',
  preferredPosterId: 'sf-pgvb-01-focus',
} as const;

export function formatPhotoCountLabel(count: number, locale: Locale): string {
  if (locale === 'zh') {
    return `${count} 张照片`;
  }
  return `${count} ${count === 1 ? 'photo' : 'photos'}`;
}

export function formatViewPhotosCta(count: number, locale: Locale): string {
  if (locale === 'zh') {
    return `查看 ${count} 张照片`;
  }
  return `View ${count} ${count === 1 ? 'photo' : 'photos'}`;
}
