import React, { useState } from 'react';
import { ArrowRight, Check, Link2, Mail } from 'lucide-react';
import type { Article } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import {
  buildArticleShareUrl,
  formatVancouverDate,
  getArticleSortTimestamp,
} from '../utils/editorialLogic';
import { buildContactHref } from '../config/siteConfig';
import { copyTextToClipboard } from '../utils/clipboard';
import {
  getArticleCanonicalPath,
  getAuthorHref,
  getLocalizedPath,
  getSectionHref,
} from '../utils/router';
import { EditorialImage } from './EditorialImage';

export const SELECTED_COVERAGE_FEATURED_IDS = [
  'hero-stanford-sideline',
  'pro-vfc-inter-toronto-3-3',
  'pro-vancouver-canadians-g2',
] as const;

interface SelectedCoveragePageProps {
  articles: Article[];
  onNavigate: (href: string, event?: React.MouseEvent) => void;
  onSelectArticle: (article: Article, event?: React.MouseEvent) => void;
}

export function getSelectedCoverageGroups(articles: Article[]): {
  matchdayItems: Article[];
  supporterItems: Article[];
} {
  const selected = articles.filter((article) => article.isSelectedCoverage);
  const sortChronologically = (a: Article, b: Article) => {
    const tsA = getArticleSortTimestamp(a);
    const tsB = getArticleSortTimestamp(b);
    if (tsA !== null && tsB !== null && tsA !== tsB) return tsB - tsA;
    if (tsA !== null && tsB === null) return -1;
    if (tsA === null && tsB !== null) return 1;
    return (a.selectedCoverageOrder ?? 999) - (b.selectedCoverageOrder ?? 999);
  };

  const rawMatchday = selected.filter(
    (article) => article.selectedCoverageGroup !== 'supporter-culture',
  );
  const byId = new Map(rawMatchday.map((item) => [item.id, item]));
  const featured: Article[] = [];
  const featuredSet = new Set<string>();

  for (const id of SELECTED_COVERAGE_FEATURED_IDS) {
    const found = byId.get(id);
    if (found && !featuredSet.has(found.id)) {
      featured.push(found);
      featuredSet.add(found.id);
    }
  }

  const remaining = rawMatchday
    .filter((article) => !featuredSet.has(article.id))
    .sort(sortChronologically);

  const matchdayItems = [...featured, ...remaining];

  const supporterItems = selected
    .filter((article) => article.selectedCoverageGroup === 'supporter-culture')
    .sort(sortChronologically);

  return { matchdayItems, supporterItems };
}

export const SelectedCoveragePage: React.FC<SelectedCoveragePageProps> = ({
  articles,
  onNavigate,
  onSelectArticle,
}) => {
  const { locale, t } = useLocale();
  const isZh = locale === 'zh';
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const { matchdayItems, supporterItems } = getSelectedCoverageGroups(articles);
  const aboutHref = getLocalizedPath('/about', locale);
  const contactHref = getLocalizedPath('/contact', locale);
  const proSportsHref = getSectionHref('pro-sports', locale);

  const handleCopyPermalink = async (article: Article) => {
    if (typeof window === 'undefined') return;
    const shareUrl = buildArticleShareUrl(window.location.origin, article, undefined, locale);
    const copied = await copyTextToClipboard(shareUrl);
    if (copied) {
      setCopiedId(article.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === article.id ? null : prev)), 2200);
    }
  };

  const renderCard = (article: Article) => {
    const href = getArticleCanonicalPath(article, locale);
    const authorHref = getAuthorHref(article.author, locale);
    const formattedDate = formatVancouverDate(article.eventDate ?? article.publishedAt, locale);
    const frameCount = article.galleryFrames?.length ?? 1;
    const isPhotoTribute = article.contentType === 'photo-tribute';
    const absoluteRef =
      typeof window !== 'undefined'
        ? buildArticleShareUrl(window.location.origin, article, undefined, locale)
        : href;
    const verifyHref = buildContactHref({
      topic: 'media-verification',
      url: absoluteRef,
      locale,
    });
    const isCopied = copiedId === article.id;

    return (
      <article
        key={article.id}
        data-testid={`selected-card-${article.id}`}
        className="flex flex-col border-b border-[var(--rule-subtle)] pb-6"
      >
        <a
          href={href}
          onClick={(e) => onSelectArticle(article, e)}
          className="group block overflow-hidden bg-[var(--bg-image-placeholder)] mb-3.5"
        >
          <EditorialImage
            src={article.imageUrl}
            alt={article.imageAlt}
            aspect="16/9"
            sizes="(max-width: 768px) 100vw, 33vw"
            className="group-hover:scale-[1.015] transition-transform duration-500"
          />
        </a>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--accent-text)] mb-1.5">
          <span>{article.seriesLabel ?? article.categoryLabel}</span>
          {isPhotoTribute && (
            <span
              data-testid={`tribute-badge-${article.id}`}
              className="border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--text-primary)]"
            >
              {isZh ? '影像纪念' : 'Photo tribute'}
            </span>
          )}
          {article.venue && <span className="text-[var(--text-muted)]">· {article.venue}</span>}
        </div>
        <h3 className="font-serif text-[20px] font-bold leading-[1.22] text-[var(--text-primary)] mb-2">
          <a
            href={href}
            onClick={(e) => onSelectArticle(article, e)}
            className="hover:text-[var(--accent-text)] transition-colors"
          >
            {article.headline}
          </a>
        </h3>
        <p className="text-[13.5px] leading-[1.55] text-[var(--text-secondary)] line-clamp-3 mb-3">
          {article.deck}
        </p>
        <div className="mt-auto pt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[var(--text-muted)]">
          <a
            href={authorHref}
            onClick={(e) => onNavigate(authorHref, e)}
            className="text-[var(--text-primary)] hover:text-[var(--accent-text)] hover:underline underline-offset-2"
          >
            {article.author}
          </a>
          <span>·</span>
          <span>
            {formattedDate ? (
              <time dateTime={article.eventDate ?? article.publishedAt}>{formattedDate}</time>
            ) : (
              t.archiveDateFallback
            )}
          </span>
          <span>·</span>
          <span>
            {isZh ? `${frameCount} 帧` : `${frameCount} ${frameCount === 1 ? 'frame' : 'frames'}`}
          </span>
        </div>
        {article.coverageScope && (
          <p className="mt-2 font-mono text-[11px] text-[var(--text-muted)] border-t border-[var(--rule-subtle)] pt-2">
            {article.coverageScope}
          </p>
        )}
        <div className="mt-3 pt-2.5 border-t border-[var(--rule-subtle)] flex flex-wrap items-center justify-between gap-3 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => handleCopyPermalink(article)}
            className="inline-flex items-center gap-1 text-[var(--accent-text)] hover:underline underline-offset-4 cursor-pointer"
          >
            {isCopied ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {isCopied
                ? isZh
                  ? '已复制链接'
                  : 'Link Copied'
                : isZh
                  ? '复制永久链接'
                  : 'Copy Permalink'}
            </span>
          </button>
          <a
            href={verifyHref}
            onClick={(e) => onNavigate(verifyHref, e)}
            className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--accent-text)] hover:underline underline-offset-4"
          >
            <Mail className="h-3 w-3" aria-hidden="true" />
            <span>{isZh ? '核验 / 联系' : 'Verify / Contact'}</span>
          </a>
        </div>
      </article>
    );
  };

  return (
    <div className="py-10 sm:py-14">
      <header className="border-b-2 border-[var(--rule-strong)] pb-6 mb-10 max-w-[920px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
          {isZh ? '对外代表作索引 · 媒体核验目录' : 'Selected Coverage Portfolio'}
        </p>
        <h1 className="font-serif text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
          {isZh ? '大温哥华体育与赛场代表作精选' : 'Selected Sports & Matchday Coverage'}
        </h1>
        <p className="mt-4 text-[16px] leading-[1.65] text-[var(--text-secondary)]">
          {isZh
            ? '面向球队媒体部门、高校体育部与编辑合作方的精简作品索引：前列优先展示职业赛场边线实拍，纪念图集与场外街头球迷文化分区独立标注，每条均附摄影师署名、拍摄范围与永久链接。'
            : 'A curated portfolio index for club media desks, university athletics and editorial partners: live matchday photography leads the grid, with photo tributes and outside-stadium supporter culture clearly labeled for credit and scope verification.'}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11.5px]">
          <a
            href={proSportsHref}
            onClick={(e) => onNavigate(proSportsHref, e)}
            className="inline-flex items-center gap-1 text-[var(--accent-text)] hover:underline underline-offset-4"
          >
            <span>{isZh ? '浏览全部职业体育' : 'All Pro Sports'}</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </a>
          <a
            href={aboutHref}
            onClick={(e) => onNavigate(aboutHref, e)}
            className="inline-flex items-center gap-1 text-[var(--accent-text)] hover:underline underline-offset-4"
          >
            <span>{isZh ? '关于与准则' : 'About & Standards'}</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </a>
          <a
            href={contactHref}
            onClick={(e) => onNavigate(contactHref, e)}
            className="inline-flex items-center gap-1 text-[var(--accent-text)] hover:underline underline-offset-4"
          >
            <span>{isZh ? '媒体核验联系' : 'Media Verification Contact'}</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Matchday & Sideline Photography */}
      <section className="mb-14">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--rule-strong)] pb-3 mb-7">
          <h2 className="font-serif text-[24px] font-bold text-[var(--text-primary)]">
            {isZh ? '职业赛场与高校边线报道' : 'Pro & University Matchday Coverage'}
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
            {isZh ? `${matchdayItems.length} 篇原创报道` : `${matchdayItems.length} Original Dispatches`}
          </span>
        </div>
        <div
          data-testid="selected-matchday-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10"
        >
          {matchdayItems.map(renderCard)}
        </div>
      </section>

      {/* Supporter Culture — Explicitly Labeled Outside Stadium */}
      <section className="mb-12">
        <div className="border-b border-[var(--rule-strong)] pb-3 mb-4">
          <h2 className="font-serif text-[24px] font-bold text-[var(--text-primary)]">
            {isZh
              ? '球迷文化纪实（赛前 / 球场外街头拍摄）'
              : 'Supporter Culture (Pre-Match / Outside Stadium)'}
          </h2>
          <p className="mt-1.5 text-[14px] text-[var(--text-secondary)] max-w-2xl">
            {isZh
              ? '以下两组白浪队（Vancouver Whitecaps FC）季后赛赛前游行影像均在市中心公共街道与 BC Place 场外拍摄，独立保留每位摄影师署名，不涉及球场内比赛区域。'
              : 'Both Vancouver Whitecaps FC playoff march dispatches below were photographed on public downtown streets outside BC Place ahead of kickoff, credited individually to each photographer.'}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-3">
          {supporterItems.map(renderCard)}
        </div>
      </section>

      <footer className="border-t border-[var(--rule-subtle)] pt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[13px] text-[var(--text-muted)]">
          {isZh
            ? '需要核实具体报道、摄影师信息或提交更正？请查阅机构说明或直接联系编辑部。'
            : 'Need to verify a dispatch, photographer credit or editorial standard?'}
        </p>
        <div className="flex items-center gap-5 font-mono text-[12px]">
          <a
            href={aboutHref}
            onClick={(e) => onNavigate(aboutHref, e)}
            className="inline-flex items-center gap-1 text-[var(--accent-text)] hover:underline underline-offset-4"
          >
            <span>{isZh ? '关于 PGPA' : 'About PGPA'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={contactHref}
            onClick={(e) => onNavigate(contactHref, e)}
            className="inline-flex items-center gap-1 text-[var(--accent-text)] hover:underline underline-offset-4"
          >
            <span>{isZh ? '联系编辑部' : 'Contact Desk'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
};
