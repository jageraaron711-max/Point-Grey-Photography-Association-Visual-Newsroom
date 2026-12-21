import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { Article, PosterEdition } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import {
  formatPhotoCountLabel,
  formatViewPhotosCta,
  VANCOUVER_SOUTHSIDERS_WEBSITE,
} from '../config/sections';
import {
  buildFrontPageModel,
  getArticlePhotoCount,
} from '../utils/frontPageLayout';
import { formatVancouverDate } from '../utils/editorialLogic';
import {
  getArticleCanonicalPath,
  getPosterCanonicalPath,
  getProTeamHref,
  getSectionHref,
  getSupporterFeatureHref,
} from '../utils/router';
import { EditorialImage } from './EditorialImage';

interface FrontPageViewProps {
  articles: Article[];
  posters: PosterEdition[];
  onSelectArticle: (article: Article, event?: React.MouseEvent) => void;
  onSelectPoster: (poster: PosterEdition, event?: React.MouseEvent) => void;
  onNavigate: (href: string, event?: React.MouseEvent) => void;
}

export function FrontPageView({
  articles,
  posters,
  onSelectArticle,
  onSelectPoster,
  onNavigate,
}: FrontPageViewProps) {
  const { locale, t } = useLocale();
  const isZh = locale === 'zh';

  const model = buildFrontPageModel(articles, posters);

  const proAllHref = getSectionHref('pro-sports', locale);
  const campusHref = getSectionHref('campus', locale);
  const ubcHref = getSectionHref('ubc', locale);
  const supportersHref = getSectionHref('supporter-culture', locale);
  const southsidersHref = getSupporterFeatureHref('vancouver-southsiders', locale);
  const essaysHref = getSectionHref('cityscapes', locale);
  const postersHref = getSectionHref('posters', locale);

  const heroSlot = model.heroSlot;
  const heroDate = heroSlot
    ? formatVancouverDate(heroSlot.article.eventDate ?? heroSlot.article.publishedAt, locale)
    : null;
  const heroPhotoCount = heroSlot ? getArticlePhotoCount(heroSlot.article) : 0;

  return (
    <div data-testid="front-page-view" className="py-5 sm:py-7 lg:py-8 space-y-8 lg:space-y-10">
      <h1 className="sr-only">
        {isZh ? 'PGPA 视觉新闻社首页' : 'PGPA Visual Newsroom Front Page'}
      </h1>

      {/* ROW 1: PRO SPORTS HERO (~60/40 Desktop Split; Compact Stack + Horizontal Cards on Mobile) */}
      {heroSlot && (
        <section
          aria-label={t.proSports}
          data-testid="front-pro-hero"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-0 border-b border-[var(--border-hairline)] pb-7 lg:pb-9"
        >
          {/* Left Dominant Lead (~67%: 8 of 12 columns so height aligns cleanly with right 2-story rail) */}
          <article className="lg:col-span-8 lg:pr-8 xl:pr-10 lg:border-r lg:border-[var(--border-hairline)]">
            <a
              href={getArticleCanonicalPath(heroSlot.article, locale)}
              onClick={(e) => onSelectArticle(heroSlot.article, e)}
              data-testid="front-hero-lead-link"
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
            >
              <div className="relative overflow-hidden bg-[var(--bg-image-placeholder)]">
                <EditorialImage
                  src={heroSlot.article.imageUrl}
                  alt={heroSlot.article.imageAlt}
                  aspect="16/9"
                  sizes="(max-width: 1024px) 100vw, 62vw"
                  priority
                  className="transition-transform duration-500 group-hover:scale-[1.015]"
                />
                {/* Sharp Rectangular Photo Count Label on Bottom-Left */}
                <span className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 bg-[#0B2341]/92 px-3 py-1.5 font-mono text-[11.5px] font-medium tracking-[0.02em] text-white">
                  <span>{formatViewPhotosCta(heroPhotoCount, locale)}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-4 xl:mt-5 space-y-2.5 xl:space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] xl:text-[11.5px] tracking-[0.06em]">
                  <span className="font-semibold uppercase text-[var(--accent-blue)]">
                    {isZh ? '职业体育' : 'PRO SPORTS'} ·{' '}
                    {isZh ? heroSlot.team.nameZh : heroSlot.team.nameEn}
                  </span>
                  <span className="text-[var(--text-muted)]">
                    {heroDate ?? t.archiveDateFallback}
                    {heroSlot.article.venue ? ` · ${heroSlot.article.venue}` : ''}
                  </span>
                </div>

                <h2 className="font-serif text-[25px] sm:text-[31px] lg:text-[34px] xl:text-[38px] 2xl:text-[42px] font-bold leading-[1.14] tracking-[-0.02em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                  {heroSlot.article.headline}
                </h2>

                <p className="text-[14.5px] sm:text-[15px] xl:text-[16px] 2xl:text-[17px] leading-[1.62] text-[var(--text-secondary)] max-w-[74ch] line-clamp-2 sm:line-clamp-3">
                  {heroSlot.article.deck}
                </p>

                <p className="pt-0.5 font-mono text-[11.5px] xl:text-[12px] text-[var(--text-muted)]">
                  {isZh
                    ? `摄影：${heroSlot.article.author}`
                    : `Photography by ${heroSlot.article.author}`}
                </p>
              </div>
            </a>
          </article>

          {/* Right Column: Remaining Featured Pro Teams (1 each, never duplicated) */}
          {model.secondaryProSlots.length > 0 && (
            <div className="lg:col-span-4 lg:pl-8 xl:pl-10 flex flex-col justify-between">
              {/* Mobile Compact Sub-Heading */}
              <div className="mb-3 flex items-baseline justify-between border-t-2 border-[var(--accent-rule)] pt-2.5 lg:hidden">
                <span className="font-serif text-[17px] font-bold text-[var(--text-primary)]">
                  {t.proSports}
                </span>
                <a
                  href={proAllHref}
                  onClick={(e) => onNavigate(proAllHref, e)}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
                >
                  <span>{t.allTeams}</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-col divide-y divide-[var(--border-hairline)]">
                {model.secondaryProSlots.map((slot) => {
                  const articleHref = getArticleCanonicalPath(slot.article, locale);
                  const teamHref = getProTeamHref(slot.team.id, locale);
                  const photoCount = getArticlePhotoCount(slot.article);
                  const dateLabel = formatVancouverDate(
                    slot.article.eventDate ?? slot.article.publishedAt,
                    locale,
                  );

                  return (
                    <article
                      key={slot.article.id}
                      data-testid={`front-pro-slot-${slot.team.id}`}
                      className="py-4 first:pt-0 last:pb-0 lg:py-5 lg:first:pt-0 lg:last:pb-0"
                    >
                      {/* Desktop Stacked Card */}
                      <div className="hidden lg:block">
                        <a
                          href={articleHref}
                          onClick={(e) => onSelectArticle(slot.article, e)}
                          className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                        >
                          <div className="overflow-hidden bg-[var(--bg-image-placeholder)]">
                            <EditorialImage
                              src={slot.article.imageUrl}
                              alt={slot.article.imageAlt}
                              aspect="16/9"
                              sizes="38vw"
                              className="transition-transform duration-500 group-hover:scale-[1.02]"
                            />
                          </div>
                        </a>

                        <div className="mt-3 space-y-1.5">
                          <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.07em]">
                            <a
                              href={teamHref}
                              onClick={(e) => onNavigate(teamHref, e)}
                              className="font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
                            >
                              {isZh ? slot.team.nameZh : slot.team.nameEn} ·{' '}
                              {isZh ? slot.team.sportZh : slot.team.sportEn}
                            </a>
                            {dateLabel && (
                              <span className="text-[var(--text-muted)]">{dateLabel}</span>
                            )}
                          </div>

                          <h3 className="font-serif text-[19px] xl:text-[21px] 2xl:text-[22px] font-bold leading-[1.24] tracking-[-0.015em] text-[var(--text-primary)]">
                            <a
                              href={articleHref}
                              onClick={(e) => onSelectArticle(slot.article, e)}
                              className="hover:text-[var(--accent-blue)] transition-colors"
                            >
                              {slot.article.headline}
                            </a>
                          </h3>

                          <p className="font-mono text-[11px] text-[var(--text-muted)]">
                            {slot.article.author} · {formatPhotoCountLabel(photoCount, locale)}
                          </p>
                        </div>
                      </div>

                      {/* Mobile Compact Horizontal Card (Text left, crisp thumbnail right) */}
                      <div className="flex items-start justify-between gap-3.5 lg:hidden">
                        <div className="min-w-0 flex-1 space-y-1">
                          <a
                            href={teamHref}
                            onClick={(e) => onNavigate(teamHref, e)}
                            className="inline-block font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[var(--accent-blue)] hover:underline"
                          >
                            {isZh ? slot.team.nameZh : slot.team.nameEn}
                          </a>
                          <h3 className="font-serif text-[16px] font-bold leading-[1.28] text-[var(--text-primary)]">
                            <a
                              href={articleHref}
                              onClick={(e) => onSelectArticle(slot.article, e)}
                              className="hover:text-[var(--accent-blue)]"
                            >
                              {slot.article.headline}
                            </a>
                          </h3>
                          <p className="font-mono text-[11px] text-[var(--text-muted)]">
                            {slot.article.author} · {formatPhotoCountLabel(photoCount, locale)}
                          </p>
                        </div>
                        <a
                          href={articleHref}
                          onClick={(e) => onSelectArticle(slot.article, e)}
                          aria-label={slot.article.headline}
                          className="w-[92px] shrink-0 overflow-hidden bg-[var(--bg-image-placeholder)]"
                        >
                          <EditorialImage
                            src={slot.article.imageUrl}
                            alt={slot.article.imageAlt}
                            aspect="4/3"
                            sizes="92px"
                          />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}

      {/* ROW 2: THREE EQUAL PRIMARY SECTION COLUMNS (Campus | UBC | Supporter Culture) */}
      <section
        aria-label={isZh ? '校园、UBC 与 Vancouver Southsiders 栏目精选' : 'Campus, UBC and Vancouver Southsiders'}
        data-testid="front-three-sections"
        className="grid grid-cols-1 gap-7 lg:grid-cols-3 lg:gap-0 border-b border-[var(--border-hairline)] pb-8 lg:pb-10"
      >
        {/* Column 1: Campus */}
        {model.campusStory && (
          <div className="flex flex-col lg:pr-7 xl:pr-9 lg:border-r lg:border-[var(--border-hairline)]">
            <div className="mb-3.5 flex items-baseline justify-between border-t-2 border-[var(--accent-rule)] pt-2.5">
              <h2 className="font-serif text-[20px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                <a
                  href={campusHref}
                  onClick={(e) => onNavigate(campusHref, e)}
                  className="hover:text-[var(--accent-blue)] transition-colors"
                >
                  {t.campus}
                </a>
              </h2>
              <a
                href={campusHref}
                onClick={(e) => onNavigate(campusHref, e)}
                aria-label={isZh ? '进入校园栏目' : 'Browse Campus'}
                className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
              >
                <span className="lg:hidden">{isZh ? '全部' : 'All'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Desktop vertical card / Mobile compact horizontal card */}
            <article className="flex items-start justify-between gap-3.5 lg:block">
              <a
                href={getArticleCanonicalPath(model.campusStory, locale)}
                onClick={(e) => onSelectArticle(model.campusStory!, e)}
                className="hidden lg:block group overflow-hidden bg-[var(--bg-image-placeholder)] mb-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
              >
                <EditorialImage
                  src={model.campusStory.imageUrl}
                  alt={model.campusStory.imageAlt}
                  aspect="16/9"
                  sizes="30vw"
                  className="transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </a>

              <div className="min-w-0 flex-1 space-y-1.5">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--accent-blue)]">
                  {model.campusStory.categoryLabel}
                </p>
                <h3 className="font-serif text-[17px] lg:text-[20px] font-bold leading-[1.26] tracking-[-0.015em] text-[var(--text-primary)]">
                  <a
                    href={getArticleCanonicalPath(model.campusStory, locale)}
                    onClick={(e) => onSelectArticle(model.campusStory!, e)}
                    className="hover:text-[var(--accent-blue)] transition-colors"
                  >
                    {model.campusStory.headline}
                  </a>
                </h3>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {model.campusStory.author} ·{' '}
                  {formatPhotoCountLabel(getArticlePhotoCount(model.campusStory), locale)}
                </p>
              </div>

              <a
                href={getArticleCanonicalPath(model.campusStory, locale)}
                onClick={(e) => onSelectArticle(model.campusStory!, e)}
                aria-label={model.campusStory.headline}
                className="w-[92px] shrink-0 overflow-hidden bg-[var(--bg-image-placeholder)] lg:hidden"
              >
                <EditorialImage
                  src={model.campusStory.imageUrl}
                  alt={model.campusStory.imageAlt}
                  aspect="4/3"
                  sizes="92px"
                />
              </a>
            </article>
          </div>
        )}

        {/* Column 2: UBC */}
        {model.ubcStory && (
          <div className="flex flex-col lg:px-7 xl:px-9 lg:border-r lg:border-[var(--border-hairline)]">
            <div className="mb-3.5 flex items-baseline justify-between border-t-2 border-[var(--accent-rule)] pt-2.5">
              <h2 className="font-serif text-[20px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                <a
                  href={ubcHref}
                  onClick={(e) => onNavigate(ubcHref, e)}
                  className="hover:text-[var(--accent-blue)] transition-colors"
                >
                  {t.ubcLabel}
                </a>
              </h2>
              <a
                href={ubcHref}
                onClick={(e) => onNavigate(ubcHref, e)}
                aria-label={isZh ? '进入 UBC 栏目' : 'Browse UBC Thunderbirds'}
                className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
              >
                <span className="lg:hidden">{isZh ? '全部' : 'All'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <article className="flex items-start justify-between gap-3.5 lg:block">
              <a
                href={getArticleCanonicalPath(model.ubcStory, locale)}
                onClick={(e) => onSelectArticle(model.ubcStory!, e)}
                className="hidden lg:block group overflow-hidden bg-[var(--bg-image-placeholder)] mb-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
              >
                <EditorialImage
                  src={model.ubcStory.imageUrl}
                  alt={model.ubcStory.imageAlt}
                  aspect="16/9"
                  sizes="30vw"
                  className="transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </a>

              <div className="min-w-0 flex-1 space-y-1.5">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--accent-blue)]">
                  {t.ubcThunderbirds}
                </p>
                <h3 className="font-serif text-[17px] lg:text-[20px] font-bold leading-[1.26] tracking-[-0.015em] text-[var(--text-primary)]">
                  <a
                    href={getArticleCanonicalPath(model.ubcStory, locale)}
                    onClick={(e) => onSelectArticle(model.ubcStory!, e)}
                    className="hover:text-[var(--accent-blue)] transition-colors"
                  >
                    {model.ubcStory.headline}
                  </a>
                </h3>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {model.ubcStory.author} ·{' '}
                  {formatPhotoCountLabel(getArticlePhotoCount(model.ubcStory), locale)}
                </p>
              </div>

              <a
                href={getArticleCanonicalPath(model.ubcStory, locale)}
                onClick={(e) => onSelectArticle(model.ubcStory!, e)}
                aria-label={model.ubcStory.headline}
                className="w-[92px] shrink-0 overflow-hidden bg-[var(--bg-image-placeholder)] lg:hidden"
              >
                <EditorialImage
                  src={model.ubcStory.imageUrl}
                  alt={model.ubcStory.imageAlt}
                  aspect="4/3"
                  sizes="92px"
                />
              </a>
            </article>
          </div>
        )}

        {/* Column 3: Vancouver Southsiders (Separate sibling links; NEVER nested <a>) */}
        {model.supporterStory && (
          <div className="flex flex-col lg:pl-7 xl:pl-9">
            <div className="mb-3.5 flex items-baseline justify-between border-t-2 border-[var(--accent-rule)] pt-2.5">
              <h2 className="font-serif text-[20px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                <a
                  href={supportersHref}
                  onClick={(e) => onNavigate(supportersHref, e)}
                  className="hover:text-[var(--accent-blue)] transition-colors"
                >
                  {t.supporterCulture}
                </a>
              </h2>
              <a
                href={supportersHref}
                onClick={(e) => onNavigate(supportersHref, e)}
                aria-label={isZh ? '进入 Vancouver Southsiders 栏目' : 'Browse Vancouver Southsiders'}
                className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
              >
                <span className="lg:hidden">{isZh ? '全部' : 'All'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <article className="flex items-start justify-between gap-3.5 lg:block">
              <a
                href={getArticleCanonicalPath(model.supporterStory, locale)}
                onClick={(e) => onSelectArticle(model.supporterStory!, e)}
                className="hidden lg:block group overflow-hidden bg-[var(--bg-image-placeholder)] mb-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
              >
                <EditorialImage
                  src={model.supporterStory.imageUrl}
                  alt={model.supporterStory.imageAlt}
                  aspect="16/9"
                  sizes="30vw"
                  className="transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </a>

              <div className="min-w-0 flex-1 space-y-1.5">
                {/* Separate sibling links: feature page + official Vancouver Southsiders website */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={southsidersHref}
                    onClick={(e) => onNavigate(southsidersHref, e)}
                    data-testid="front-southsiders-feature-link"
                    className="inline-flex items-center gap-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.07em] text-[var(--accent-blue)] hover:underline underline-offset-4"
                  >
                    <span>VANCOUVER SOUTHSIDERS</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={VANCOUVER_SOUTHSIDERS_WEBSITE}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="front-southsiders-website-link"
                    className="inline-flex items-center gap-1 font-mono text-[10.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent-blue)] hover:underline underline-offset-4"
                  >
                    <span>vancouversouthsiders.ca</span>
                    <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                  </a>
                </div>
                <h3 className="font-serif text-[17px] lg:text-[20px] font-bold leading-[1.26] tracking-[-0.015em] text-[var(--text-primary)]">
                  <a
                    href={getArticleCanonicalPath(model.supporterStory, locale)}
                    onClick={(e) => onSelectArticle(model.supporterStory!, e)}
                    className="hover:text-[var(--accent-blue)] transition-colors"
                  >
                    {model.supporterStory.headline}
                  </a>
                </h3>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {model.supporterStory.author} ·{' '}
                  {formatPhotoCountLabel(getArticlePhotoCount(model.supporterStory), locale)}
                </p>
              </div>

              <a
                href={getArticleCanonicalPath(model.supporterStory, locale)}
                onClick={(e) => onSelectArticle(model.supporterStory!, e)}
                aria-label={model.supporterStory.headline}
                className="w-[92px] shrink-0 overflow-hidden bg-[var(--bg-image-placeholder)] lg:hidden"
              >
                <EditorialImage
                  src={model.supporterStory.imageUrl}
                  alt={model.supporterStory.imageAlt}
                  aspect="4/3"
                  sizes="92px"
                />
              </a>
            </article>
          </div>
        )}
      </section>

      {/* ROW 3: COMPACT SECONDARY ROW (Cityscapes Preview + Single STORMFRAME Poster Preview) */}
      <section
        aria-label={isZh ? '城市景观与海报预览' : 'Cityscapes and STORMFRAME Posters'}
        data-testid="front-secondary-row"
        className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0"
      >
        {/* Cityscapes Compact Preview (7 cols) */}
        {model.photoEssayLead && (
          <div className="lg:col-span-7 lg:pr-8 lg:border-r lg:border-[var(--border-hairline)]">
            <div className="mb-4 flex items-baseline justify-between border-t border-[var(--border-strong)] pt-3">
              <h2 className="font-serif text-[18px] font-bold text-[var(--text-primary)]">
                {isZh ? '城市景观' : 'Cityscapes'}
              </h2>
              <a
                href={essaysHref}
                onClick={(e) => onNavigate(essaysHref, e)}
                className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
              >
                <span>{isZh ? '全部城市景观' : 'All Cityscapes'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 items-start">
              <article className="sm:col-span-6">
                <a
                  href={getArticleCanonicalPath(model.photoEssayLead, locale)}
                  onClick={(e) => onSelectArticle(model.photoEssayLead!, e)}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                >
                  <EditorialImage
                    src={model.photoEssayLead.imageUrl}
                    alt={model.photoEssayLead.imageAlt}
                    aspect="16/9"
                    sizes="(max-width: 640px) 100vw, 30vw"
                    className="transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <h3 className="mt-2.5 font-serif text-[17px] font-bold leading-[1.28] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                    {model.photoEssayLead.headline}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {model.photoEssayLead.author}
                    {model.photoEssayLead.venue ? ` · ${model.photoEssayLead.venue}` : ''}
                  </p>
                </a>
              </article>

              <div className="sm:col-span-6 flex flex-col divide-y divide-[var(--border-hairline)]">
                {model.photoEssayLinks.map((essay) => (
                  <article key={essay.id} className="py-3 first:pt-0 last:pb-0">
                    <a
                      href={getArticleCanonicalPath(essay, locale)}
                      onClick={(e) => onSelectArticle(essay, e)}
                      className="group flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif text-[15px] font-bold leading-[1.3] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                          {essay.headline}
                        </h3>
                        <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                          {essay.author}
                          {essay.venue ? ` · ${essay.venue}` : ''}
                        </p>
                      </div>
                      <div className="w-20 xl:w-28 shrink-0 overflow-hidden bg-[var(--bg-image-placeholder)]">
                        <EditorialImage
                          src={essay.imageUrl}
                          alt={essay.imageAlt}
                          aspect="4/3"
                          sizes="112px"
                        />
                      </div>
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Single STORMFRAME Poster Preview (5 cols) */}
        {model.featuredPoster && (
          <div className="lg:col-span-5 lg:pl-8 xl:pl-10">
            <div className="mb-4 flex items-baseline justify-between border-t border-[var(--border-strong)] pt-3">
              <h2 className="font-serif text-[18px] font-bold text-[var(--text-primary)]">
                STORMFRAME
              </h2>
              <a
                href={postersHref}
                onClick={(e) => onNavigate(postersHref, e)}
                className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
              >
                <span>
                  {isZh ? `全部 ${posters.length} 幅海报` : `All ${posters.length} Posters`}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <article>
              <a
                href={getPosterCanonicalPath(model.featuredPoster, locale)}
                onClick={(e) => onSelectPoster(model.featuredPoster!, e)}
                className="group flex items-start gap-4 xl:gap-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
              >
                <div className="w-28 sm:w-32 xl:w-40 shrink-0 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-2 transition-colors group-hover:border-[var(--accent-blue)]">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-white">
                    <EditorialImage
                      src={model.featuredPoster.imageUrl}
                      alt={model.featuredPoster.imageAlt}
                      fit="contain"
                      sizes="128px"
                      className="h-full w-full"
                    />
                  </div>
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-blue)]">
                    {model.featuredPoster.editionCode} · {model.featuredPoster.category}
                  </p>
                  <h3 className="font-serif text-[18px] font-bold leading-[1.25] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                    {model.featuredPoster.title}
                  </h3>
                  <p className="text-[13px] leading-[1.55] text-[var(--text-secondary)] line-clamp-2">
                    {model.featuredPoster.subtitle}
                  </p>
                  <p className="pt-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {model.featuredPoster.photographer}
                    {model.featuredPoster.designer
                      ? ` · ${model.featuredPoster.designer}`
                      : ''}
                  </p>
                </div>
              </a>
            </article>
          </div>
        )}
      </section>
    </div>
  );
}
