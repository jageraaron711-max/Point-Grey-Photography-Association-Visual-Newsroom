import React from 'react';
import type { PosterEdition } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import { localizePosterMeta } from '../i18n/translations';
import { getPosterCanonicalPath } from '../utils/router';
import { EditorialImage } from './EditorialImage';

interface PosterGallerySectionProps {
  posters: PosterEdition[];
  isStandaloneView?: boolean;
  onSelectPoster: (poster: PosterEdition, event?: React.MouseEvent) => void;
}

export function PosterGallerySection({
  posters,
  isStandaloneView = false,
  onSelectPoster,
}: PosterGallerySectionProps) {
  const { locale, t } = useLocale();
  const archiveMeta = localizePosterMeta(locale);
  const HeadingTag = isStandaloneView ? 'h1' : 'h2';

  return (
    <section
      id="stormframe-folio"
      aria-labelledby="stormframe-heading"
      className="py-8 sm:py-10"
    >
      {/* Clean Exhibition Header */}
      <div className="mb-8 flex flex-col gap-3 border-t-2 border-[var(--accent-rule)] border-b border-b-[var(--border-hairline)] py-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[680px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-blue)]">
            {archiveMeta.kicker}
          </p>
          <HeadingTag
            id="stormframe-heading"
            className="mt-1.5 font-masthead text-[2rem] font-extrabold leading-[1.06] tracking-[0.02em] text-[var(--text-primary)] sm:text-[2.4rem]"
          >
            {archiveMeta.codeName}
          </HeadingTag>
          <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
            {archiveMeta.description}
          </p>
        </div>
      </div>

      {/* 4-Column Poster Grid with Real Links */}
      <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {posters.map((poster) => {
          const href = getPosterCanonicalPath(poster, locale);
          return (
            <article key={poster.id} className="group flex flex-col">
              <a
                href={href}
                onClick={(e) => onSelectPoster(poster, e)}
                className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                aria-label={t.inspectPosterAria(poster.editionCode, poster.title)}
              >
                {/* Clean Cool-Tinted Archival Mat */}
                <div className="flex aspect-[3/4] w-full items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 sm:p-3.5 transition-colors group-hover:border-[var(--accent-blue)]">
                  <div
                    className={`relative w-full overflow-hidden border border-[var(--border-hairline)] bg-white ${
                      poster.preserveFullPlate ? 'aspect-[4/5]' : 'h-full'
                    }`}
                  >
                    <EditorialImage
                      src={poster.imageUrl}
                      alt={poster.imageAlt}
                      fit={poster.preserveFullPlate ? 'contain' : 'cover'}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="h-full w-full"
                    />
                  </div>
                </div>

                {/* Minimalist Gallery Label */}
                <div className="mt-3 flex flex-1 flex-col pt-0.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em]">
                    <span className="font-mono text-[var(--accent-blue)]">{poster.editionCode}</span>
                    <span className="text-[var(--border-strong)]" aria-hidden="true">
                      /
                    </span>
                    <span className="truncate text-[var(--text-muted)]">{poster.category}</span>
                  </div>

                  <h3 className="mt-1 font-serif text-[1.06rem] font-bold leading-[1.24] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                    {poster.title}
                  </h3>

                  <p className="mt-1 text-[12.5px] leading-[1.5] text-[var(--text-secondary)] line-clamp-2">
                    {poster.subtitle}
                  </p>

                  {(poster.designer || poster.photographer) && (
                    <p className="mt-1.5 font-mono text-[10px] leading-[1.45] tracking-[0.02em] text-[var(--text-muted)]">
                      {poster.designer ? `${t.posterDesignLabel}: ${poster.designer}` : ''}
                      {poster.designer && poster.photographer ? ' · ' : ''}
                      {poster.photographer ? `${t.photographyByLabel}: ${poster.photographer}` : ''}
                    </p>
                  )}
                </div>
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
