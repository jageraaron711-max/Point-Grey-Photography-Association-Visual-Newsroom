import type {
  Locale,
  PrimarySectionId,
  ProTeamConfig,
  SchoolConfig,
  SchoolLifeCategoryConfig,
  SupporterFeatureConfig,
  SupporterTopicConfig,
  UbcSportConfig,
  VssaaAgeLevel,
  VssaaGenderCategory,
  VssaaSportConfig,
} from '../types/editorial';

export const PRIMARY_SECTION_IDS: readonly PrimarySectionId[] = [
  'pro-sports',
  'ubc',
  'vssaa',
  'campus',
  'supporter-culture',
] as const;

/**
 * Config-driven Pro Sports team registry.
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
  {
    id: 'bc-lions',
    nameEn: 'BC Lions',
    nameZh: 'BC Lions',
    sportEn: 'Football',
    sportZh: '橄榄球',
    leagueEn: 'Canadian Football League',
    leagueZh: '加拿大橄榄球联盟',
    featured: true,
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
 * Scalable Vancouver secondary school registry for VSSAA & School Life.
 * Only schools with `enabled: true` AND >= 1 published VSSAA article appear in VSSAA navigation.
 * Future Vancouver secondary schools can be enabled here when genuine coverage is published.
 */
export const SCHOOLS_CONFIG: readonly SchoolConfig[] = [
  {
    slug: 'point-grey',
    nameEn: 'Point Grey Secondary',
    nameZh: 'Point Grey 中学',
    shortNameEn: 'Point Grey',
    shortNameZh: 'Point Grey',
    abbreviations: ['PG', 'PGSS', 'Point Grey', 'Point Grey Secondary', 'Greyhounds'],
    enabled: true,
  },
  {
    slug: 'magee',
    nameEn: 'Magee Secondary',
    nameZh: 'Magee 中学',
    shortNameEn: 'Magee',
    shortNameZh: 'Magee',
    abbreviations: ['Magee', 'Magee Secondary', 'Lions'],
    enabled: true,
  },
  {
    slug: 'kitsilano',
    nameEn: 'Kitsilano Secondary',
    nameZh: 'Kitsilano 中学',
    shortNameEn: 'Kitsilano',
    shortNameZh: 'Kitsilano',
    abbreviations: ['Kits', 'Kitsilano', 'Kitsilano Secondary'],
    enabled: false,
  },
  {
    slug: 'lord-byng',
    nameEn: 'Lord Byng Secondary',
    nameZh: 'Lord Byng 中学',
    shortNameEn: 'Lord Byng',
    shortNameZh: 'Lord Byng',
    abbreviations: ['Byng', 'Lord Byng', 'Lord Byng Secondary'],
    enabled: false,
  },
  {
    slug: 'churchill',
    nameEn: 'Sir Winston Churchill Secondary',
    nameZh: 'Sir Winston Churchill 中学',
    shortNameEn: 'Winston Churchill',
    shortNameZh: 'Winston Churchill',
    abbreviations: ['Churchill', 'Winston Churchill', 'SWC'],
    enabled: false,
  },
  {
    slug: 'eric-hamber',
    nameEn: 'Eric Hamber Secondary',
    nameZh: 'Eric Hamber 中学',
    shortNameEn: 'Eric Hamber',
    shortNameZh: 'Eric Hamber',
    abbreviations: ['Hamber', 'Eric Hamber', 'Eric Hamber Secondary'],
    enabled: false,
  },
  {
    slug: 'prince-of-wales',
    nameEn: 'Prince of Wales Secondary',
    nameZh: 'Prince of Wales 中学',
    shortNameEn: 'Prince of Wales',
    shortNameZh: 'Prince of Wales',
    abbreviations: ['PW', 'Prince of Wales', 'Prince of Wales Secondary'],
    enabled: false,
  },
  {
    slug: 'university-hill',
    nameEn: 'University Hill Secondary',
    nameZh: 'University Hill 中学',
    shortNameEn: 'University Hill',
    shortNameZh: 'University Hill',
    abbreviations: ['UHill', 'U-Hill', 'University Hill', 'University Hill Secondary'],
    enabled: false,
  },
  {
    slug: 'vancouver-technical',
    nameEn: 'Vancouver Technical Secondary',
    nameZh: 'Vancouver Technical 中学',
    shortNameEn: 'Vancouver Technical',
    shortNameZh: 'Vancouver Technical',
    abbreviations: ['Van Tech', 'VanTech', 'Vancouver Technical'],
    enabled: false,
  },
  {
    slug: 'templeton',
    nameEn: 'Templeton Secondary',
    nameZh: 'Templeton 中学',
    shortNameEn: 'Templeton',
    shortNameZh: 'Templeton',
    abbreviations: ['Templeton', 'Templeton Secondary'],
    enabled: false,
  },
] as const;

export function getSchoolBySlug(slug: string | null | undefined): SchoolConfig | undefined {
  if (!slug) return undefined;
  const normalized = slug.trim().toLowerCase();
  return SCHOOLS_CONFIG.find((school) => school.slug === normalized);
}

/**
 * Potential VSSAA sports registry.
 * UI filters ONLY display sports that have >= 1 published VSSAA article.
 */
export const VSSAA_SPORTS_CONFIG: readonly VssaaSportConfig[] = [
  { id: 'basketball', labelEn: 'Basketball', labelZh: '篮球' },
  { id: 'soccer', labelEn: 'Soccer', labelZh: '足球' },
  { id: 'volleyball', labelEn: 'Volleyball', labelZh: '排球' },
  { id: 'field-hockey', labelEn: 'Field Hockey', labelZh: '曲棍球' },
  { id: 'rugby', labelEn: 'Rugby', labelZh: '英式橄榄球' },
  { id: 'ice-hockey', labelEn: 'Ice Hockey', labelZh: '冰球' },
  { id: 'badminton', labelEn: 'Badminton', labelZh: '羽毛球' },
  { id: 'track-and-field', labelEn: 'Track & Field', labelZh: '田径' },
  { id: 'cross-country', labelEn: 'Cross Country', labelZh: '越野跑' },
  { id: 'swimming', labelEn: 'Swimming', labelZh: '游泳' },
  { id: 'ultimate', labelEn: 'Ultimate', labelZh: '极限飞盘' },
] as const;

export function getVssaaSportById(id: string | null | undefined): VssaaSportConfig | undefined {
  if (!id) return undefined;
  return VSSAA_SPORTS_CONFIG.find((sport) => sport.id === id.trim().toLowerCase());
}

/**
 * Curated sport sub-bar tabs displayed under dedicated VSSAA school pages.
 */
export const VSSAA_SCHOOL_SPORT_TABS: Record<string, readonly string[]> = {
  'point-grey': ['soccer', 'basketball', 'volleyball', 'badminton', 'track-and-field'],
  magee: ['swimming', 'soccer', 'basketball', 'volleyball', 'ice-hockey'],
} as const;

export const VSSAA_AGE_LEVELS_CONFIG: readonly {
  id: VssaaAgeLevel;
  labelEn: string;
  labelZh: string;
}[] = [
  { id: 'senior', labelEn: 'Senior', labelZh: 'Senior 高年级' },
  { id: 'junior', labelEn: 'Junior', labelZh: 'Junior 初级' },
  { id: 'juvenile', labelEn: 'Juvenile', labelZh: 'Juvenile 少年组' },
  { id: 'bantam', labelEn: 'Bantam', labelZh: 'Bantam 低年级' },
] as const;

export const VSSAA_GENDERS_CONFIG: readonly {
  id: VssaaGenderCategory;
  labelEn: string;
  labelZh: string;
}[] = [
  { id: 'boys', labelEn: 'Boys', labelZh: '男子' },
  { id: 'girls', labelEn: 'Girls', labelZh: '女子' },
  { id: 'co-ed', labelEn: 'Co-ed', labelZh: '混合' },
] as const;

/**
 * School Life category registry (multi-school capable).
 * UI navigation ONLY renders categories with >= 1 published School Life article.
 */
export const SCHOOL_LIFE_CATEGORIES_CONFIG: readonly SchoolLifeCategoryConfig[] = [
  { id: 'student-council', labelEn: 'Student Council', labelZh: '学生会' },
  { id: 'school-events', labelEn: 'School Events', labelZh: '校园活动' },
  { id: 'clubs', labelEn: 'Clubs & Societies', labelZh: '社团组织' },
  { id: 'arts-performances', labelEn: 'Arts & Performances', labelZh: '艺术与演出' },
  { id: 'school-concerts', labelEn: 'School Concerts', labelZh: '校园音乐会' },
  { id: 'student-features', labelEn: 'Student Features', labelZh: '学生特写' },
  { id: 'school-traditions', labelEn: 'School Traditions', labelZh: '校园传统' },
  { id: 'graduation', labelEn: 'Graduation', labelZh: '毕业季' },
  { id: 'team-portraits', labelEn: 'Team Portraits', labelZh: '校队肖像' },
  { id: 'creative-photography', labelEn: 'Creative Photography', labelZh: '创意摄影' },
] as const;

export function getSchoolLifeCategoryById(
  id: string | null | undefined,
): SchoolLifeCategoryConfig | undefined {
  if (!id) return undefined;
  return SCHOOL_LIFE_CATEGORIES_CONFIG.find((cat) => cat.id === id.trim().toLowerCase());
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
  preferredHeroLeadId: 'hero-stanford-sideline',
  preferredFeaturedSupportingIds: [
    'pro-vfc-inter-toronto-3-3',
    'campus-pg-magee-soccer',
  ] as readonly string[],
  preferredTeamArticleIds: {
    'bc-lions': 'pro-bc-lions-redblacks',
    'vancouver-fc': 'pro-vfc-callum-irving-retirement',
    'vancouver-canadians': 'pro-vancouver-canadians-g2',
    'vancouver-rise-fc': 'hero-stanford-sideline',
  } as Record<string, string>,
  preferredVssaaLeadId: 'campus-pg-sr-vb-senior-night',
  preferredSchoolLifeArticleId: 'campus-pg-stuco-fall-fiesta',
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
