export type ChannelId =
  | 'ubc-thunderbirds'
  | 'pro-sports'
  | 'campus-sports'
  | 'campus-events'
  | 'cityscapes';

export type ThemeMode = 'system' | 'light' | 'dark';

export type Locale = 'en' | 'zh';

export type NavSectionId =
  | 'sports'
  | 'campus-life'
  | 'cityscapes';

export type SportsSubSection = 'pro-sports' | 'ubc-thunderbirds';

export type CampusSubSection = 'campus-sports' | 'campus-events';

export interface NavSectionMeta {
  id: NavSectionId;
  label: string;
  deskNote: string;
}

export interface WeeklyReportItem {
  id: string;
  tag: string;
  summary: string;
  articleId?: string;
  scrollToFolio?: boolean;
}

export type MediaFormat = 'Photo Essay' | 'With Video' | 'Photo Gallery' | 'Field Report';

export interface GalleryFrame {
  id: string;
  imageUrl: string;
  caption: string;
  photographer: string;
  exif: string;
  orientation?: 'landscape' | 'portrait';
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
  channel: ChannelId;
  categoryLabel: string;
  seriesLabel: string;
  isBreaking?: boolean;
  headline: string;
  deck: string;
  author: string;
  authorRole: string;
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
  dimensions: string;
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
}


