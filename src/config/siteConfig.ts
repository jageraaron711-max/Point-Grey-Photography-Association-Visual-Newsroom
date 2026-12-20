import type { Locale } from '../types/editorial';

export type ContactTopicId =
  | 'media-verification'
  | 'correction'
  | 'licensing'
  | 'removal';

export interface ContactTopicMeta {
  id: ContactTopicId;
  labelEn: string;
  labelZh: string;
  subjectEn: string;
  subjectZh: string;
  summaryEn: string;
  summaryZh: string;
}

export const CONTACT_TOPICS: ContactTopicMeta[] = [
  {
    id: 'media-verification',
    labelEn: 'Media Verification',
    labelZh: '媒体核验',
    subjectEn: '[PGPA Newsroom] Media Verification',
    subjectZh: '[PGPA 视觉新闻社] 媒体核验',
    summaryEn: 'Verify photographer credits, original dispatches, or coverage scope for club media offices.',
    summaryZh: '供俱乐部媒体部门核实摄影师署名、原创报道链接及拍摄范围。',
  },
  {
    id: 'correction',
    labelEn: 'Factual Correction',
    labelZh: '事实更正',
    subjectEn: '[PGPA Newsroom] Factual Correction',
    subjectZh: '[PGPA 视觉新闻社] 事实更正',
    summaryEn: 'Report an error in a score, player name, date, venue, team division, or caption.',
    summaryZh: '提交比分、球员姓名、日期、场馆、队别或图注勘误。',
  },
  {
    id: 'licensing',
    labelEn: 'Photo Licensing',
    labelZh: '图片授权',
    subjectEn: '[PGPA Newsroom] Photo Licensing Inquiry',
    subjectZh: '[PGPA 视觉新闻社] 图片授权咨询',
    summaryEn: 'Request editorial reuse permission for photographs or STORMFRAME poster plates.',
    summaryZh: '咨询新闻照片或 STORMFRAME 海报的非商业/编辑授权使用。',
  },
  {
    id: 'removal',
    labelEn: 'Image Removal',
    labelZh: '照片下架',
    subjectEn: '[PGPA Newsroom] Image Removal Request',
    subjectZh: '[PGPA 视觉新闻社] 照片下架请求',
    summaryEn: 'Request removal or editing of a campus or event photograph with only the link and frame number.',
    summaryZh: '申请修改或下架校园及活动照片，仅需提供链接、帧号与简要原因。',
  },
];

export const LEGACY_SUBSCRIBERS_STORAGE_KEY = 'pg_visual_newsroom_subscribers_v1';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function getPublicEditorialEmail(override?: string): string | null {
  const raw =
    override !== undefined
      ? override
      : typeof import.meta !== 'undefined' &&
          (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_PUBLIC_EDITORIAL_EMAIL
        ? (import.meta as { env?: Record<string, string | undefined> }).env!.VITE_PUBLIC_EDITORIAL_EMAIL
        : '';

  const trimmed = (raw ?? '').trim();
  if (!trimmed || !EMAIL_PATTERN.test(trimmed)) {
    return null;
  }
  return trimmed;
}

export function isValidContactTopic(value: string | null | undefined): value is ContactTopicId {
  return CONTACT_TOPICS.some((topic) => topic.id === value);
}

export function buildContactHref(options: {
  topic?: ContactTopicId;
  url?: string;
  frame?: number;
  locale?: Locale;
}): string {
  const base = options.locale === 'zh' ? '/zh/contact' : '/contact';
  const params = new URLSearchParams();
  if (options.topic) params.set('topic', options.topic);
  if (options.url?.trim()) params.set('url', options.url.trim());
  if (options.frame && options.frame >= 1) params.set('frame', String(options.frame));
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

export interface InquiryTemplateOptions {
  topic: ContactTopicId;
  locale: Locale;
  referenceUrl?: string;
  frameNumber?: number;
}

export function buildInquirySubject(topic: ContactTopicId, locale: Locale): string {
  const meta = CONTACT_TOPICS.find((item) => item.id === topic) ?? CONTACT_TOPICS[0];
  return locale === 'zh' ? meta.subjectZh : meta.subjectEn;
}

export function buildInquiryBody(options: InquiryTemplateOptions): string {
  const { topic, locale, referenceUrl, frameNumber } = options;
  const refLine = referenceUrl?.trim() || (locale === 'zh' ? '（请粘贴报道或海报链接）' : '(paste article or poster URL)');
  const frameLine =
    frameNumber && frameNumber >= 1
      ? locale === 'zh'
        ? `第 ${frameNumber} 帧`
        : `Frame ${frameNumber}`
      : locale === 'zh'
        ? '（如适用，请注明图片序号或海报编号）'
        : '(frame number or poster code, if applicable)';

  if (locale === 'zh') {
    const detailPrompt =
      topic === 'media-verification'
        ? '核验事项（俱乐部/机构名称及需要核实的作品）：'
        : topic === 'correction'
          ? '更正说明（请简述错误内容及官方赛报/参考来源）：'
          : topic === 'licensing'
            ? '授权用途说明（使用渠道、署名方式及时间范围）：'
            : '下架或修改原因（简要说明即可，无需提供学生证号等敏感信息）：';

    return [
      `主题：${buildInquirySubject(topic, 'zh')}`,
      `相关链接：${refLine}`,
      `涉及图片/帧号：${frameLine}`,
      detailPrompt,
      '',
      '回复联系邮箱或姓名（选填）：',
    ].join('\n');
  }

  const detailPrompt =
    topic === 'media-verification'
      ? 'Verification details (club/organization and dispatches to verify):'
      : topic === 'correction'
        ? 'Correction details (summary of the error and official source or match sheet):'
        : topic === 'licensing'
          ? 'Intended editorial use (channel, credit format and timing):'
          : 'Brief reason for removal or edit (do not include student IDs or sensitive personal information):';

  return [
    `Subject: ${buildInquirySubject(topic, 'en')}`,
    `Reference URL: ${refLine}`,
    `Frame / Poster Code: ${frameLine}`,
    detailPrompt,
    '',
    'Preferred reply contact (optional):',
  ].join('\n');
}

export function buildEditorialMailto(
  email: string,
  options: InquiryTemplateOptions,
): string {
  const subject = encodeURIComponent(buildInquirySubject(options.topic, options.locale));
  const body = encodeURIComponent(buildInquiryBody(options));
  return `mailto:${email}?subject=${subject}&body=${body}`;
}

export interface StorageLike {
  getItem(key: string): string | null;
  removeItem(key: string): void;
}

export function hasLegacySubscriberStorage(storage?: StorageLike | null): boolean {
  if (!storage) return false;
  try {
    const raw = storage.getItem(LEGACY_SUBSCRIBERS_STORAGE_KEY);
    if (!raw) return false;
    const trimmed = raw.trim();
    return trimmed.length > 0 && trimmed !== '[]';
  } catch {
    return false;
  }
}

export function clearLegacySubscriberStorage(storage?: StorageLike | null): boolean {
  if (!storage) return false;
  try {
    storage.removeItem(LEGACY_SUBSCRIBERS_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
