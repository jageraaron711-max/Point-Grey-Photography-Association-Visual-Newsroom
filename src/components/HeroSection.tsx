import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Article } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import { formatVancouverDate } from '../utils/editorialLogic';
import { getArticleCanonicalPath, getAuthorHref, getLocalizedPath } from '../utils/router';
import { CategorySeriesTag } from './ArticleMeta';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  breakingStory?: Article | null;
  leadStory: Article;
  latestStories: Article[];
  onSelectArticle: (article: Article, event?: React.MouseEvent) => void;
  onNavigate?: (href: string, event?: React.MouseEvent) => void;
}

export function HeroSection({
  breakingStory = null,
  leadStory,
  latestStories,
  onSelectArticle,
  onNavigate,
}: HeroSectionProps) {
  const { locale, t } = useLocale();
  const leadHref = getArticleCanonicalPath(leadStory, locale);
  const leadAuthorHref = getAuthorHref(leadStory.author, locale);
  const latestHref = getLocalizedPath('/latest', locale);
  const leadDate = formatVancouverDate(leadStory.eventDate ?? leadStory.publishedAt, locale);

  return (
    <section
      aria-label={t.heroSectionAria}
      className="py-5 sm:py-8"
    >
      {/* Active Breaking News Dispatch Bar (Only renders when unexpired breakingUntil is set) */}
      {breakingStory && (
        <div
          role="region"
          aria-label={t.breakingDispatchAria}
          data-testid="breaking-news-bar"
          className="mb-6 border-t-2 border-t-[#B91C1C] border-b border-b-[var(--border-hairline)] bg-[var(--bg-subtle)] dark:border-t-[#DC2626]"
        >
          <a
            href={getArticleCanonicalPath(breakingStory, locale)}
            onClick={(e) => onSelectArticle(breakingStory, e)}
            className="group flex w-full flex-col gap-2 px-3.5 py-3 text-left transition-colors hover:bg-[var(--bg-hover)] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
          >
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1.5 sm:flex-nowrap">
              <span className="inline-block shrink-0 rounded-[1px] bg-[#B91C1C] px-2 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-white dark:bg-[#DC2626]">
                {t.breakingLabel}
              </span>
              <span className="font-serif text-[15px] font-bold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] sm:truncate sm:text-[16px]">
                {breakingStory.headline}
              </span>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent-blue)] group-hover:text-[var(--accent-blue-hover)]">
              <span>{breakingStory.tribute ? t.readTributeLabel : t.readDispatch}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </a>
        </div>
      )}

      {/* 65/35 Broadsheet Split: One Dominant Editor's Pick Lead Story + Event-Date Recent Dispatches */}
      <div className="w-full">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)] lg:gap-0">
          {/* Left 65%: Dominant Editor's Pick Lead Story */}
          <article className="flex flex-col lg:pr-8 lg:border-r lg:border-[var(--border-hairline)]">
            <a
              href={leadHref}
              onClick={(e) => onSelectArticle(leadStory, e)}
              className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
            >
              <EditorialImage
                src={leadStory.imageUrl}
                alt={leadStory.imageAlt}
                aspect="16/9"
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
              />

              <div className="mt-4 sm:mt-5 space-y-2.5 sm:space-y-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    {t.editorsPickLabel}
                  </span>
                  <span className="text-[var(--border-strong)]" aria-hidden="true">
                    ·
                  </span>
                  <CategorySeriesTag
                    category={leadStory.categoryLabel}
                    series={leadStory.seriesLabel}
                    isBreaking={false}
                    prominent
                  />
                </div>

                <h1 className="font-serif text-[26px] font-bold leading-[1.13] tracking-[-0.02em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-blue)] sm:text-[35px] lg:text-[40px]">
                  {leadStory.headline}
                </h1>

                <p className="max-w-[66ch] text-[15px] leading-[1.62] text-[var(--text-secondary)] sm:text-base">
                  {leadStory.deck}
                </p>
              </div>
            </a>

            <div className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11.5px] text-[var(--text-muted)]">
              <a
                href={leadAuthorHref}
                onClick={(e) => onNavigate?.(leadAuthorHref, e)}
                className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-blue)] hover:underline underline-offset-2"
              >
                {leadStory.author}
              </a>
              {leadDate && (
                <>
                  <span aria-hidden="true">·</span>
                  <time dateTime={leadStory.eventDate ?? leadStory.publishedAt}>
                    {leadDate}
                  </time>
                </>
              )}
              {leadStory.venue && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{leadStory.venue}</span>
                </>
              )}
            </div>
          </article>

          {/* Right 35%: Deduplicated Recent Events Rail */}
          <aside
            aria-label={t.latestNews}
            className="flex flex-col lg:pl-8"
          >
            <div className="flex items-center justify-between border-t-2 border-[var(--accent-rule)] border-b border-b-[var(--border-hairline)] py-2.5">
              <h2 className="font-sans text-xs font-bold tracking-[0.1em] uppercase text-[var(--accent-blue)]">
                {t.latestNews}
              </h2>
              <a
                href={latestHref}
                onClick={(e) => onNavigate?.(latestHref, e)}
                className="font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-blue)] hover:underline underline-offset-2"
              >
                {t.allSectionPrefix}
              </a>
            </div>

            <ol
              data-testid="latest-news-list"
              className="flex flex-1 flex-col divide-y divide-[var(--border-hairline)]"
            >
              {latestStories.map((story) => {
                const storyHref = getArticleCanonicalPath(story, locale);
                const storyDate = formatVancouverDate(story.eventDate ?? story.publishedAt, locale);
                return (
                  <li key={story.id} className="py-4 first:pt-4 last:pb-0">
                    <a
                      href={storyHref}
                      onClick={(e) => onSelectArticle(story, e)}
                      className="group flex w-full items-start justify-between gap-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
                    >
                      <div className="min-w-0 flex-1">
                        <CategorySeriesTag
                          category={story.categoryLabel}
                          series={story.seriesLabel}
                          isBreaking={false}
                        />

                        <h3 className="mt-1.5 font-serif text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                          {story.headline}
                        </h3>

                        <p className="mt-1 line-clamp-2 text-[13px] leading-[1.48] text-[var(--text-secondary)]">
                          {story.deck}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-x-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                          <span>{story.author}</span>
                          {storyDate && (
                            <>
                              <span aria-hidden="true">·</span>
                              <time dateTime={story.eventDate ?? story.publishedAt}>
                                {storyDate}
                              </time>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="w-20 shrink-0 sm:w-24">
                        <EditorialImage
                          src={story.imageUrl}
                          alt={story.imageAlt}
                          aspect={story.preserveAspectRatio ? 'natural' : '4/3'}
                          sizes="96px"
                          className="border border-[var(--border-hairline)]"
                        />
                      </div>
                    </a>
                  </li>
                );
              })}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
