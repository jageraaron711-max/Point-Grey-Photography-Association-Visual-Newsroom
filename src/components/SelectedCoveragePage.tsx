import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Article } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import { formatVancouverDate } from '../utils/editorialLogic';
import { getArticleCanonicalPath, getAuthorHref } from '../utils/router';
import { EditorialImage } from './EditorialImage';

interface SelectedCoveragePageProps {
  articles: Article[];
  onNavigate: (href: string, event?: React.MouseEvent) => void;
  onSelectArticle: (article: Article, event?: React.MouseEvent) => void;
}

const MATCHDAY_IDS = [
  'hero-stanford-sideline',
  'pro-bc-lions-redblacks',
  'pro-vfc-inter-toronto-3-3',
  'pro-vfc-callum-irving-retirement',
  'pro-vancouver-fc-supra',
  'pro-vancouver-fc-finale',
  'pro-vancouver-canadians-g2',
  'pro-vancouver-canadians-g1',
  'school-lead',
];

const SUPPORTER_CULTURE_IDS = [
  'pro-whitecaps-playoff-march',
  'pro-whitecaps-march-amber-hao',
];

export const SelectedCoveragePage: React.FC<SelectedCoveragePageProps> = ({
  articles,
  onNavigate,
  onSelectArticle,
}) => {
  const { locale, t } = useLocale();
  const isZh = locale === 'zh';

  const byId = new Map(articles.map((a) => [a.id, a]));
  const matchdayItems = MATCHDAY_IDS.map((id) => byId.get(id)).filter((a): a is Article => Boolean(a));
  const supporterItems = SUPPORTER_CULTURE_IDS.map((id) => byId.get(id)).filter((a): a is Article => Boolean(a));

  const renderCard = (article: Article) => {
    const href = getArticleCanonicalPath(article);
    const authorHref = getAuthorHref(article.author);
    const formattedDate = formatVancouverDate(article.eventDate ?? article.publishedAt, locale);
    const frameCount = article.galleryFrames?.length ?? 1;

    return (
      <article
        key={article.id}
        className="flex flex-col border-b border-[var(--rule-subtle)] pb-6"
      >
        <a
          href={href}
          onClick={(e) => onSelectArticle(article, e)}
          className="group block overflow-hidden bg-[var(--bg-image-placeholder)] aspect-[16/10] mb-3.5"
        >
          <EditorialImage
            src={article.imageUrl}
            alt={article.imageAlt}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="w-full h-full object-cover object-center group-hover:scale-[1.015] transition-transform duration-500"
          />
        </a>
        <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--accent-text)] mb-1.5">
          {article.seriesLabel ?? article.categoryLabel}
          {article.venue ? ` · ${article.venue}` : ''}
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
          <span>{isZh ? `${frameCount} 帧` : `${frameCount} ${frameCount === 1 ? 'frame' : 'frames'}`}</span>
        </div>
        {article.coverageScope && (
          <p className="mt-2 font-mono text-[11px] text-[var(--text-muted)] border-t border-[var(--rule-subtle)] pt-2">
            {article.coverageScope}
          </p>
        )}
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
            ? '本页汇总 PGPA 视觉新闻社在 BC Lions、Vancouver FC、Vancouver Canadians、Vancouver Rise FC 及 UBC Thunderbirds 赛场拍摄的原创报道，并将场外球迷游行街拍单独归类标注，便于俱乐部媒体部门快速核实摄影师署名与拍摄范围。'
            : 'A curated index of original PGPA matchday coverage across BC Lions, Vancouver FC, Vancouver Canadians, Vancouver Rise FC and UBC Thunderbirds, with pre-match street supporter culture separated clearly below for transparent credit and scope review.'}
        </p>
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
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
              ? '以下两组白浪队（Vancouver Whitecaps FC）季后赛赛前游行影像均在市中心公共街道与 BC Place 场外拍摄，独立保留每位摄影师署名，不涉及球场内持证比赛区域。'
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
            ? '需要核实具体报道或摄影师信息？请查阅我们的机构说明与联系页面。'
            : 'Need to verify a dispatch, photographer credit or editorial standard?'}
        </p>
        <div className="flex items-center gap-5 font-mono text-[12px]">
          <a
            href="/about"
            onClick={(e) => onNavigate('/about', e)}
            className="inline-flex items-center gap-1 text-[var(--accent-text)] hover:underline underline-offset-4"
          >
            <span>{isZh ? '关于 PGPA' : 'About PGPA'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="/contact"
            onClick={(e) => onNavigate('/contact', e)}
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
