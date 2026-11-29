import { ArrowRight } from 'lucide-react';
import type { Article } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import { CategorySeriesTag } from './ArticleMeta';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  breakingStory?: Article | null;
  leadStory: Article;
  latestStories: Article[];
  onSelectArticle: (article: Article) => void;
}

export function HeroSection({
  breakingStory = null,
  leadStory,
  latestStories,
  onSelectArticle,
}: HeroSectionProps) {
  const { t } = useLocale();

  return (
    <section
      aria-label={t.heroSectionAria}
      className="py-6 sm:py-8"
    >
      {/* Authoritative Broadsheet Breaking News Dispatch Bar */}
      {breakingStory && (
        <div
          role="region"
          aria-label={t.breakingDispatchAria}
          data-testid="breaking-news-bar"
          className="mb-6 border-t-2 border-t-[#B91C1C] border-b border-b-[var(--border-hairline)] bg-[var(--bg-subtle)] dark:border-t-[#DC2626]"
        >
          <button
            type="button"
            onClick={() => onSelectArticle(breakingStory)}
            className="group flex w-full flex-col gap-2 px-3.5 py-3 text-left transition-colors hover:bg-[var(--bg-hover)] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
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
          </button>
        </div>
      )}

      {/* Root-Level Hero Container enforcing 65/35 split with explicit 16:9 hero media area */}
      <div className="w-full">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)] lg:gap-0">
          {/* Left 65%: Explicit 16:9 Lead Visual Story */}
          <article className="flex flex-col lg:pr-8 lg:border-r lg:border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => onSelectArticle(leadStory)}
              className="group flex h-full w-full flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
            >
              {/* Explicit 16:9 Aspect-Ratio Hero Image Container */}
              <div className="relative aspect-video w-full overflow-hidden bg-[var(--bg-subtle)]">
                <img
                  src={leadStory.imageUrl}
                  alt={leadStory.imageAlt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                />
              </div>

              <div className="mt-5 space-y-3">
                <CategorySeriesTag
                  category={leadStory.categoryLabel}
                  series={leadStory.seriesLabel}
                  isBreaking={leadStory.isBreaking}
                  prominent
                />

                <h1 className="font-serif text-[28px] font-bold leading-[1.13] tracking-[-0.02em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-blue)] sm:text-[36px] lg:text-[40px]">
                  {leadStory.headline}
                </h1>

                <p className="max-w-[66ch] text-[15px] leading-[1.62] text-[var(--text-secondary)] sm:text-base">
                  {leadStory.deck}
                </p>
              </div>
            </button>
          </article>

          {/* Right 35%: Clean Minimalist Latest News Feed */}
          <aside
            aria-label={t.latestNews}
            className="flex flex-col lg:pl-8"
          >
            <div className="border-t-2 border-[var(--accent-rule)] border-b border-b-[var(--border-hairline)] py-2.5">
              <h2 className="font-sans text-xs font-bold tracking-[0.1em] uppercase text-[var(--accent-blue)]">
                {t.latestNews}
              </h2>
            </div>

            <ol
              data-testid="latest-news-list"
              className="flex flex-1 flex-col divide-y divide-[var(--border-hairline)]"
            >
              {latestStories.map((story) => (
                <li key={story.id} className="py-4 first:pt-4 last:pb-0">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(story)}
                    className="group flex w-full items-start justify-between gap-3.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
                  >
                    <div className="min-w-0 flex-1">
                      <CategorySeriesTag
                        category={story.categoryLabel}
                        series={story.seriesLabel}
                        isBreaking={story.isBreaking}
                      />

                      <h3 className="mt-1.5 font-serif text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)]">
                        {story.headline}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-[13px] leading-[1.5] text-[var(--text-secondary)]">
                        {story.deck}
                      </p>
                    </div>

                    <div className="w-20 shrink-0 sm:w-24">
                      <EditorialImage
                        src={story.imageUrl}
                        alt={story.imageAlt}
                        aspect={story.preserveAspectRatio ? 'natural' : '4/3'}
                        className="border border-[var(--border-hairline)]"
                      />
                    </div>
                  </button>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
