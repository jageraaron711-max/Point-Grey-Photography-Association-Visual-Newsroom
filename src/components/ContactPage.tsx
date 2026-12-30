import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Mail, Trash2 } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import {
  buildEditorialMailto,
  buildInquiryBody,
  buildInquirySubject,
  clearLegacySubscriberStorage,
  CONTACT_TOPICS,
  extractFrameFromReferenceUrl,
  getPublicEditorialEmail,
  hasLegacySubscriberStorage,
  isSafeHttpUrl,
  parseStrictPositiveInt,
  syncFrameInReferenceUrl,
  type ContactTopicId,
} from '../config/siteConfig';
import { copyTextToClipboard } from '../utils/clipboard';
import { getContributeHref, getLocalizedPath } from '../utils/router';

interface ContactPageProps {
  initialTopic?: ContactTopicId;
  initialReferenceUrl?: string;
  initialFrame?: number;
  initialClip?: number;
  onNavigate: (href: string, event?: React.MouseEvent) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  initialTopic,
  initialReferenceUrl,
  initialFrame,
  initialClip,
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
  const [clipNumber, setClipNumber] = useState<number | undefined>(
    initialClip && initialClip >= 1 ? initialClip : undefined,
  );
  // Strictly in-memory note — never serialized to URL, localStorage, or telemetry
  const [briefNote, setBriefNote] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedTemplate, setCopiedTemplate] = useState(false);
  const [copyErrorText, setCopyErrorText] = useState<string | null>(null);
  const [statusAnnouncement, setStatusAnnouncement] = useState<string>('');
  const [hasLegacySub, setHasLegacySub] = useState(false);
  const [legacyCleared, setLegacyCleared] = useState(false);
  const topicRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const fallbackTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Sync or reset prefill state whenever route query props change (prevents stale prefill on plain /contact)
  useEffect(() => {
    setSelectedTopic(initialTopic ?? 'general');
  }, [initialTopic]);

  useEffect(() => {
    setReferenceUrl(initialReferenceUrl ?? '');
  }, [initialReferenceUrl]);

  useEffect(() => {
    setFrameNumberInput(initialFrame && initialFrame >= 1 ? String(initialFrame) : '');
  }, [initialFrame]);

  useEffect(() => {
    setClipNumber(initialClip && initialClip >= 1 ? initialClip : undefined);
  }, [initialClip]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setHasLegacySub(hasLegacySubscriberStorage(window.localStorage));
    }
  }, []);

  const validFrame = parseStrictPositiveInt(frameNumberInput);
  const hasInvalidFrameInput =
    frameNumberInput.trim().length > 0 && validFrame === undefined;
  const hasInvalidUrlInput =
    referenceUrl.trim().length > 0 && !isSafeHttpUrl(referenceUrl.trim());

  const handleReferenceUrlChange = (nextUrl: string) => {
    setReferenceUrl(nextUrl);
    const extracted = extractFrameFromReferenceUrl(nextUrl);
    if (extracted !== undefined) {
      setFrameNumberInput(String(extracted));
      setClipNumber(undefined);
    }
  };

  const handleFrameNumberChange = (nextValue: string) => {
    setFrameNumberInput(nextValue);
    setClipNumber(undefined);
    const parsed = parseStrictPositiveInt(nextValue);
    if (referenceUrl.trim() && isSafeHttpUrl(referenceUrl.trim())) {
      if (nextValue.trim() === '') {
        setReferenceUrl((prev) => syncFrameInReferenceUrl(prev, undefined));
      } else if (parsed !== undefined) {
        setReferenceUrl((prev) => syncFrameInReferenceUrl(prev, parsed));
      }
    }
  };

  const templateOptions = {
    topic: selectedTopic,
    locale,
    referenceUrl: hasInvalidUrlInput ? '' : referenceUrl,
    frameNumber: validFrame,
    clipNumber,
    note: briefNote,
  };

  const subjectPreview = buildInquirySubject(selectedTopic, locale);
  const bodyPreview = buildInquiryBody(templateOptions);
  const mailtoHref = publicEmail ? buildEditorialMailto(publicEmail, templateOptions) : null;

  const fullCopyableTemplate = publicEmail
    ? `${isZh ? '收件人' : 'To'}: ${publicEmail}\n${bodyPreview}`
    : bodyPreview;

  const handleCopyEmail = async () => {
    if (!publicEmail) return;
    const ok = await copyTextToClipboard(publicEmail);
    if (ok) {
      setCopyErrorText(null);
      setCopiedEmail(true);
      setStatusAnnouncement(isZh ? '已复制编辑部邮箱地址。' : 'Editorial email address copied.');
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } else {
      setCopyErrorText(publicEmail);
      setStatusAnnouncement(
        isZh
          ? '浏览器拦截了自动复制，请手动选择下方文本复制。'
          : 'Automatic clipboard copy was blocked; select the text below to copy manually.',
      );
    }
  };

  const handleCopyTemplate = async () => {
    const ok = await copyTextToClipboard(fullCopyableTemplate);
    if (ok) {
      setCopyErrorText(null);
      setCopiedTemplate(true);
      setStatusAnnouncement(isZh ? '已复制完整请求模板。' : 'Prefilled request text copied.');
      window.setTimeout(() => setCopiedTemplate(false), 2200);
    } else {
      setCopyErrorText(fullCopyableTemplate);
      setStatusAnnouncement(
        isZh
          ? '浏览器拦截了自动复制，请在下方文本框手动全选复制。'
          : 'Clipboard copy was blocked; select and copy the text from the box below.',
      );
      window.setTimeout(() => {
        fallbackTextareaRef.current?.focus();
        fallbackTextareaRef.current?.select();
      }, 20);
    }
  };

  const handleTopicKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = CONTACT_TOPICS.length;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (index + 1) % total;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (index - 1 + total) % total;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = total - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      setSelectedTopic(CONTACT_TOPICS[nextIdx].id);
      topicRefs.current[nextIdx]?.focus();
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
    <article className="py-10 sm:py-14 w-full min-w-0 max-w-[920px] overflow-x-clip">
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {statusAnnouncement}
      </div>

      <header className="border-b-2 border-[var(--rule-strong)] pb-6 mb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
          {isZh ? '编辑部联络 · 核验与更正' : 'Editorial Desk & Reader Requests'}
        </p>
        <h1 className="font-serif text-[30px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
          {isZh ? '联系编辑部与更正入口' : 'Contact & Editorial Desk'}
        </h1>
        <p className="mt-4 text-[16px] leading-[1.65] text-[var(--text-secondary)] max-w-2xl">
          {isZh
            ? '球队媒体部门、学校教练、学生摄影师、读者及家长可通过以下通道联系 PGPA 视觉新闻社，提交一般咨询、媒体核验、赛事采访邀请、学生摄影师加入申请、图片授权、事实更正或照片下架请求。'
            : 'Reach PGPA Visual Newsroom for general inquiries, media verification, coverage requests, student photographer applications, photo licensing, factual corrections, or image removal requests.'}
        </p>
      </header>

      <div className="space-y-10 min-w-0 max-w-full text-[15px] leading-[1.7] text-[var(--text-secondary)]">
        {/* Public Editorial Inbox Status (Configurable via VITE_PUBLIC_EDITORIAL_EMAIL; never fabricated) */}
        <section
          data-testid="editorial-inbox-box"
          className="min-w-0 max-w-full bg-[var(--bg-surface)] border border-[var(--rule-subtle)] p-5 sm:p-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)] mb-2">
            {isZh ? '编辑部公共联系邮箱' : 'Public Editorial Inbox'}
          </p>

          {publicEmail ? (
            <div className="space-y-4 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${publicEmail}`}
                  data-testid="editorial-email-link"
                  className="font-serif text-[20px] sm:text-[26px] font-bold text-[var(--text-primary)] hover:text-[var(--accent-text)] underline decoration-[var(--border-strong)] underline-offset-4 break-all"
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
            <div className="space-y-2.5 min-w-0">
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

        {/* Structured Inquiry Templates */}
        <section
          aria-labelledby="structured-request-heading"
          className="min-w-0 max-w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 sm:p-8"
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

          {/* 7 Topic Selectors with roving tabIndex & Arrow-key support */}
          <div
            role="radiogroup"
            aria-label={isZh ? '请求类型' : 'Inquiry category'}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6"
          >
            {CONTACT_TOPICS.map((topic, index) => {
              const active = selectedTopic === topic.id;
              return (
                <button
                  key={topic.id}
                  ref={(el) => {
                    topicRefs.current[index] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelectedTopic(topic.id)}
                  onKeyDown={(e) => handleTopicKeyDown(e, index)}
                  className={`min-w-0 text-left border p-3.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] ${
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

          {/* Prefilled / Editable Reference URL & Frame Number (Synced, never persisted) */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mb-4">
            <div className="sm:col-span-9 min-w-0">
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
                onChange={(e) => handleReferenceUrlChange(e.target.value)}
                aria-invalid={hasInvalidUrlInput || undefined}
                placeholder="https://pgpavisualnewsroom.netlify.app/sports/..."
                className="w-full h-10 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none"
              />
              {hasInvalidUrlInput && (
                <p role="alert" className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
                  {isZh
                    ? '请输入以 https:// 或 http:// 开头的有效链接。'
                    : 'Enter a valid link starting with https:// or http://.'}
                </p>
              )}
            </div>
            <div className="sm:col-span-3 min-w-0">
              <label
                htmlFor="contact-ref-frame"
                className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
              >
                {clipNumber
                  ? isZh
                    ? `视频片段 #${clipNumber}`
                    : `Video Clip #${clipNumber}`
                  : isZh
                    ? '图片帧号（选填）'
                    : 'Frame # (Optional)'}
              </label>
              <input
                id="contact-ref-frame"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={frameNumberInput}
                onChange={(e) => handleFrameNumberChange(e.target.value)}
                aria-invalid={hasInvalidFrameInput || undefined}
                placeholder={isZh ? '如 2' : 'e.g. 2'}
                className="w-full h-10 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none"
              />
              {hasInvalidFrameInput && (
                <p role="alert" className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
                  {isZh ? '请输入大于等于 1 的正整数。' : 'Enter a whole number (1 or higher).'}
                </p>
              )}
            </div>
          </div>

          {/* Optional Brief Note (Strictly in-memory only) */}
          <div className="mb-5">
            <label
              htmlFor="contact-brief-note"
              className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
            >
              {isZh
                ? '简要说明（选填 · 仅本地页面内存预览，不保存不上传）'
                : 'Brief Note / Reason (Optional · stays in browser memory only)'}
            </label>
            <textarea
              id="contact-brief-note"
              rows={3}
              value={briefNote}
              onChange={(e) => setBriefNote(e.target.value)}
              placeholder={
                isZh
                  ? '简述需要更正的细节、核验事项或照片移除原因（请勿填写学生证号等敏感信息）'
                  : 'Briefly describe the factual correction, verification question, or photo request (no student IDs or sensitive personal details).'
              }
              className="w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none"
            />
          </div>

          {/* Live Structured Preview — strictly wrapped to prevent horizontal overflow on 320–390px */}
          <div className="min-w-0 max-w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4">
            <p className="min-w-0 max-w-full break-words [overflow-wrap:anywhere] font-mono text-[11px] text-[var(--accent-text)] mb-2">
              {subjectPreview}
            </p>
            <pre
              data-testid="contact-template-preview"
              className="min-w-0 max-w-full whitespace-pre-wrap break-words [overflow-wrap:anywhere] font-mono text-[12px] leading-relaxed text-[var(--text-secondary)]"
            >
              {bodyPreview}
            </pre>
          </div>

          {/* Manual-copy fallback shown only if browser clipboard API & execCommand both fail */}
          {copyErrorText && (
            <div
              role="alert"
              data-testid="contact-manual-copy-fallback"
              className="mt-4 border border-[var(--accent-blue)] bg-[var(--bg-subtle)] p-3.5 space-y-2"
            >
              <p className="text-xs font-medium text-[var(--text-primary)]">
                {isZh
                  ? '当前浏览器限制了自动写入剪贴板，请直接全选并复制下方内容：'
                  : 'Your browser blocked automatic clipboard access. Select and copy the text below manually:'}
              </p>
              <textarea
                ref={fallbackTextareaRef}
                readOnly
                rows={5}
                value={copyErrorText}
                onFocus={(e) => e.currentTarget.select()}
                className="w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-2.5 font-mono text-xs text-[var(--text-primary)]"
              />
            </div>
          )}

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
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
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
