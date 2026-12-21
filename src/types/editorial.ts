export type ChannelId =
  | 'ubc-thunderbirds'
  | 'pro-sports'
  | 'campus-sports'
  | 'campus-events'
  | 'cityscapes';

export type PrimarySectionId =
  | 'campus'
  | 'pro-sports'
  | 'ubc'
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
  | 'contact';

export type SportsSubSection = 'pro-sports' | 'ubc-thunderbirds';

export type CampusSubSection = 'campus-sports' | 'campus-events';

export type PhotoEssayFilter = 'all' | 'urban' | 'nature';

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
  label: string;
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
  correction?: ArticleCorrection;
  sources?: ArticleSource[];
  relatedArticleIds?: string[];
  footerByline?: string;
  galleryFrames?: GalleryFrame[];
  videoMeta?: {
    duration: string;
    director: string;
    chapters: VideoChapter[];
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
