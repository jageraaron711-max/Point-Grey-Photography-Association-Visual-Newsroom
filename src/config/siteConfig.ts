import type { Locale } from '../types/editorial';

export type ContactTopicId =
  | 'general'
  | 'media-verification'
  | 'assignments'
  | 'student-photographer'
  | 'licensing'
  | 'correction'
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
    id: 'general',
    labelEn: 'General Editorial Enquiries',
    labelZh: '一般编辑部咨询',
    subjectEn: '[PGPA Newsroom] General Editorial Enquiry',
    subjectZh: '[PGPA 视觉新闻社] 一般编辑部咨询',
    summaryEn: 'General questions about PGPA Visual Newsroom, coverage scope, or editorial policies.',
    summaryZh: '关于 PGPA 视觉新闻社、报道范围或编辑规范的一般性咨询。',
  },
  {
    id: 'media-verification',
    labelEn: 'Media Verification',
    labelZh: '媒体核验',
    subjectEn: '[PGPA Newsroom] Media Verification',
    subjectZh: '[PGPA 视觉新闻社] 媒体核验',
    summaryEn: 'Verify photographer credits, original dispatches, or coverage scope for club and school media offices.',
    summaryZh: '供俱乐部及学校媒体部门核实摄影师署名、原创报道链接及拍摄范围。',
  },
  {
    id: 'assignments',
    labelEn: 'Photography Assignments',
    labelZh: '活动与赛事拍摄邀约',
    subjectEn: '[PGPA Newsroom] Photography Assignment Request',
    subjectZh: '[PGPA 视觉新闻社] 摄影报道与活动拍摄邀约',
    summaryEn: 'Invite PGPA student photographers to cover a Vancouver school fixture, campus event, or community story.',
    summaryZh: '邀请 PGPA 学生摄影师报道温哥华中学赛事、校园活动或社区故事。',
  },
  {
    id: 'student-photographer',
    labelEn: 'Student Photographer Applications',
    labelZh: '学生摄影师加入申请',
    subjectEn: '[PGPA Newsroom] Student Photographer Network Application',
    subjectZh: '[PGPA 视觉新闻社] 学生摄影师网络申请',
    summaryEn: 'Apply to join the PGPA Student Photographer Network and cover high school sports or school life.',
    summaryZh: '申请加入 PGPA 学生摄影师网络，记录中学体育赛事或校园生活。',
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
    id: 'correction',
    labelEn: 'Corrections',
    labelZh: '事实更正',
    subjectEn: '[PGPA Newsroom] Factual Correction',
    subjectZh: '[PGPA 视觉新闻社] 事实更正',
    summaryEn: 'Report an error in a score, player name, school, date, venue, team division, or caption.',
    summaryZh: '提交比分、球员姓名、学校、日期、场馆、队别或图注勘误。',
  },
  {
    id: 'removal',
    labelEn: 'Image Removal Requests',
    labelZh: '照片下架请求',
    subjectEn: '[PGPA Newsroom] Image Removal Request',
    subjectZh: '[PGPA 视觉新闻社] 照片下架请求',
    summaryEn: 'Request removal or editing of a school or event photograph with only the link and frame number.',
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
  const refLine =
    referenceUrl?.trim() ||
    (locale === 'zh' ? '（请粘贴报道或海报链接）' : '(paste article or poster URL)');
  const frameLine =
    frameNumber && frameNumber >= 1
      ? locale === 'zh'
        ? `第 ${frameNumber} 帧`
        : `Frame ${frameNumber}`
      : locale === 'zh'
        ? '（如适用，请注明图片序号或海报编号）'
        : '(frame number or poster code, if applicable)';

  if (locale === 'zh') {
    const detailPrompt: Record<ContactTopicId, string> = {
      general: '咨询内容说明：',
      'media-verification': '核验事项（俱乐部/学校名称及需要核实的作品）：',
      assignments: '拍摄邀约详情（日期、时间、地点、赛事/活动名称及主办方许可说明）：',
      'student-photographer':
        '申请说明（常用称呼、就读中学、作品集链接、感兴趣的运动/栏目及简短自我介绍；请勿提供学生证号、家庭住址或出生日期）：',
      licensing: '授权用途说明（使用渠道、署名方式及时间范围）：',
      correction: '更正说明（请简述错误内容及官方赛报/参考来源）：',
      removal: '下架或修改原因（简要说明即可，无需提供学生证号等敏感信息）：',
    };

    const lines = [`主题：${buildInquirySubject(topic, 'zh')}`];
    if (topic === 'correction' || topic === 'licensing' || topic === 'removal' || topic === 'media-verification') {
      lines.push(`相关链接：${refLine}`);
      lines.push(`涉及图片/帧号：${frameLine}`);
    }
    lines.push(detailPrompt[topic], '', '回复联系邮箱或姓名（选填）：');
    return lines.join('\n');
  }

  const detailPrompt: Record<ContactTopicId, string> = {
    general: 'Message details:',
    'media-verification': 'Verification details (club/school and dispatches to verify):',
    assignments: 'Event details (date, time, venue, fixture/event name and site permission contact):',
    'student-photographer':
      'Application details (preferred name, school, portfolio link, preferred sports/roles and short intro; do not include student IDs, home address or date of birth):',
    licensing: 'Intended editorial use (channel, credit format and timing):',
    correction: 'Correction details (summary of the error and official source or match sheet):',
    removal: 'Brief reason for removal or edit (do not include student IDs or sensitive personal information):',
  };

  const lines = [`Subject: ${buildInquirySubject(topic, 'en')}`];
  if (topic === 'correction' || topic === 'licensing' || topic === 'removal' || topic === 'media-verification') {
    lines.push(`Reference URL: ${refLine}`);
    lines.push(`Frame / Poster Code: ${frameLine}`);
  }
  lines.push(detailPrompt[topic], '', 'Preferred reply contact (optional):');
  return lines.join('\n');
}

export function buildEditorialMailto(
  email: string,
  options: InquiryTemplateOptions,
): string {
  const subject = encodeURIComponent(buildInquirySubject(options.topic, options.locale));
  const body = encodeURIComponent(buildInquiryBody(options));
  return `mailto:${email}?subject=${subject}&body=${body}`;
}

export interface ContributorApplicationInput {
  preferredName: string;
  school: string;
  email: string;
  portfolioUrl: string;
  preferredRole: string;
  preferredSports: string;
  introduction: string;
}

export function buildContributorApplicationBody(
  input: ContributorApplicationInput,
  locale: Locale,
): string {
  if (locale === 'zh') {
    return [
      'PGPA 学生摄影师网络申请',
      `常用称呼：${input.preferredName.trim() || '（未填写）'}`,
      `就读学校：${input.school.trim() || '（未填写）'}`,
      `联系邮箱：${input.email.trim() || '（未填写）'}`,
      `申请角色：${input.preferredRole.trim() || '（未填写）'}`,
      `作品集链接：${input.portfolioUrl.trim() || '（未填写）'}`,
      `感兴趣的项目/栏目：${input.preferredSports.trim() || '（未填写）'}`,
      '',
      '简短介绍：',
      input.introduction.trim() || '（未填写）',
    ].join('\n');
  }

  return [
    'PGPA Student Photographer Network Application',
    `Preferred Name: ${input.preferredName.trim() || '(not provided)'}`,
    `School: ${input.school.trim() || '(not provided)'}`,
    `Email Address: ${input.email.trim() || '(not provided)'}`,
    `Preferred Role: ${input.preferredRole.trim() || '(not provided)'}`,
    `Photography Portfolio Link: ${input.portfolioUrl.trim() || '(not provided)'}`,
    `Preferred Sports / Coverage: ${input.preferredSports.trim() || '(not provided)'}`,
    '',
    'Short Introduction:',
    input.introduction.trim() || '(not provided)',
  ].join('\n');
}

export function buildContributorMailto(
  email: string,
  input: ContributorApplicationInput,
  locale: Locale,
): string {
  const subject = encodeURIComponent(
    locale === 'zh'
      ? `[PGPA 学生摄影师申请] ${input.school.trim() || 'Vancouver'} — ${input.preferredName.trim() || '申请人'}`
      : `[PGPA Student Photographer Network] ${input.school.trim() || 'Vancouver'} — ${input.preferredName.trim() || 'Applicant'}`,
  );
  const body = encodeURIComponent(buildContributorApplicationBody(input, locale));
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
