import { ArrowRight } from 'lucide-react';
import type { Article, NavSectionId } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import { EditorialImage } from './EditorialImage';
import { CategorySeriesTag } from './ArticleMeta';

export interface SectionPartitionOption<T extends string = string> {
  id: T;
  label: string;
  deskNote: string;
}

interface ChannelSectionBlockProps<T extends string = string> {
  sectionId: NavSectionId;
  title: string;
  deskNote: string;
  leadStory: Article;
  secondaryLeadStory?: Article | null;
  compactStories: Article[];
  onSelectArticle: (article: Article) => void;
  onViewSection?: (sectionId: NavSectionId) => void;
  isStandaloneView?: boolean;
  partitions?: SectionPartitionOption<T>[];
  activePartition?: T;
  onSelectPartition?: (sub: T) => void;
  partitionsAriaLabel?: string;
}

export function ChannelSectionBlock<T extends string = string>({
  sectionId,
  title,
  deskNote,
  leadStory,
  secondaryLeadStory = null,
  compactStories,
  onSelectArticle,
  onViewSection,
  isStandaloneView = false,
  partitions,
  activePartition,
  onSelectPartition,
  partitionsAriaLabel,
}: ChannelSectionBlockProps<T>) {
  const { locale, t } = useLocale();

  return (
    <section
      aria-labelledby={`section-heading-${sectionId}`}
      data-testid={`channel-section-${sectionId}`}
      className="py-8 sm:py-10"
    >
      {/* Crisp PG Blue Top Rule + Optional 2-Partition Selector */}
      <div className="mb-6 flex flex-col gap-3 border-t-2 border-[var(--accent-rule)] border-b border-b-[var(--border-hairline)] py-3.5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
          <h2
            id={`section-heading-${sectionId}`}
            className="font-serif text-[23px] font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl"
          >
            {title}
          </h2>
          <p className="text-xs text-[var(--text-muted)]">{deskNote}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {partitions && onSelectPartition && activePartition && (
            <div
              role="tablist"
              aria-label={partitionsAriaLabel ?? t.sportsDivisionsAria}
              className="inline-flex items-center border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-0.5"
            >
              {partitions.map((partition) => {
                const selected = activePartition === partition.id;
                return (
                  <button
                    key={partition.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onSelectPartition(partition.id)}
                    className={`px-3.5 py-1.5 text-xs font-semibold tracking-[0.02em] transition-colors whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-[var(--accent-button-bg)] text-[var(--accent-button-text)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--accent-blue)]'
                    }`}
                  >
                    {partition.label}
                  </button>
                );
              })}
            </div>
          )}

          {!isStandaloneView && onViewSection && (
            <button
              type="button"
              onClick={() => onViewSection(sectionId)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-blue)] transition-colors hover:text-[var(--accent-blue-hover)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            >
              <span>{locale === 'zh' ? `${t.allSectionPrefix}${title}` : `${t.allSectionPrefix} ${title}`}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {compactStories.length === 0 ? (
        /* Single Featured Dispatch Layout (used for focused 1-story channels such as School Sports & Cityscapes) */
        <article data-testid={`channel-lead-${sectionId}`}>
          <button
            type="button"
            onClick={() => onSelectArticle(leadStory)}
            className="group grid w-full grid-cols-1 items-center gap-6 text-left lg:grid-cols-12 lg:gap-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
          >
            <div className="lg:col-span-7">
              <EditorialImage
                src={leadStory.imageUrl}
                alt={leadStory.imageAlt}
                aspect="16/9"
              />
            </div>

            <div className="space-y-3 lg:col-span-5">
              <CategorySeriesTag
                category={leadStory.categoryLabel}
                series={leadStory.seriesLabel}
                isBreaking={leadStory.isBreaking}
                prominent
              />

              <h3 className="font-serif text-[25px] font-bold leading-[1.18] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] sm:text-[30px]">
                {leadStory.headline}
              </h3>

              <p className="text-sm leading-[1.68] text-[var(--text-secondary)] sm:text-[15.5px]">
                {leadStory.deck}
              </p>

              <span className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent-blue)] group-hover:text-[var(--accent-blue-hover)]">
                <span>{t.readDispatch}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </span>
            </div>
          </button>
        </article>
      ) : (
        /* Clean 1 Lead Story + 4 Compact Stories Grid */
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0">
          {/* Lead Story Column (1 Primary Lead + Optional Stacked Secondary Lead) */}
          <div className="lg:col-span-6 lg:pr-8 lg:border-r lg:border-[var(--border-hairline)]">
            <article data-testid={`channel-lead-${sectionId}`}>
              <button
                type="button"
                onClick={() => onSelectArticle(leadStory)}
                className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
              >
                <EditorialImage
                  src={leadStory.imageUrl}
                  alt={leadStory.imageAlt}
                  aspect={leadStory.preserveAspectRatio ? 'natural' : '16/9'}
                />

                <div className="mt-4 space-y-2.5">
                  <CategorySeriesTag
                    category={leadStory.categoryLabel}
                    series={leadStory.seriesLabel}
                    isBreaking={leadStory.isBreaking}
                    prominent
                  />

                  <h3 className="font-serif text-[23px] font-bold leading-[1.2] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] sm:text-[26px]">
                    {leadStory.headline}
                  </h3>

                  <p className="text-sm leading-[1.62] text-[var(--text-secondary)] sm:text-[15px]">
                    {leadStory.deck}
                  </p>
                </div>
              </button>
            </article>

            {secondaryLeadStory && (
              <article
                data-testid={`channel-secondary-lead-${sectionId}`}
                className="mt-8 border-t border-[var(--border-hairline)] pt-8"
              >
                <button
                  type="button"
                  onClick={() => onSelectArticle(secondaryLeadStory)}
                  className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                >
                  <EditorialImage
                    src={secondaryLeadStory.imageUrl}
                    alt={secondaryLeadStory.imageAlt}
                    aspect={secondaryLeadStory.preserveAspectRatio ? 'natural' : '16/9'}
                  />

                  <div className="mt-4 space-y-2.5">
                    <CategorySeriesTag
                      category={secondaryLeadStory.categoryLabel}
                      series={secondaryLeadStory.seriesLabel}
                      isBreaking={secondaryLeadStory.isBreaking}
                      prominent
                    />

                    <h3 className="font-serif text-[23px] font-bold leading-[1.2] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] sm:text-[26px]">
                      {secondaryLeadStory.headline}
                    </h3>

                    <p className="text-sm leading-[1.62] text-[var(--text-secondary)] sm:text-[15px]">
                      {secondaryLeadStory.deck}
                    </p>
                  </div>
                </button>
              </article>
            )}
          </div>

          {/* 4 Compact Secondary Stories with 4:3 Thumbnails */}
          <div
            data-testid={`channel-compact-list-${sectionId}`}
            className="flex flex-col divide-y divide-[var(--border-hairline)] lg:col-span-6 lg:pl-8"
          >
            {compactStories.map((story) => (
              <article key={story.id} className="py-4 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => onSelectArticle(story)}
                  className="group flex w-full items-start justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <CategorySeriesTag
                      category={story.categoryLabel}
                      series={story.seriesLabel}
                      isBreaking={story.isBreaking}
                    />

                    <h3 className="font-serif text-[16px] font-semibold leading-[1.32] tracking-[-0.01em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] sm:text-[17px]">
                      {story.headline}
                    </h3>
                  </div>

                  <div className="w-24 shrink-0 sm:w-32">
                    <EditorialImage
                      src={story.imageUrl}
                      alt={story.imageAlt}
                      aspect={story.preserveAspectRatio ? 'natural' : '4/3'}
                    />
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
