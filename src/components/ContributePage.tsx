import React, { useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import {
  buildContributorApplicationBody,
  buildContributorMailto,
  getPublicEditorialEmail,
  isSafeHttpUrl,
  isValidSingleEmail,
} from '../config/siteConfig';
import { copyTextToClipboard } from '../utils/clipboard';
import { getLocalizedPath, getSectionHref, getVssaaSchoolHref } from '../utils/router';

interface ContributePageProps {
  onNavigate: (href: string, event?: React.MouseEvent) => void;
}

const ROLES = [
  {
    id: 'school-photographer',
    en: 'School Photographer',
    zh: '校园摄影师',
    descEn: 'Document student life, clubs, assemblies, concerts, arts and school community stories at your school.',
    descZh: '记录本校的学生活动、社团、集会、音乐会、艺术演出与校园人文故事。',
  },
  {
    id: 'sports-photographer',
    en: 'Sports Photographer',
    zh: '体育摄影师',
    descEn: 'Photograph VSSAA high school athletics, school fixtures and post-match moments with accurate captions.',
    descZh: '拍摄 VSSAA 中学体育比赛与场边瞬间，并配以准确的赛事记录与图注。',
  },
  {
    id: 'student-reporter',
    en: 'Student Reporter',
    zh: '学生记者',
    descEn: 'Write concise, verified match reports, feature profiles and bilingual captions alongside photography.',
    descZh: '撰写准确简洁的赛事战报、人物特写以及中英双语新闻图注。',
  },
  {
    id: 'photo-editor',
    en: 'Photo Editor',
    zh: '图片编辑',
    descEn: 'Help sequence photo galleries, verify factual details and maintain consistent editorial quality.',
    descZh: '协助图集选片编排、核对赛事事实细节，保持统一的编辑部视觉标准。',
  },
] as const;

type RoleId = (typeof ROLES)[number]['id'];

export function ContributePage({ onNavigate }: ContributePageProps) {
  const { locale } = useLocale();
  const isZh = locale === 'zh';
  const publicEmail = getPublicEditorialEmail();

  const [preferredName, setPreferredName] = useState('');
  const [school, setSchool] = useState('');
  const [email, setEmail] = useState('');
  const [selectedRoleId, setSelectedRoleId] = useState<RoleId>('sports-photographer');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [preferredSports, setPreferredSports] = useState('');
  const [introduction, setIntroduction] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [manualCopyText, setManualCopyText] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const manualTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const activeRole = ROLES.find((role) => role.id === selectedRoleId) ?? ROLES[1];
  const preferredRoleLabel = isZh ? activeRole.zh : activeRole.en;

  const formInput = {
    preferredName,
    school,
    email,
    preferredRole: preferredRoleLabel,
    portfolioUrl,
    preferredSports,
    introduction,
  };

  const applicationPreview = buildContributorApplicationBody(formInput, locale);

  const validateRequired = (): boolean => {
    if (!preferredName.trim() || !school.trim() || !email.trim()) {
      setValidationError(
        isZh
          ? '请至少填写您的常用称呼、就读学校及联系邮箱。'
          : 'Please enter your preferred name, school and email address.',
      );
      return false;
    }
    if (!isValidSingleEmail(email.trim())) {
      setValidationError(
        isZh
          ? '请输入有效的电子邮箱地址。'
          : 'Please enter a valid email address.',
      );
      return false;
    }
    if (portfolioUrl.trim() && !isSafeHttpUrl(portfolioUrl.trim())) {
      setValidationError(
        isZh
          ? '作品集链接必须以 https:// 或 http:// 开头。'
          : 'Portfolio URL must start with https:// or http://.',
      );
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handleCopyApplication = async () => {
    if (!validateRequired()) return;
    const text = publicEmail
      ? `${isZh ? '收件人' : 'To'}: ${publicEmail}\n\n${applicationPreview}`
      : applicationPreview;

    const ok = await copyTextToClipboard(text);
    if (ok) {
      setManualCopyText(null);
      setCopied(true);
      setStatusMessage(isZh ? '已复制规范申请正文。' : 'Prepared application text copied.');
      window.setTimeout(() => setCopied(false), 2400);
    } else {
      setCopied(false);
      setManualCopyText(text);
      setStatusMessage(
        isZh
          ? '自动复制受限，请手动选择下方申请正文复制。'
          : 'Automatic clipboard copy failed; select and copy the application text below.',
      );
      window.setTimeout(() => {
        manualTextareaRef.current?.focus();
        manualTextareaRef.current?.select();
      }, 20);
    }
  };

  const handleOpenEmail = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateRequired()) {
      e.preventDefault();
    }
  };

  const vssaaHref = getVssaaSchoolHref(undefined, locale);
  const contactHref = getSectionHref('contact', locale);
  const aboutHref = getSectionHref('about', locale);
  const homeHref = getLocalizedPath('/', locale);

  const mailtoHref = publicEmail
    ? buildContributorMailto(publicEmail, formInput, locale)
    : null;

  return (
    <article data-testid="contribute-page" className="py-10 sm:py-14 w-full min-w-0 max-w-[920px]">
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {statusMessage}
      </div>

      <header className="border-b-2 border-[var(--rule-strong)] pb-6 mb-10">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-blue)] mb-2">
          {isZh ? '加入编辑部 · 温哥华中学网络' : 'STUDENT CONTRIBUTORS · VANCOUVER'}
        </p>
        <h1 className="font-serif text-[30px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
          {isZh ? 'PGPA 学生摄影师网络' : 'PGPA Student Photographer Network'}
        </h1>
        <p className="mt-4 text-[16px] leading-[1.65] text-[var(--text-secondary)] max-w-2xl">
          {isZh
            ? '加入 PGPA 不断成长的温哥华学生摄影师网络，用镜头记录中学体育与校园故事。代表你的学校、建立个人作品集，并以完整署名发表原创摄影作品。'
            : 'Join PGPA’s growing network of student photographers documenting high school sports and school life across Vancouver. Represent your school, build your portfolio and publish your work with full photography credits.'}
        </p>
      </header>

      <div className="space-y-12 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
        {/* 4 Contributor Roles */}
        <section aria-labelledby="contributor-roles-heading">
          <h2
            id="contributor-roles-heading"
            className="font-serif text-[22px] font-bold text-[var(--text-primary)] mb-4"
          >
            {isZh ? '开放角色' : 'Contributor Roles'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ROLES.map((role) => (
              <div
                key={role.id}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
              >
                <h3 className="font-serif text-[18px] font-bold text-[var(--text-primary)]">
                  {isZh ? role.zh : role.en}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                  {isZh ? role.descZh : role.descEn}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Credits, Ownership & Editorial Responsibilities */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border-t border-[var(--rule-strong)] pt-4 space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-blue)]">
              {isZh ? '版权与完整署名' : 'Photography Credit & Ownership'}
            </p>
            <h2 className="font-serif text-[19px] font-bold text-[var(--text-primary)]">
              {isZh ? '保留作品版权与个人署名档案' : 'Full Credits & Contributor Portfolio'}
            </h2>
            <p className="text-[14px]">
              {isZh
                ? '每一位供稿摄影师与设计师均保留其原始作品的著作权，PGPA 在获得创作者许可并标注完整署名的前提下刊发作品，并汇总至可分享的个人作者专页，方便申请院校或媒体作品集展示。'
                : 'Contributors retain copyright in their original photographs and designs. PGPA publishes work with contributor permission and full credit on a shareable contributor profile page.'}
            </p>
          </div>

          <div className="border-t border-[var(--rule-strong)] pt-4 space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-blue)]">
              {isZh ? '编辑准则与拍摄许可' : 'Editorial Standards & Matchday Access'}
            </p>
            <h2 className="font-serif text-[19px] font-bold text-[var(--text-primary)]">
              {isZh ? '尊重学校规则，不承诺场馆证件' : 'School Permissions & Honest Reporting'}
            </h2>
            <p className="text-[14px]">
              {isZh
                ? '所有报道须遵守事实准确、尊重运动员与同学隐私的编辑规范。请注意：PGPA 为独立学生媒体，不承诺提供官方媒体证件、保证入场资格或代表任何学校官方合作；所有校内与赛事拍摄均须事先遵守相关学校及赛事主办方的许可规定。'
                : 'All submissions follow strict factual accuracy and student-privacy standards. PGPA does not guarantee media accreditation, automatic match access, or official school partnerships; assignments always require relevant school and event permissions.'}
            </p>
          </div>
        </section>

        {/* Safe Application Builder */}
        <section
          aria-labelledby="apply-form-heading"
          className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 sm:p-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-blue)] mb-1.5">
            {isZh ? '如何加入 · 作品集提交' : 'How to Apply · Portfolio Submission'}
          </p>
          <h2
            id="apply-form-heading"
            className="font-serif text-[23px] font-bold text-[var(--text-primary)]"
          >
            {isZh ? '填写申请信息' : 'Prepare Your Contributor Application'}
          </h2>

          {/* Upfront Delivery Notice — shown BEFORE the form so students know how submission works */}
          <div
            data-testid="contribute-delivery-notice"
            className="mt-3 border-l-2 border-l-[var(--accent-blue)] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 text-[13.5px] text-[var(--text-secondary)]"
          >
            {publicEmail ? (
              isZh ? (
                <>
                  填写完成后可直接通过默认邮件客户端发送至{' '}
                  <strong className="font-mono text-[var(--text-primary)]">{publicEmail}</strong>
                  ，或一键复制规范申请文本。请勿提供学生证号、家庭住址或出生日期。
                </>
              ) : (
                <>
                  Complete the fields below to open your email app addressed to{' '}
                  <strong className="font-mono text-[var(--text-primary)]">{publicEmail}</strong> or
                  copy the formatted text. Never include student IDs, home addresses, or dates of
                  birth.
                </>
              )
            ) : isZh ? (
              '提交方式说明：本站为静态出版物，公开编辑部收件邮箱正在确认配置中，因此本页不会在线传输表单或伪造“已提交”提示。您可先在下方整理规范申请文本并一键复制，通过 PGPA 校园编辑或后续公布的官方编辑部邮箱发送。请勿填写学生证号、家庭住址或出生日期。'
            ) : (
              'How submission works: Because PGPA Visual Newsroom is a static publication and a public editorial inbox is still being configured, this form does not transmit online or simulate a submission. Use it to prepare and copy a clean application to share with a PGPA school editor or send once the public inbox is published. Do not include student IDs, home addresses, or dates of birth.'
            )}
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            noValidate
            className="mt-6 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contrib-name"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
                >
                  {isZh ? '常用称呼 *' : 'Preferred Name *'}
                </label>
                <input
                  id="contrib-name"
                  type="text"
                  required
                  value={preferredName}
                  onChange={(e) => setPreferredName(e.target.value)}
                  placeholder={isZh ? '例如：Alex Chen' : 'e.g., Alex Chen'}
                  className="h-10 w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contrib-school"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
                >
                  {isZh ? '就读学校 *' : 'School *'}
                </label>
                <input
                  id="contrib-school"
                  type="text"
                  required
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  placeholder={isZh ? '例如：Magee Secondary / Kitsilano' : 'e.g., Magee Secondary'}
                  className="h-10 w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contrib-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
                >
                  {isZh ? '电子邮箱 *' : 'Email Address *'}
                </label>
                <input
                  id="contrib-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="h-10 w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contrib-role"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
                >
                  {isZh ? '申请角色' : 'Preferred Role'}
                </label>
                <select
                  id="contrib-role"
                  value={selectedRoleId}
                  onChange={(e) => setSelectedRoleId(e.target.value as RoleId)}
                  className="h-10 w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
                >
                  {ROLES.map((role) => (
                    <option key={role.id} value={role.id}>
                      {isZh ? role.zh : role.en}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contrib-portfolio"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
                >
                  {isZh ? '摄影作品集链接（选填）' : 'Photography Portfolio Link (Optional)'}
                </label>
                <input
                  id="contrib-portfolio"
                  type="url"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  placeholder="https://..."
                  className="h-10 w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contrib-sports"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
                >
                  {isZh ? '感兴趣的项目 / 栏目' : 'Preferred Sports / Coverage'}
                </label>
                <input
                  id="contrib-sports"
                  type="text"
                  value={preferredSports}
                  onChange={(e) => setPreferredSports(e.target.value)}
                  placeholder={isZh ? '例如：足球、排球、校园活动' : 'e.g., Soccer, Volleyball, Basketball'}
                  className="h-10 w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contrib-intro"
                className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
              >
                {isZh ? '简短自我介绍' : 'Short Introduction'}
              </label>
              <textarea
                id="contrib-intro"
                rows={4}
                value={introduction}
                onChange={(e) => setIntroduction(e.target.value)}
                placeholder={
                  isZh
                    ? '简述您的拍摄经验、常用设备（不限机型）以及想记录的赛事或校园故事。'
                    : 'Tell us briefly about your photography experience and the sports or school stories you hope to cover.'
                }
                className="w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
              />
            </div>

            {validationError && (
              <p role="alert" className="text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                {validationError}
              </p>
            )}

            {manualCopyText && (
              <div
                role="alert"
                data-testid="contribute-manual-copy-fallback"
                className="border border-[var(--accent-blue)] bg-[var(--bg-subtle)] p-3.5 space-y-2"
              >
                <p className="text-xs font-medium text-[var(--text-primary)]">
                  {isZh
                    ? '自动复制受限，请直接全选并复制下方申请正文：'
                    : 'Automatic copy was blocked by your browser. Select and copy the text below:'}
                </p>
                <textarea
                  ref={manualTextareaRef}
                  readOnly
                  rows={6}
                  value={manualCopyText}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-2.5 font-mono text-xs text-[var(--text-primary)]"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {mailtoHref && (
                <a
                  href={mailtoHref}
                  onClick={handleOpenEmail}
                  className="inline-flex h-10 items-center gap-2 bg-[var(--accent-button-bg)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-button-hover)] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isZh ? '在邮件客户端中发送申请' : 'Send Application via Email'}</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyApplication}
                data-testid="copy-contributor-application-btn"
                className="inline-flex h-10 items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[var(--accent-blue)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {copied
                    ? isZh
                      ? '已复制申请正文'
                      : 'Application Text Copied'
                    : isZh
                      ? '复制规范申请正文'
                      : 'Copy Prepared Application'}
                </span>
              </button>
            </div>
          </form>
        </section>

        <div className="pt-4 border-t border-[var(--rule-subtle)] flex flex-wrap gap-6 text-[13px] font-mono">
          <a
            href={vssaaHref}
            onClick={(e) => onNavigate(vssaaHref, e)}
            className="inline-flex items-center gap-1.5 text-[var(--accent-blue)] hover:underline underline-offset-4"
          >
            <span>{isZh ? '浏览 VSSAA 中学体育报道' : 'Browse VSSAA Coverage'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={contactHref}
            onClick={(e) => onNavigate(contactHref, e)}
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            {isZh ? '联系编辑部' : 'Contact Editorial Desk'}
          </a>
          <a
            href={aboutHref}
            onClick={(e) => onNavigate(aboutHref, e)}
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            {isZh ? '关于 PGPA 与编辑准则' : 'About & Editorial Standards'}
          </a>
          <a
            href={homeHref}
            onClick={(e) => onNavigate(homeHref, e)}
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            {isZh ? '返回首页' : 'Return to Front Page'}
          </a>
        </div>
      </div>
    </article>
  );
}
