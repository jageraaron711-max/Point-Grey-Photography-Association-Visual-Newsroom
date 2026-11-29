import { ArrowLeft } from 'lucide-react';
import type { Article } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import { EditorialImage } from './EditorialImage';
import { CategorySeriesTag } from './ArticleMeta';

interface FilteredFeedViewProps {
  title: string;
  subtitle: string;
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  onClearFilter: () => void;
}

export function FilteredFeedView({
  title,
  subtitle,
  articles,
  onSelectArticle,
  onClearFilter,
}: FilteredFeedViewProps) {
  const { t } = useLocale();

  return (
    <section aria-label={title} className="py-8">
      <div className="mb-6 flex flex-col gap-3 border-t-2 border-[var(--accent-rule)] border-b border-b-[var(--border-hairline)] py-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--accent-blue)]">
            {subtitle}
          </p>
          <h1 className="mt-1 font-serif text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl">
            {title}
          </h1>
        </div>

        <button
          type="button"
          onClick={onClearFilter}
          className="inline-flex items-center gap-1.5 self-start rounded-[2px] border border-[var(--accent-blue)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-blue)] transition-colors hover:bg-[var(--accent-button-bg)] hover:text-[var(--accent-button-text)] whitespace-nowrap shrink-0 cursor-pointer sm:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>{t.returnToFrontPage}</span>
        </button>
      </div>

      {articles.length === 0 ? (
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-6 py-12 text-center">
          <p className="font-serif text-xl font-semibold text-[var(--text-primary)]">
            {t.noStoriesFound}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
            {t.noStoriesFoundHint}
          </p>
          <button
            type="button"
            onClick={onClearFilter}
            className="mt-5 rounded-[2px] bg-[var(--accent-button-bg)] px-4 py-2 text-xs font-semibold text-[var(--accent-button-text)] transition-colors hover:bg-[var(--accent-button-hover)] cursor-pointer"
          >
            {t.clearFilter}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.id}
              className="border-b border-[var(--border-hairline)] pb-6"
            >
              <button
                type="button"
                onClick={() => onSelectArticle(article)}
                className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
              >
                <EditorialImage
                  src={article.imageUrl}
                  alt={article.imageAlt}
                  aspect="4/3"
                  fit={article.preserveAspectRatio ? 'contain' : 'cover'}
                />

                <div className="mt-3.5 space-y-2">
                  <CategorySeriesTag
                    category={article.categoryLabel}
                    series={article.seriesLabel}
                    isBreaking={article.isBreaking}
                  />
                  <h2 className="font-serif text-xl font-bold leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)]">
                    {article.headline}
                  </h2>
                  <p className="text-sm leading-[1.58] text-[var(--text-secondary)] line-clamp-3">
                    {article.deck}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
