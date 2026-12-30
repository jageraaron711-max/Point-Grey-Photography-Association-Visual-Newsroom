import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, Bookmark, Search, X } from 'lucide-react';
import type { Article, PosterEdition, SchoolConfig } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import { formatVancouverDate } from '../utils/editorialLogic';
import { formatEditorialKicker } from '../utils/vssaaLogic';
import {
  buildSearchHref,
  getArticleCanonicalPath,
  getAuthorHref,
  getLocalizedPath,
  getPosterCanonicalPath,
  getSectionHref,
  getVssaaSchoolHref,
} from '../utils/router';
import { EditorialImage } from './EditorialImage';
import { CategorySeriesTag } from './ArticleMeta';

const PAGE_SIZE = 18;
const SEARCH_TABS = ['all', 'articles', 'posters'] as const;

interface FilteredFeedViewProps {
  title: string;
  subtitle: string;
  note?: string;
  articles: Article[];
  posters?: PosterEdition[];
  totalArticlesCount?: number;
  totalPostersCount?: number;
  matchingSchools?: SchoolConfig[];
  isEmbedded?: boolean;
  isSavedView?: boolean;
  enablePagination?: boolean;
  showSearchControls?: boolean;
  searchQuery?: string;
  searchType?: 'all' | 'articles' | 'posters';
  onSearchQueryChange?: (value: string) => void;
  onSearchTypeChange?: (type: 'all' | 'articles' | 'posters') => void;
  onSelectArticle: (article: Article, event?: React.MouseEvent) => void;
  onSelectPoster?: (poster: PosterEdition, event?: React.MouseEvent) => void;
  onNavigate?: (href: string, event?: React.MouseEvent) => void;
  onClearFilter: () => void;
}

const QUICK_SEARCH_TEAMS = [
  { labelEn: 'VSSAA', labelZh: 'VSSAA 中学体育', query: 'VSSAA' },
  { labelEn: 'Point Grey Secondary', labelZh: 'Point Grey 中学', query: 'Point Grey' },
  { labelEn: 'Magee Secondary', labelZh: 'Magee 中学', query: 'Magee' },
  { labelEn: 'School Life', labelZh: '校园生活', query: 'School Life' },
  { labelEn: 'Vancouver Canadians', labelZh: 'Vancouver Canadians', query: 'Canadians' },
  { labelEn: 'Vancouver Rise FC', labelZh: 'Vancouver Rise FC', query: 'Rise' },
  { labelEn: 'Vancouver FC', labelZh: 'Vancouver FC', query: 'Vancouver FC' },
  { labelEn: 'BC Lions', labelZh: 'BC Lions', query: 'BC Lions' },
  { labelEn: 'UBC Thunderbirds', labelZh: 'UBC 雷鸟队', query: 'UBC' },
  { labelEn: 'Vancouver Southsiders', labelZh: 'Vancouver Southsiders', query: 'Southsiders' },
  { labelEn: 'STORMFRAME Posters', labelZh: 'STORMFRAME 海报', query: 'STORMFRAME' },
];

export function FilteredFeedView({
  title,
  subtitle,
  note,
  articles,
  posters = [],
  totalArticlesCount,
  totalPostersCount,
  matchingSchools = [],
  isEmbedded = false,
  isSavedView = false,
  enablePagination = false,
  showSearchControls = false,
  searchQuery = '',
  searchType = 'all',
  onSearchQueryChange,
  onSearchTypeChange,
  onSelectArticle,
  onSelectPoster,
  onNavigate,
  onClearFilter,
}: FilteredFeedViewProps) {
  const { locale, t } = useLocale();
  const isZh = locale === 'zh';
  const totalCount = articles.length + posters.length;
  const fullArticlesCount = totalArticlesCount ?? articles.length;
  const fullPostersCount = totalPostersCount ?? posters.length;
  const fullTotalCount = fullArticlesCount + fullPostersCount;

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [title, articles.length, searchQuery, searchType]);

  const displayedArticles = enablePagination ? articles.slice(0, visibleCount) : articles;
  const hasMoreArticles = enablePagination && visibleCount < articles.length;

  const HeadingTag = isEmbedded ? 'h2' : 'h1';
  const homeHref = getLocalizedPath('/', locale);
  const latestHref = getSectionHref('latest', locale);
  const postersHref = getSectionHref('posters', locale);

  const handleTabKeyDown = (index: number, event: React.KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % SEARCH_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + SEARCH_TABS.length) % SEARCH_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = SEARCH_TABS.length - 1;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = SEARCH_TABS[nextIndex];
      onSearchTypeChange?.(nextTab);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section aria-label={title} className="py-8">
      <div className="mb-6 flex flex-col gap-3 border-t-2 border-[var(--accent-rule)] border-b border-b-[var(--border-hairline)] py-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.1em] uppercase text-[var(--accent-blue)]">
            {subtitle}
          </p>
          <HeadingTag className="mt-1 font-serif text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl">
            {title}
          </HeadingTag>
          {note && (
            <p className="mt-2 text-xs text-[var(--text-muted)] max-w-2xl">
              {note}
            </p>
          )}
        </div>

        <a
          href={homeHref}
          onClick={(e) => {
            e.preventDefault();
            onClearFilter();
          }}
          className="inline-flex items-center gap-1.5 self-start rounded-[2px] border border-[var(--accent-blue)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-blue)] transition-colors hover:bg-[var(--accent-button-bg)] hover:text-[var(--accent-button-text)] whitespace-nowrap shrink-0 sm:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>{t.returnToFrontPage}</span>
        </a>
      </div>

      {showSearchControls && (
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange?.(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchDispatchesAria}
              className="w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] py-2.5 pl-9 pr-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchQueryChange?.('')}
                aria-label={t.clearSearchAria}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label={t.searchResultsSubtitle}
            className="flex items-center gap-4 border-b border-[var(--border-hairline)] sm:border-b-0"
          >
            {SEARCH_TABS.map((tab, idx) => {
              const label =
                tab === 'all'
                  ? `${t.allTypesLabel} (${fullTotalCount})`
                  : tab === 'articles'
                    ? `${t.articlesOnlyLabel} (${fullArticlesCount})`
                    : `${t.postersOnlyLabel} (${fullPostersCount})`;
              const active = searchType === tab;
              return (
                <button
                  key={tab}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  data-testid={`search-tab-${tab}`}
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => onSearchTypeChange?.(tab)}
                  onKeyDown={(e) => handleTabKeyDown(idx, e)}
                  className={`pb-2 sm:pb-1 text-xs font-mono uppercase tracking-[0.08em] border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] ${
                    active
                      ? 'border-[var(--accent-blue)] text-[var(--accent-blue)] font-semibold'
                      : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {matchingSchools.length > 0 && (
        <div
          data-testid="search-school-shortcuts"
          className="mb-7 border border-[var(--border-hairline)] border-t-2 border-t-[var(--accent-rule)] bg-[var(--bg-subtle)] px-5 py-4"
        >
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--accent-blue)]">
            {isZh ? 'VSSAA 学校专题页' : 'VSSAA School Coverage'}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2">
            {matchingSchools.map((school) => {
              const schoolHref = getVssaaSchoolHref(school.slug, locale);
              return (
                <a
                  key={school.slug}
                  href={schoolHref}
                  onClick={(e) => onNavigate?.(schoolHref, e)}
                  data-testid={`search-school-link-${school.slug}`}
                  className="inline-flex items-center gap-1.5 font-serif text-[17px] font-bold text-[var(--text-primary)] hover:text-[var(--accent-blue)] transition-colors"
                >
                  <span>{isZh ? school.nameZh : school.nameEn}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-blue)]" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      )}

      {totalCount === 0 ? (
        isSavedView ? (
          <div
            data-testid="saved-empty-state"
            className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-6 py-12 text-center"
          >
            <div className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--accent-blue)]">
              <Bookmark className="h-4 w-4" aria-hidden="true" />
            </div>
            <p className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              {isZh ? '您还没有保存任何报道' : 'No saved dispatches yet'}
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">
              {isZh
                ? '阅读任意报道时点击“保存”即可加入此列表。收藏记录仅保存在当前浏览器的本地存储中（不跨设备同步，目前仅支持报道收藏；海报可直接前往海报展浏览）。'
                : 'Tap Save inside any dispatch to bookmark it here. Saved items are stored locally in this browser only (no account or cross-device sync; applies to dispatches, while posters are browsed in the Posters section).'}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={homeHref}
                onClick={(e) => {
                  e.preventDefault();
                  onClearFilter();
                }}
                className="inline-flex h-10 items-center justify-center rounded-[2px] bg-[var(--accent-button-bg)] px-5 text-xs font-semibold text-[var(--accent-button-text)] transition-colors hover:bg-[var(--accent-button-hover)]"
              >
                {t.returnToFrontPage}
              </a>
              <a
                href={latestHref}
                onClick={(e) => onNavigate?.(latestHref, e)}
                className="inline-flex h-10 items-center justify-center rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]"
              >
                {isZh ? '浏览最新报道' : 'Browse Latest Dispatches'}
              </a>
              <a
                href={postersHref}
                onClick={(e) => onNavigate?.(postersHref, e)}
                className="inline-flex h-10 items-center justify-center rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]"
              >
                {isZh ? '浏览 STORMFRAME 海报' : 'Browse STORMFRAME Posters'}
              </a>
            </div>
          </div>
        ) : (
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-6 py-12 text-center">
            <p className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              {t.noStoriesFound}
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[var(--text-secondary)]">
              {t.noStoriesFoundHint}
            </p>

            <div className="mt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-3">
                {t.browseTeamsPrompt}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                {QUICK_SEARCH_TEAMS.map((item) => {
                  const href = buildSearchHref({ q: item.query }, locale);
                  return (
                    <a
                      key={item.query}
                      href={href}
                      onClick={(e) => {
                        if (onNavigate) {
                          onNavigate(href, e);
                        } else if (onSearchQueryChange) {
                          e.preventDefault();
                          onSearchQueryChange(item.query);
                        }
                      }}
                      className="font-mono text-xs text-[var(--accent-blue)] hover:underline underline-offset-4"
                    >
                      {isZh ? item.labelZh : item.labelEn}
                    </a>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={onClearFilter}
              className="mt-7 rounded-[2px] bg-[var(--accent-button-bg)] px-4 py-2 text-xs font-semibold text-[var(--accent-button-text)] transition-colors hover:bg-[var(--accent-button-hover)] cursor-pointer"
            >
              {t.clearFilter}
            </button>
          </div>
        )
      ) : (
        <div className="space-y-12">
          {articles.length > 0 && (
            <div>
              {posters.length > 0 && (
                <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)] border-b border-[var(--border-hairline)] pb-2 mb-6">
                  {t.matchingArticlesHeading} ({articles.length})
                </h2>
              )}
              <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
                {displayedArticles.map((article) => {
                  const href = getArticleCanonicalPath(article, locale);
                  const authorHref = getAuthorHref(article.author, locale);
                  const kicker = formatEditorialKicker(article, locale);
                  const dateLabel = formatVancouverDate(
                    article.eventDate ?? article.publishedAt,
                    locale,
                  );

                  return (
                    <article
                      key={article.id}
                      className="flex flex-col border-b border-[var(--border-hairline)] pb-6"
                    >
                      <a
                        href={href}
                        onClick={(e) => onSelectArticle(article, e)}
                        className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                      >
                        <EditorialImage
                          src={article.imageUrl}
                          alt={article.imageAlt}
                          aspect="4/3"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          fit={article.preserveAspectRatio ? 'contain' : 'cover'}
                        />

                        <div className="mt-3.5 space-y-2">
                          <CategorySeriesTag
                            category={kicker.primary}
                            series={kicker.secondary}
                            isBreaking={article.isBreaking}
                          />
                          <h3 className="font-serif text-xl font-bold leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                            {article.headline}
                          </h3>
                          <p className="text-sm leading-[1.58] text-[var(--text-secondary)] line-clamp-3">
                            {article.deck}
                          </p>
                        </div>
                      </a>

                      <div className="mt-auto pt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[var(--text-muted)]">
                        <a
                          href={authorHref}
                          onClick={(e) => onNavigate?.(authorHref, e)}
                          className="text-[var(--text-primary)] hover:text-[var(--accent-blue)] hover:underline underline-offset-2"
                        >
                          {article.author}
                        </a>
                        <span>·</span>
                        <span>
                          {dateLabel ? (
                            <time dateTime={article.eventDate ?? article.publishedAt}>
                              {dateLabel}
                            </time>
                          ) : (
                            t.archiveDateFallback
                          )}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>

              {enablePagination && (hasMoreArticles || articles.length > PAGE_SIZE) && (
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {isZh
                      ? `已显示 ${displayedArticles.length} / ${articles.length} 篇报道`
                      : `Showing ${displayedArticles.length} of ${articles.length} dispatches`}
                  </span>
                  <div className="flex items-center gap-3">
                    {hasMoreArticles && (
                      <button
                        type="button"
                        data-testid="feed-show-more"
                        onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                        className="inline-flex h-9 items-center justify-center rounded-[2px] border border-[var(--accent-blue)] px-4 text-xs font-semibold text-[var(--accent-blue)] transition-colors hover:bg-[var(--accent-button-bg)] hover:text-[var(--accent-button-text)] cursor-pointer"
                      >
                        {isZh ? '加载更多报道' : 'Show more'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className="inline-flex h-9 items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-blue)] cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isZh ? '回到顶部' : 'Back to top'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {posters.length > 0 && (
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)] border-b border-[var(--border-hairline)] pb-2 mb-6">
                {t.matchingPostersHeading} ({posters.length})
              </h2>
              <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {posters.map((poster) => {
                  const href = getPosterCanonicalPath(poster, locale);
                  return (
                    <article
                      key={poster.id}
                      className="flex flex-col border-b border-[var(--border-hairline)] pb-6"
                    >
                      <a
                        href={href}
                        onClick={(e) => onSelectPoster?.(poster, e)}
                        className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                      >
                        <div className="overflow-hidden bg-[var(--bg-subtle)] aspect-[4/5]">
                          <EditorialImage
                            src={poster.imageUrl}
                            alt={poster.imageAlt}
                            fit="contain"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="w-full h-full object-contain group-hover:scale-[1.015] transition-transform duration-500"
                          />
                        </div>
                        <div className="mt-3.5 space-y-1.5">
                          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent-blue)]">
                            STORMFRAME · {poster.editionCode}
                          </p>
                          <h3 className="font-serif text-lg font-bold leading-[1.25] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                            {poster.title}
                          </h3>
                          <p className="text-sm text-[var(--text-secondary)] line-clamp-2">
                            {poster.subtitle}
                          </p>
                          <p className="font-mono text-[11px] text-[var(--text-muted)] pt-1">
                            {poster.photographer}
                            {poster.designer ? ` · ${poster.designer}` : ''}
                          </p>
                        </div>
                      </a>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
