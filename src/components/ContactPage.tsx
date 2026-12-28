import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, Mail, Trash2 } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import {
  buildEditorialMailto,
  buildInquiryBody,
  buildInquirySubject,
  clearLegacySubscriberStorage,
  CONTACT_TOPICS,
  getPublicEditorialEmail,
  hasLegacySubscriberStorage,
  type ContactTopicId,
} from '../config/siteConfig';
import { getContributeHref, getLocalizedPath } from '../utils/router';

interface ContactPageProps {
  initialTopic?: ContactTopicId;
  initialReferenceUrl?: string;
  initialFrame?: number;
  onNavigate: (href: string, event?: React.MouseEvent) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  initialTopic,
  initialReferenceUrl,
  initialFrame,
  onNavigate,
}) => {
  const { locale } = useLocale();
  const isZh = locale === 'zh';

  const publicEmail = getPublicEditorialEmail();
  const [selectedTopic, setSelectedTopic] = useState<ContactTopicId>(
    initialTopic ?? 'general',
  );
  const [referenceUrl, setReferenceUrl] = useState<string>(initialReferenceUrl ?? '');
  const [frameNumberInput, setFrameNumberInput] = useState<string>(
    initialFrame && initialFrame >= 1 ? String(initialFrame) : '',
  );
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedTemplate, setCopiedTemplate] = useState(false);
  const [hasLegacySub, setHasLegacySub] = useState(false);
  const [legacyCleared, setLegacyCleared] = useState(false);

  useEffect(() => {
    if (initialTopic) setSelectedTopic(initialTopic);
  }, [initialTopic]);

  useEffect(() => {
    if (initialReferenceUrl !== undefined) setReferenceUrl(initialReferenceUrl);
  }, [initialReferenceUrl]);

  useEffect(() => {
    if (initialFrame && initialFrame >= 1) setFrameNumberInput(String(initialFrame));
  }, [initialFrame]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setHasLegacySub(hasLegacySubscriberStorage(window.localStorage));
    }
  }, []);

  const parsedFrame = Number.parseInt(frameNumberInput, 10);
  const validFrame = Number.isFinite(parsedFrame) && parsedFrame >= 1 ? parsedFrame : undefined;

  const templateOptions = {
    topic: selectedTopic,
    locale,
    referenceUrl,
    frameNumber: validFrame,
  };

  const subjectPreview = buildInquirySubject(selectedTopic, locale);
  const bodyPreview = buildInquiryBody(templateOptions);
  const mailtoHref = publicEmail ? buildEditorialMailto(publicEmail, templateOptions) : null;

  const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopyEmail = async () => {
    if (!publicEmail) return;
    if (await copyToClipboard(publicEmail)) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const handleCopyTemplate = async () => {
    const fullText = publicEmail
      ? `${isZh ? '收件人' : 'To'}: ${publicEmail}\n${bodyPreview}`
      : bodyPreview;
    if (await copyToClipboard(fullText)) {
      setCopiedTemplate(true);
      window.setTimeout(() => setCopiedTemplate(false), 2200);
    }
  };

  const handleClearLegacySubscriber = () => {
    if (typeof window === 'undefined') return;
    if (clearLegacySubscriberStorage(window.localStorage)) {
      setHasLegacySub(false);
      setLegacyCleared(true);
    }
  };

  const selectedCoverageHref = getLocalizedPath('/selected-coverage', locale);
  const contributeHref = getContributeHref(locale);
  const aboutHref = getLocalizedPath('/about', locale);
  const homeHref = getLocalizedPath('/', locale);

  return (
    <article className="py-10 sm:py-14 max-w-[920px]">
      <header className="border-b-2 border-[var(--rule-strong)] pb-6 mb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
          {isZh ? '编辑部联络 · 核验与更正' : 'Editorial Desk & Reader Requests'}
        </p>
        <h1 className="font-serif text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
          {isZh ? '联系编辑部与更正入口' : 'Contact & Editorial Desk'}
        </h1>
        <p className="mt-4 text-[16px] leading-[1.65] text-[var(--text-secondary)] max-w-2xl">
          {isZh
            ? '球队媒体部门、学校教练、学生摄影师、读者及家长可通过以下通道联系 PGPA 视觉新闻社，提交一般咨询、媒体核验、赛事采访邀请、学生摄影师加入申请、图片授权、事实更正或照片下架请求。'
            : 'Reach PGPA Visual Newsroom for general inquiries, media verification, coverage requests, student photographer applications, photo licensing, factual corrections, or image removal requests.'}
        </p>
      </header>

      <div className="space-y-10 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
        {/* Public Editorial Inbox Status (Configurable via VITE_PUBLIC_EDITORIAL_EMAIL; never fabricated) */}
        <section
          data-testid="editorial-inbox-box"
          className="bg-[var(--bg-surface)] border border-[var(--rule-subtle)] p-6 sm:p-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)] mb-2">
            {isZh ? '编辑部公共联系邮箱' : 'Public Editorial Inbox'}
          </p>

          {publicEmail ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${publicEmail}`}
                  data-testid="editorial-email-link"
                  className="font-serif text-[22px] sm:text-[26px] font-bold text-[var(--text-primary)] hover:text-[var(--accent-text)] underline decoration-[var(--border-strong)] underline-offset-4 break-all"
                >
                  {publicEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent-blue)]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copiedEmail
                      ? isZh
                        ? '已复制地址'
                        : 'Address Copied'
                      : isZh
                        ? '复制邮箱地址'
                        : 'Copy Address'}
                  </span>
                </button>
              </div>
              <p className="text-[13.5px] text-[var(--text-secondary)]">
                {isZh
                  ? '可直接点击邮箱发送，或使用下方预设主题模板打开默认邮件客户端 / 一键复制完整请求正文。'
                  : 'Write directly to the desk above, or pick a request category below to open your email client with a structured template or copy the request text.'}
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              <h2 className="font-serif text-[21px] font-bold text-[var(--text-primary)]">
                {isZh
                  ? '公开编辑部邮箱尚未配置完成'
                  : 'Public editorial inbox configuration pending'}
              </h2>
              <p className="text-[14px] text-[var(--text-secondary)]">
                {isZh
                  ? '为避免展示未核实的地址或无效表单，本站不预设虚构邮箱，也不会在未发送时提示“已提交”。待 PGPA 确认并启用公开编辑部邮箱后，此处将直接显示可点击的地址。正在审核采访申请的俱乐部媒体部门，可通过随申请材料附上的授权联系人回复；您也可使用下方模板一键复制规范的请求正文。'
                  : 'To avoid publishing an unverified placeholder address or simulating a form submission, no email address is fabricated here. Once PGPA confirms and publishes its public editorial inbox, the clickable address will appear directly in this panel. Club media departments reviewing an active credential request may reply through the assignment contact submitted with the application, and anyone can prepare and copy a structured request below.'}
              </p>
            </div>
          )}
        </section>

        {/* 4 Structured Inquiry Templates (Media Verification, Correction, Licensing, Removal) */}
        <section
          aria-labelledby="structured-request-heading"
          className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:p-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)] mb-1.5">
            {isZh ? '规范请求模板 · 无需填写敏感个人信息' : 'Structured Request Builder'}
          </p>
          <h2
            id="structured-request-heading"
            className="font-serif text-[22px] font-bold text-[var(--text-primary)] mb-2"
          >
            {isZh ? '选择事项类型并生成请求正文' : 'Choose a Request Type'}
          </h2>
          <p className="text-[13.5px] text-[var(--text-secondary)] mb-5">
            {isZh
              ? '只需填写报道链接、图片序号（如适用）与简要说明即可，请勿附带学生证号或其他敏感个人信息。'
              : 'Only the article URL, frame number (if applicable) and a brief note are needed. Please do not include student IDs or sensitive personal information.'}
          </p>

          {/* 7 Topic Selectors */}
          <div
            role="radiogroup"
            aria-label={isZh ? '请求类型' : 'Inquiry category'}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6"
          >
            {CONTACT_TOPICS.map((topic) => {
              const active = selectedTopic === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedTopic(topic.id)}
                  className={`text-left border p-3.5 transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--accent-blue)] bg-[var(--bg-subtle)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span className="block font-serif text-[15.5px] font-bold text-[var(--text-primary)]">
                    {isZh ? topic.labelZh : topic.labelEn}
                  </span>
                  <span className="mt-1 block text-[12px] leading-snug text-[var(--text-muted)]">
                    {isZh ? topic.summaryZh : topic.summaryEn}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedTopic === 'student-photographer' && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 text-[13px]">
              <p className="text-[var(--text-secondary)]">
                {isZh
                  ? '申请加入 PGPA 学生摄影师网络？建议使用专属申请表填写学校、拍摄方向与作品集链接。'
                  : 'Applying to join the PGPA Student Photographer Network? Use our dedicated application page with school, role and portfolio fields.'}
              </p>
              <a
                href={contributeHref}
                onClick={(e) => onNavigate(contributeHref, e)}
                className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4 shrink-0"
              >
                <span>{isZh ? '前往加入我们（/contribute）' : 'Open Student Photographer Page'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}

          {/* Prefilled / Editable Reference URL & Frame Number (Never stored or transmitted) */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mb-5">
            <div className="sm:col-span-9">
              <label
                htmlFor="contact-ref-url"
                className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
              >
                {isZh ? '报道或海报链接（选填）' : 'Article or Poster URL (Optional)'}
              </label>
              <input
                id="contact-ref-url"
                type="url"
                value={referenceUrl}
                onChange={(e) => setReferenceUrl(e.target.value)}
                placeholder="https://pgpavisualnewsroom.netlify.app/sports/..."
                className="w-full h-10 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-3">
              <label
                htmlFor="contact-ref-frame"
                className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
              >
                {isZh ? '图片帧号（选填）' : 'Frame # (Optional)'}
              </label>
              <input
                id="contact-ref-frame"
                type="number"
                min={1}
                value={frameNumberInput}
                onChange={(e) => setFrameNumberInput(e.target.value)}
                placeholder={isZh ? '如 2' : 'e.g. 2'}
                className="w-full h-10 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none"
              />
            </div>
          </div>

          {/* Live Structured Preview */}
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4">
            <p className="font-mono text-[11px] text-[var(--accent-text)] mb-2">
              {subjectPreview}
            </p>
            <pre
              data-testid="contact-template-preview"
              className="whitespace-pre-wrap font-mono text-[12px] leading-relaxed text-[var(--text-secondary)]"
            >
              {bodyPreview}
            </pre>
          </div>

          {/* Action Row: Open Mailto (only when real email configured) + Copy Template (always available) */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {mailtoHref && (
              <a
                href={mailtoHref}
                className="inline-flex h-10 items-center gap-2 bg-[var(--accent-button-bg)] px-4 text-xs font-semibold text-[var(--accent-button-text)] hover:bg-[var(--accent-button-hover)] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isZh ? '在邮件客户端中打开' : 'Open in Email App'}</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleCopyTemplate}
              data-testid="copy-request-template-btn"
              className="inline-flex h-10 items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
            >
              {copiedTemplate ? (
                <Check className="h-3.5 w-3.5 text-[var(--accent-blue)]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {copiedTemplate
                  ? isZh
                    ? '已复制请求模板'
                    : 'Request Text Copied'
                  : isZh
                    ? '复制完整请求正文'
                    : 'Copy Prefilled Request Text'}
              </span>
            </button>
          </div>
        </section>

        {/* Takedown & Verification Workflow Reference */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
          <div className="border-t border-[var(--rule-strong)] pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2">
              {isZh ? '俱乐部与赛事主办方核验' : 'Clubs & Media Accreditation'}
            </p>
            <h2 className="font-serif text-[19px] font-bold text-[var(--text-primary)] mb-2">
              {isZh ? '快速查阅代表作与摄影师署名' : 'Verify Credits & Original Coverage'}
            </h2>
            <p className="text-[14px] mb-3.5">
              {isZh
                ? '代表作精选页面按赛日摄影与场外球迷文化分类整理，每篇作品均附可复制的永久链接与作者档案入口。'
                : 'Our Selected Coverage page separates matchday photography from pre-match street supporter culture, with copyable permalinks and contributor profiles.'}
            </p>
            <a
              href={selectedCoverageHref}
              onClick={(e) => onNavigate(selectedCoverageHref, e)}
              className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--accent-text)] hover:underline underline-offset-4"
            >
              <span>{isZh ? '查看代表作精选（Selected Coverage）' : 'View Selected Coverage'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="border-t border-[var(--rule-strong)] pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2">
              {isZh ? '校园照片下架与清理流程' : 'Image Takedown Scope'}
            </p>
            <h2 className="font-serif text-[19px] font-bold text-[var(--text-primary)] mb-2">
              {isZh ? '核实后同步移除全部关联文件' : 'Complete File & Cache Removal'}
            </h2>
            <p className="text-[14px]">
              {isZh
                ? '如确认需下架某幅校园或活动照片，编辑部将按流程同步处理以下全部副本：报道内主图、响应式缩略图、社交分享预览图（OG）、直接图片 URL 以及托管平台 CDN 缓存。'
                : 'When a removal request is confirmed by editors, we remove the primary image, responsive thumbnail variants, social preview metadata, direct asset URL and refresh the hosting CDN cache.'}
            </p>
          </div>
        </section>

        {/* Local-Only Legacy Browser Storage Cleanup (Only removes pg_visual_newsroom_subscribers_v1) */}
        {(hasLegacySub || legacyCleared) && (
          <section
            data-testid="legacy-subscriber-cleanup"
            className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-5"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-text)] mb-1.5">
              {isZh ? '本机浏览器隐私清理' : 'Local Browser Storage Cleanup'}
            </p>
            {legacyCleared ? (
              <p className="text-[13.5px] text-[var(--text-secondary)]">
                {isZh
                  ? '已从本机浏览器中清除旧版订阅邮箱记录。您的收藏文章、语言和深浅色偏好均已完整保留。'
                  : 'Legacy alert-email data has been removed from this browser. Your saved articles, language and theme preferences were not affected.'}
              </p>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-[13.5px] text-[var(--text-secondary)]">
                  {isZh
                    ? '检测到当前浏览器仍保留早期版本的本地邮件提醒记录。由于邮件推送功能已暂停，您可一键仅清除该本地邮箱记录（不会上传数据，也不会清除您的收藏文章或语言/主题设置）。'
                    : 'This browser still holds a legacy local alert-email record from an earlier build. Email alerts are disabled; you can clear only that local record below without affecting saved articles, language or theme settings.'}
                </p>
                <button
                  type="button"
                  onClick={handleClearLegacySubscriber}
                  className="inline-flex shrink-0 items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isZh ? '仅清除旧版邮箱记录' : 'Clear Legacy Email Record'}</span>
                </button>
              </div>
            )}
          </section>
        )}

        <div className="pt-4 border-t border-[var(--rule-subtle)] flex flex-wrap gap-6 text-[13px] font-mono">
          <a
            href={contributeHref}
            onClick={(e) => onNavigate(contributeHref, e)}
            className="text-[var(--accent-text)] hover:underline underline-offset-4"
          >
            {isZh ? '加入学生摄影师网络' : 'Join Student Photographer Network'}
          </a>
          <a
            href={aboutHref}
            onClick={(e) => onNavigate(aboutHref, e)}
            className="text-[var(--accent-text)] hover:underline underline-offset-4"
          >
            {isZh ? '阅读关于我们与编辑准则' : 'Read About & Editorial Standards'}
          </a>
          <a
            href={homeHref}
            onClick={(e) => onNavigate(homeHref, e)}
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            {isZh ? '返回新闻站首页' : 'Return to Front Page'}
          </a>
        </div>
      </div>
    </article>
  );
};
