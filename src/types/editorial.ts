export type ChannelId =
  | 'ubc-thunderbirds'
  | 'pro-sports'
  | 'campus-sports'
  | 'campus-events'
  | 'cityscapes';

export type PrimarySectionId =
  | 'pro-sports'
  | 'ubc'
  | 'vssaa'
  | 'campus'
  | 'supporter-culture';

export type ArticleSectionId = PrimarySectionId | 'photo-essays';

export type ThemeMode = 'system' | 'light' | 'dark';

export type Locale = 'en' | 'zh';

export type NavSectionId =
  | PrimarySectionId
  | 'cityscapes'
  | 'posters'
  | 'latest'
  | 'about'
  | 'contact'
  | 'contribute';

export type SportsSubSection = 'pro-sports' | 'ubc-thunderbirds';

export type CampusSubSection = 'campus-sports' | 'campus-events';

export type PhotoEssayFilter = 'all' | 'urban' | 'nature';

export type VssaaAgeLevel = 'senior' | 'junior' | 'juvenile' | 'bantam';

export type VssaaGenderCategory = 'boys' | 'girls' | 'co-ed';

export type SchoolLifeCategoryId =
  | 'student-council'
  | 'school-events'
  | 'clubs'
  | 'arts-performances'
  | 'school-concerts'
  | 'student-features'
  | 'school-traditions'
  | 'graduation'
  | 'team-portraits'
  | 'creative-photography';

export interface SchoolConfig {
  slug: string;
  nameEn: string;
  nameZh: string;
  shortNameEn: string;
  shortNameZh: string;
  abbreviations: string[];
  /** Only enabled schools with >= 1 published article appear in VSSAA school navigation. */
  enabled: boolean;
}

export interface VssaaSportConfig {
  id: string;
  labelEn: string;
  labelZh: string;
}

export interface VssaaFilterState {
  schoolSlug?: string;
  sport?: string;
  ageLevel?: VssaaAgeLevel;
  genderCategory?: VssaaGenderCategory;
  season?: string;
  photographer?: string;
}

export interface SchoolLifeCategoryConfig {
  id: SchoolLifeCategoryId;
  labelEn: string;
  labelZh: string;
}

export interface NavSectionMeta {
  id: NavSectionId;
  label: string;
  deskNote: string;
  href: string;
  tier: 'primary' | 'secondary';
}

export interface ProTeamConfig {
  id: string;
  nameEn: string;
  nameZh: string;
  sportEn: string;
  sportZh: string;
  leagueEn: string;
  leagueZh: string;
  featured: boolean;
}

export interface UbcSportConfig {
  id: string;
  labelEn: string;
  labelZh: string;
}

export interface SupporterFeatureConfig {
  id: string;
  slug: string;
  nameEn: string;
  nameZh: string;
  descriptionEn: string;
  descriptionZh: string;
  independenceNoteEn: string;
  independenceNoteZh: string;
  websiteUrl?: string;
  websiteLabel?: string;
}

export interface SupporterTopicConfig {
  id: string;
  labelEn: string;
  labelZh: string;
}

export interface WeeklyReportItem {
  id: string;
  tag: string;
  summary: string;
  articleId?: string;
  scrollToFolio?: boolean;
}

export type MediaFormat = 'Photo Essay' | 'With Video' | 'Photo Gallery' | 'Field Report';

export type ArticleContentType =
  | 'match-report'
  | 'photo-gallery'
  | 'photo-tribute'
  | 'supporter-culture'
  | 'campus-event'
  | 'photo-essay'
  | 'creative-composite';

export interface ArticleSource {
  label: string;
  url: string;
}

export interface ArticleCorrection {
  date: string;
  note: string;
}

export interface GalleryFrame {
  id: string;
  imageUrl: string;
  alt?: string;
  caption: string;
  photographer: string;
  exif: string;
  orientation?: 'landscape' | 'portrait';
  width?: number;
  height?: number;
}

export interface VideoChapter {
  timestamp: string;
  seconds?: number;
  label: string;
}

export interface VideoClip {
  id: string;
  title: string;
  titleZh?: string;
  duration: string;
  videoUrl: string;
  posterUrl?: string;
  credit?: string;
  creditZh?: string;
  chapters: VideoChapter[];
}

export interface ArticleTributeStat {
  label: string;
  value: string;
}

export interface ArticleTribute {
  kicker: string;
  honoree: string;
  roleLine: string;
  stats: ArticleTributeStat[];
  signoff: string;
}

export interface ArticleRosterPlayer {
  number?: string;
  name: string;
}

export interface ArticleRosterGroup {
  label: string;
  members: string[];
}

export interface ArticleRoster {
  kicker: string;
  title: string;
  subtitle?: string;
  playersHeading: string;
  players: ArticleRosterPlayer[];
  staffGroups: ArticleRosterGroup[];
}

export interface Article {
  id: string;
  slug: string;
  channel: ChannelId;
  primarySection: ArticleSectionId;
  teamId?: string;
  ubcSportId?: string;
  supporterGroups?: string[];
  supporterFeatureIds?: string[];
  supporterTopicIds?: string[];
  eventGroupId?: string;
  /** Multi-school slugs participating in or documented by this article (e.g. ['point-grey', 'magee']). */
  schools?: string[];
  /** Confirmed competition name (e.g. 'VSSAA', 'Canada West', 'CPL', 'NSL', 'NWL', 'CFL'). */
  competition?: string;
  /** Standardized sport slug (e.g. 'soccer', 'volleyball', 'field-hockey', 'baseball', 'football'). */
  sport?: string;
  /** Human-readable division label when verified (e.g. 'Senior Boys Soccer', 'Junior Girls Volleyball'). */
  division?: string;
  divisionZh?: string;
  ageLevel?: VssaaAgeLevel;
  genderCategory?: VssaaGenderCategory;
  tier?: string;
  season?: string;
  finalScore?: string;
  schoolLifeCategory?: SchoolLifeCategoryId;
  categoryLabel: string;
  seriesLabel: string;
  contentType: ArticleContentType;
  essaySubCategory?: 'urban' | 'nature';
  isBreaking?: boolean;
  breakingUntil?: string;
  eventDate?: string;
  publishedAt?: string;
  updatedAt?: string;
  venue?: string;
  coverageScope?: string;
  isSelectedCoverage?: boolean;
  selectedCoverageGroup?: 'matchday' | 'supporter-culture';
  selectedCoverageOrder?: number;
  editorialNote?: string;
  headline: string;
  deck: string;
  author: string;
  authorRole: string;
  photographers?: string[];
  minutesAgo: number;
  readMinutes: number;
  mediaBadge: MediaFormat;
  imageUrl: string;
  imageAlt: string;
  preserveAspectRatio?: boolean;
  photoCredit: string;
  photoCaption: string;
  topics: string[];
  placement: 'hero' | 'latest' | 'channel-lead' | 'channel-compact';
  body: string[];
  pullQuote?: {
    text: string;
    attribution: string;
  };
  tribute?: ArticleTribute;
  roster?: ArticleRoster;
  correction?: ArticleCorrection;
  sources?: ArticleSource[];
  relatedArticleIds?: string[];
  footerByline?: string;
  galleryFrames?: GalleryFrame[];
  videoMeta?: {
    duration: string;
    director: string;
    videoUrl?: string;
    posterUrl?: string;
    credit?: string;
    creditZh?: string;
    chapters: VideoChapter[];
    clips?: VideoClip[];
  };
}

export interface ChannelMeta {
  id: ChannelId;
  label: string;
  deskNote: string;
}

export interface TrendingTopic {
  id: string;
  label: string;
  slug: string;
}

export type AlertFrequency = 'instant' | 'morning-briefing';

export interface SubscriberRecord {
  email: string;
  frequency: AlertFrequency;
  subscribedAt: string;
  source: 'morning-briefing' | 'header-modal';
}

export interface PosterEdition {
  id: string;
  editionCode: string;
  title: string;
  subtitle: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  preserveFullPlate?: boolean;
  designer?: string;
  photographer?: string;
  location: string;
  year: string;
  previewAspect?: string;
  dimensions: string;
  printSpec?: string;
  paperStock: string;
  cameraSpec: string;
  editionRun: string;
  backgroundStory: string[];
  designNotes: string;
}

export interface DailyThought {
  id: string;
  quote: string;
  originalMotto?: string;
  author: string;
  role: string;
  context: string;
  source?: string;
}
