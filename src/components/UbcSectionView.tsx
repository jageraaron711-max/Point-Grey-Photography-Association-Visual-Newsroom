import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Article } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import {
  formatPhotoCountLabel,
  formatViewPhotosCta,
} from '../config/sections';
import {
  getArticlePhotoCount,
  getAvailableUbcSports,
  getUbcArticles,
} from '../utils/frontPageLayout';
import { formatVancouverDate } from '../utils/editorialLogic';
import {
  getArticleCanonicalPath,
  getAuthorHref,
  getUbcSportHref,
} from '../utils/router';
import { EditorialImage } from './EditorialImage';

interface UbcSectionViewProps {
  articles: Article[];
  activeSportId?: string;
  onSelectArticle: (article: Article, event?: React.MouseEvent) => void;
  onNavigate: (href: string, event?: React.MouseEvent) => void;
}

export function UbcSectionView({
  articles,
  activeSportId,
  onSelectArticle,
  onNavigate,
}: UbcSectionViewProps) {
  const { locale, t } = useLocale();
  const isZh = locale === 'zh';

  const availableSports = getAvailableUbcSports(articles);
  const filteredArticles = getUbcArticles(articles, activeSportId);
  const allUbcHref = getUbcSportHref('all', locale);

  const leadArticle = filteredArticles[0] ?? null;
  const remainingArticles = filteredArticles.slice(1);

  return (
    <section data-testid="ubc-section" className="py-8 sm:py-10">
      <header className="border-t-2 border-[var(--accent-rule)] border-b border-b-[var(--border-hairline)] py-5 mb-8">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-blue)]">
          {isZh ? '大学体育 · CANADA WEST 边线纪实' : 'UNIVERSITY ATHLETICS · CANADA WEST'}
        </p>
        <div className="mt-1.5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-serif text-[30px] sm:text-[38px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
              {t.ubcThunderbirds}
            </h1>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--text-secondary)] max-w-2xl">
              {isZh
                ? 'PGPA 视觉新闻社在雷鸟体育场与 UBC 校园赛场拍摄的 UBC Thunderbirds 大学体育原创报道。'
                : 'Independent PGPA coverage of UBC Thunderbirds varsity athletics and Canada West fixtures from Point Grey.'}
            </p>
          </div>
          <span className="font-mono text-[11.5px] text-[var(--text-muted)] shrink-0">
            {isZh
              ? `${filteredArticles.length} 篇报道`
              : `${filteredArticles.length} ${filteredArticles.length === 1 ? 'dispatch' : 'dispatches'}`}
          </span>
        </div>

        {/* Show sport filters ONLY for sports with real published articles */}
        {availableSports.length > 0 && (
          <nav
            aria-label={isZh ? 'UBC 体育项目筛选' : 'Filter UBC sports'}
            className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-4"
          >
            <a
              href={allUbcHref}
              onClick={(e) => onNavigate(allUbcHref, e)}
              aria-current={!activeSportId ? 'page' : undefined}
              className={`px-3 py-1.5 font-mono text-[11.5px] font-semibold border transition-colors ${
                !activeSportId
                  ? 'border-[var(--accent-button-bg)] bg-[var(--accent-button-bg)] text-[var(--accent-button-text)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]'
              }`}
            >
              {t.allSportsLabel}
            </a>
            {availableSports.map((sport) => {
              const sportHref = getUbcSportHref(sport.id, locale);
              const selected = activeSportId === sport.id;
              return (
                <a
                  key={sport.id}
                  href={sportHref}
                  onClick={(e) => onNavigate(sportHref, e)}
                  aria-current={selected ? 'page' : undefined}
                  className={`px-3 py-1.5 font-mono text-[11.5px] font-semibold border transition-colors ${
                    selected
                      ? 'border-[var(--accent-button-bg)] bg-[var(--accent-button-bg)] text-[var(--accent-button-text)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]'
                  }`}
                >
                  {isZh ? sport.labelZh : sport.labelEn}
                </a>
              );
            })}
          </nav>
        )}
      </header>

      {/* Single-Article Featured Gallery Showcase (No duplicate filler cards) */}
      {leadArticle && remainingArticles.length === 0 && (
        <div data-testid="ubc-single-showcase" className="space-y-8">
          <article className="grid grid-cols-1 gap-7 lg:grid-cols-12 items-start">
            <a
              href={getArticleCanonicalPath(leadArticle, locale)}
              onClick={(e) => onSelectArticle(leadArticle, e)}
              className="group relative lg:col-span-7 block overflow-hidden bg-[var(--bg-image-placeholder)]"
            >
              <EditorialImage
                src={leadArticle.imageUrl}
                alt={leadArticle.imageAlt}
                aspect="16/9"
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority
                className="transition-transform duration-500 group-hover:scale-[1.015]"
              />
              <span className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 bg-[#0B2341]/92 px-3 py-1.5 font-mono text-[11.5px] font-medium text-white">
                <span>{formatViewPhotosCta(getArticlePhotoCount(leadArticle), locale)}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-blue)]">
                {leadArticle.seriesLabel ?? t.ubcThunderbirds}
                {leadArticle.venue ? ` · ${leadArticle.venue}` : ''}
              </p>
              <h2 className="font-serif text-[26px] sm:text-[32px] font-bold leading-[1.16] tracking-[-0.02em] text-[var(--text-primary)]">
                <a
                  href={getArticleCanonicalPath(leadArticle, locale)}
                  onClick={(e) => onSelectArticle(leadArticle, e)}
                  className="hover:text-[var(--accent-blue)] transition-colors"
                >
                  {leadArticle.headline}
                </a>
              </h2>
              <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)]">
                {leadArticle.deck}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11.5px] text-[var(--text-muted)]">
                <a
                  href={getAuthorHref(leadArticle.author, locale)}
                  onClick={(e) => onNavigate(getAuthorHref(leadArticle.author, locale), e)}
                  className="text-[var(--text-primary)] hover:text-[var(--accent-blue)] hover:underline underline-offset-2"
                >
                  {leadArticle.author}
                </a>
                <span>·</span>
                <span>
                  {formatVancouverDate(leadArticle.eventDate ?? leadArticle.publishedAt, locale) ??
                    t.archiveDateFallback}
                </span>
                <span>·</span>
                <span>{formatPhotoCountLabel(getArticlePhotoCount(leadArticle), locale)}</span>
              </div>
              <div className="pt-2">
                <a
                  href={getArticleCanonicalPath(leadArticle, locale)}
                  onClick={(e) => onSelectArticle(leadArticle, e)}
                  className="inline-flex items-center gap-1.5 border border-[var(--accent-blue)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-blue)] hover:bg-[var(--accent-button-bg)] hover:text-white transition-colors"
                >
                  <span>{t.readDispatch}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* Real Gallery Frames Contact Sheet */}
          {leadArticle.galleryFrames && leadArticle.galleryFrames.length > 0 && (
            <div className="border-t border-[var(--border-hairline)] pt-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)] mb-4">
                {isZh
                  ? `图集实景帧（共 ${leadArticle.galleryFrames.length} 帧）`
                  : `Featured Gallery Frames (${leadArticle.galleryFrames.length} frames)`}
              </p>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {leadArticle.galleryFrames.map((frame, index) => {
                  const frameHref = `${getArticleCanonicalPath(leadArticle, locale)}?frame=${index + 1}`;
                  return (
                    <figure key={frame.id} className="space-y-2">
                      <a
                        href={frameHref}
                        onClick={(e) => onNavigate(frameHref, e)}
                        className="group block overflow-hidden bg-[var(--bg-image-placeholder)]"
                      >
                        <EditorialImage
                          src={frame.imageUrl}
                          alt={frame.alt || frame.caption}
                          aspect="16/9"
                          sizes="(max-width: 640px) 100vw, 48vw"
                          className="transition-transform duration-500 group-hover:scale-[1.015]"
                        />
                      </a>
                      <figcaption className="text-[12.5px] leading-[1.55] text-[var(--text-secondary)]">
                        <span className="font-mono text-[10.5px] font-semibold text-[var(--accent-blue)] mr-2">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {frame.caption}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Future-Ready Multi-Article Grid when UBC grows beyond 1 dispatch */}
      {leadArticle && remainingArticles.length > 0 && (
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => {
            const articleHref = getArticleCanonicalPath(article, locale);
            const dateLabel = formatVancouverDate(article.eventDate ?? article.publishedAt, locale);
            return (
              <article
                key={article.id}
                className="flex flex-col border-b border-[var(--border-hairline)] pb-6"
              >
                <a
                  href={articleHref}
                  onClick={(e) => onSelectArticle(article, e)}
                  className="group block overflow-hidden bg-[var(--bg-image-placeholder)] mb-3.5"
                >
                  <EditorialImage
                    src={article.imageUrl}
                    alt={article.imageAlt}
                    aspect="16/9"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </a>
                <h2 className="font-serif text-[20px] font-bold leading-[1.25] text-[var(--text-primary)]">
                  <a
                    href={articleHref}
                    onClick={(e) => onSelectArticle(article, e)}
                    className="hover:text-[var(--accent-blue)] transition-colors"
                  >
                    {article.headline}
                  </a>
                </h2>
                <p className="mt-2 text-[13.5px] leading-[1.58] text-[var(--text-secondary)] line-clamp-3">
                  {article.deck}
                </p>
                <p className="mt-auto pt-3 font-mono text-[11px] text-[var(--text-muted)]">
                  {article.author} · {dateLabel ?? t.archiveDateFallback} ·{' '}
                  {formatPhotoCountLabel(getArticlePhotoCount(article), locale)}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
