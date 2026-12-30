import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { Article, PosterEdition } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import {
  formatPhotoCountLabel,
  VANCOUVER_SOUTHSIDERS_WEBSITE,
} from '../config/sections';
import {
  buildFrontPageModel,
  getArticlePhotoCount,
} from '../utils/frontPageLayout';
import {
  formatEditorialKicker,
  getActiveSchoolLifeSchools,
  getSchoolLifeArticles,
} from '../utils/vssaaLogic';
import { formatVancouverDate } from '../utils/editorialLogic';
import {
  getArticleCanonicalPath,
  getPosterCanonicalPath,
  getProTeamHref,
  getSchoolLifeHref,
  getSchoolLifeSchoolHref,
  getSectionHref,
  getSupporterFeatureHref,
  getVssaaSchoolHref,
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
  const vssaaHref = getVssaaSchoolHref(undefined, locale);
  const ubcHref = getSectionHref('ubc', locale);
  const schoolLifeHref = getSchoolLifeHref('all', locale);
  const supportersHref = getSectionHref('supporter-culture', locale);
  const southsidersHref = getSupporterFeatureHref('vancouver-southsiders', locale);
  const essaysHref = getSectionHref('cityscapes', locale);
  const postersHref = getSectionHref('posters', locale);
  const latestHref = getSectionHref('latest', locale);

  const publishedSchoolLifeSchools = getActiveSchoolLifeSchools(articles).filter(
    (school) => getSchoolLifeArticles(articles, 'all', school.slug).length > 0,
  );

  const lead = model.featuredLead;
  const leadKicker = lead ? formatEditorialKicker(lead, locale) : null;
  const leadDate = lead
    ? formatVancouverDate(lead.eventDate ?? lead.publishedAt, locale)
    : null;

  return (
    <div
      data-testid="front-page-view"
      className="py-5 sm:py-7 lg:py-8 space-y-7 sm:space-y-9 lg:space-y-12"
    >
      <h1 className="sr-only">
        {isZh ? 'PGPA 视觉新闻社首页' : 'PGPA Visual Newsroom Front Page'}
      </h1>

      {/* ================================================================
          SECTION 1: EDITOR'S PICKS (1 Large Photo Left + 2 Supporting Right)
         ================================================================ */}
      {lead && (
        <section
          aria-label={isZh ? '编辑精选' : "Editor's Picks"}
          data-testid="front-featured-coverage"
          className="border-b border-[var(--border-hairline)] pb-7 lg:pb-10"
        >
          <div className="mb-3.5 flex items-baseline justify-between gap-2 border-t-2 border-[var(--accent-rule)] pt-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-blue)]">
              {isZh ? '编辑精选 · 头版特写' : "Editor's Picks · Front Page Lead"}
            </span>
            <span className="hidden sm:inline font-mono text-[10.5px] text-[var(--text-muted)]">
              {isZh ? '编辑部遴选代表报道' : 'Curated newsroom highlights'}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-0">
          {/* Left Dominant Lead (7 cols) */}
          <article className="lg:col-span-7 lg:pr-8 lg:border-r lg:border-[var(--border-hairline)]">
            <a
              href={getArticleCanonicalPath(lead, locale)}
              onClick={(e) => onSelectArticle(lead, e)}
              data-testid="front-hero-lead-link"
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
            >
              <div className="overflow-hidden bg-[var(--bg-image-placeholder)]">
                <EditorialImage
                  src={lead.imageUrl}
                  alt={lead.imageAlt}
                  aspect="16/9"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  priority
                  className="transition-transform duration-500 group-hover:scale-[1.015]"
                />
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.06em]">
                  <span className="font-semibold uppercase text-[var(--accent-blue)]">
                    {leadKicker?.primary}
                    {leadKicker?.secondary ? ` · ${leadKicker.secondary}` : ''}
                  </span>
                  <span className="text-[var(--text-muted)]">
                    {leadDate ?? t.archiveDateFallback}
                    {lead.venue ? ` · ${lead.venue}` : ''}
                  </span>
                </div>

                <h2 className="font-serif text-[25px] sm:text-[31px] lg:text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                  {lead.headline}
                </h2>

                <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[var(--text-secondary)] line-clamp-2 sm:line-clamp-3">
                  {lead.deck}
                </p>

                <p className="pt-0.5 font-mono text-[11.5px] text-[var(--text-muted)]">
                  {isZh ? `摄影：${lead.author}` : `Photography by ${lead.author}`}
                </p>
              </div>
            </a>
          </article>

          {/* Right Column: 2 Supporting Featured Stories (5 cols) */}
          {model.featuredSupporting.length > 0 && (
            <div className="lg:col-span-5 lg:pl-8 flex flex-col divide-y divide-[var(--border-hairline)]">
              {model.featuredSupporting.map((story) => {
                const href = getArticleCanonicalPath(story, locale);
                const kicker = formatEditorialKicker(story, locale);
                const photoCount = getArticlePhotoCount(story);
                const dateLabel = formatVancouverDate(
                  story.eventDate ?? story.publishedAt,
                  locale,
                );

                return (
                  <article
                    key={story.id}
                    data-testid={`front-featured-support-${story.id}`}
                    className="py-4 first:pt-0 last:pb-0 lg:py-5 lg:first:pt-0 lg:last:pb-0"
                  >
                    {/* Desktop Stacked Card */}
                    <div className="hidden lg:block">
                      <a
                        href={href}
                        onClick={(e) => onSelectArticle(story, e)}
                        className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                      >
                        <div className="overflow-hidden bg-[var(--bg-image-placeholder)]">
                          <EditorialImage
                            src={story.imageUrl}
                            alt={story.imageAlt}
                            aspect="16/9"
                            sizes="38vw"
                            className="transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        </div>
                        <div className="mt-3 space-y-1.5">
                          <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.07em]">
                            <span className="font-semibold text-[var(--accent-blue)]">
                              {kicker.primary}
                              {kicker.secondary ? ` · ${kicker.secondary}` : ''}
                            </span>
                            {dateLabel && (
                              <span className="text-[var(--text-muted)]">{dateLabel}</span>
                            )}
                          </div>
                          <h3 className="font-serif text-[20px] font-bold leading-[1.24] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                            {story.headline}
                          </h3>
                          <p className="font-mono text-[11px] text-[var(--text-muted)]">
                            {story.author} · {formatPhotoCountLabel(photoCount, locale)}
                          </p>
                        </div>
                      </a>
                    </div>

                    {/* Mobile / Tablet Compact Horizontal Card */}
                    <div className="flex items-start justify-between gap-3.5 lg:hidden">
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[var(--accent-blue)]">
                          {kicker.primary}
                          {kicker.secondary ? ` · ${kicker.secondary}` : ''}
                        </p>
                        <h3 className="font-serif text-[16px] font-bold leading-[1.28] text-[var(--text-primary)]">
                          <a
                            href={href}
                            onClick={(e) => onSelectArticle(story, e)}
                            className="hover:text-[var(--accent-blue)]"
                          >
                            {story.headline}
                          </a>
                        </h3>
                        <p className="font-mono text-[11px] text-[var(--text-muted)]">
                          {story.author} · {formatPhotoCountLabel(photoCount, locale)}
                        </p>
                      </div>
                      <a
                        href={href}
                        onClick={(e) => onSelectArticle(story, e)}
                        aria-label={story.headline}
                        className="w-[96px] shrink-0 overflow-hidden bg-[var(--bg-image-placeholder)]"
                      >
                        <EditorialImage
                          src={story.imageUrl}
                          alt={story.imageAlt}
                          aspect="4/3"
                          sizes="96px"
                        />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
          </div>
        </section>
      )}

      {/* ================================================================
          SECTION 2: LATEST COVERAGE (Strictly Verified Dated Dispatches Only)
         ================================================================ */}
      {model.latestCoverage.length > 0 && (
        <section
          aria-label={isZh ? '近期赛事与报道' : 'Latest Coverage'}
          data-testid="front-latest-coverage"
          className="border-b border-[var(--border-hairline)] pb-8 lg:pb-10"
        >
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-t-2 border-[var(--accent-rule)] pt-2.5">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="font-serif text-[21px] sm:text-[23px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                <a
                  href={latestHref}
                  onClick={(e) => onNavigate(latestHref, e)}
                  className="hover:text-[var(--accent-blue)] transition-colors"
                >
                  {isZh ? '近期赛事与报道' : 'Latest Coverage'}
                </a>
              </h2>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {isZh ? '按已核实赛日与发布时间排序' : 'Ordered by verified event & publication dates'}
              </span>
            </div>
            <a
              href={latestHref}
              onClick={(e) => onNavigate(latestHref, e)}
              className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
            >
              <span>{isZh ? '查看全部报道' : 'All Dispatches'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {model.latestCoverage.map((story) => {
              const href = getArticleCanonicalPath(story, locale);
              const kicker = formatEditorialKicker(story, locale);
              const photoCount = getArticlePhotoCount(story);
              const dateIso = story.publishedAt ?? story.eventDate;
              const dateText = formatVancouverDate(dateIso, locale);
              const datePrefix = story.publishedAt
                ? isZh
                  ? '发布'
                  : 'Published'
                : isZh
                  ? '拍摄'
                  : 'Covered';

              return (
                <article
                  key={story.id}
                  data-testid={`front-latest-card-${story.id}`}
                  className="flex flex-col border-b border-[var(--border-hairline)] pb-4 sm:border-b-0 sm:pb-0"
                >
                  <a
                    href={href}
                    onClick={(e) => onSelectArticle(story, e)}
                    className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                  >
                    <div className="overflow-hidden bg-[var(--bg-image-placeholder)]">
                      <EditorialImage
                        src={story.imageUrl}
                        alt={story.imageAlt}
                        aspect="16/9"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="mt-3 space-y-1.5">
                      <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[var(--accent-blue)]">
                        {kicker.primary}
                        {kicker.secondary ? ` · ${kicker.secondary}` : ''}
                      </p>
                      <h3 className="font-serif text-[17px] font-bold leading-[1.28] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                        {story.headline}
                      </h3>
                      <p className="font-mono text-[11px] text-[var(--text-muted)]">
                        {dateText ? (
                          <>
                            {datePrefix} · <time dateTime={dateIso}>{dateText}</time>
                          </>
                        ) : (
                          story.author
                        )}
                      </p>
                      <p className="font-mono text-[11px] text-[var(--text-muted)]">
                        {story.author} · {formatPhotoCountLabel(photoCount, locale)}
                      </p>
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* ================================================================
          SECTION 3: PRO SPORTS (BC Lions, Vancouver FC, Canadians, Rise FC)
         ================================================================ */}
      {model.proSportsSlots.length > 0 && (
        <section
          aria-label={t.proSports}
          data-testid="front-pro-sports"
          className="border-b border-[var(--border-hairline)] pb-8 lg:pb-10"
        >
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-t-2 border-[var(--accent-rule)] pt-2.5">
            <h2 className="font-serif text-[21px] sm:text-[23px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
              <a
                href={proAllHref}
                onClick={(e) => onNavigate(proAllHref, e)}
                className="hover:text-[var(--accent-blue)] transition-colors"
              >
                {t.proSports}
              </a>
            </h2>
            <a
              href={proAllHref}
              onClick={(e) => onNavigate(proAllHref, e)}
              className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
            >
              <span>{isZh ? '全部职业体育报道' : 'All Professional Sports Coverage'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${
              model.proSportsSlots.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            }`}
          >
            {model.proSportsSlots.map((slot) => {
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
                  className="flex flex-col"
                >
                  <a
                    href={articleHref}
                    onClick={(e) => onSelectArticle(slot.article, e)}
                    className="group block overflow-hidden bg-[var(--bg-image-placeholder)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                  >
                    <EditorialImage
                      src={slot.article.imageUrl}
                      alt={slot.article.imageAlt}
                      aspect="16/9"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </a>
                  <div className="mt-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.06em]">
                      <a
                        href={teamHref}
                        onClick={(e) => onNavigate(teamHref, e)}
                        className="font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
                      >
                        {isZh ? slot.team.nameZh : slot.team.nameEn}
                      </a>
                      {dateLabel && (
                        <span className="text-[var(--text-muted)]">{dateLabel}</span>
                      )}
                    </div>
                    <h3 className="font-serif text-[17.5px] font-bold leading-[1.28] text-[var(--text-primary)]">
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
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* ================================================================
          SECTION 4: VSSAA HIGH SCHOOL SPORTS (Lead Left + Reports Right + Active Schools)
         ================================================================ */}
      {model.vssaaLead && (
        <section
          aria-label={isZh ? 'VSSAA 中学体育' : 'VSSAA High School Sports'}
          data-testid="front-vssaa"
          className="border-b border-[var(--border-hairline)] pb-8 lg:pb-10"
        >
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 border-t-2 border-[var(--accent-rule)] pt-2.5">
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <h2 className="font-serif text-[21px] sm:text-[23px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                <a
                  href={vssaaHref}
                  onClick={(e) => onNavigate(vssaaHref, e)}
                  className="hover:text-[var(--accent-blue)] transition-colors"
                >
                  VSSAA
                </a>
              </h2>
              {model.vssaaSchools.length > 0 && (
                <nav
                  aria-label={isZh ? '已报道学校' : 'Covered VSSAA schools'}
                  className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11.5px]"
                >
                  {model.vssaaSchools.map((school) => {
                    const href = getVssaaSchoolHref(school.slug, locale);
                    return (
                      <a
                        key={school.slug}
                        href={href}
                        onClick={(e) => onNavigate(href, e)}
                        data-testid={`front-vssaa-school-${school.slug}`}
                        className="text-[var(--text-secondary)] hover:text-[var(--accent-blue)] hover:underline underline-offset-4 transition-colors"
                      >
                        {isZh ? school.shortNameZh : school.shortNameEn}
                      </a>
                    );
                  })}
                </nav>
              )}
            </div>

            <a
              href={vssaaHref}
              onClick={(e) => onNavigate(vssaaHref, e)}
              className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
            >
              <span>{isZh ? '查看全部 VSSAA 报道' : 'View All VSSAA Coverage'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-0">
            {/* Featured VSSAA Match Photo Left (7 cols) */}
            <article className="lg:col-span-7 lg:pr-8 lg:border-r lg:border-[var(--border-hairline)]">
              {(() => {
                const vLead = model.vssaaLead!;
                const href = getArticleCanonicalPath(vLead, locale);
                const kicker = formatEditorialKicker(vLead, locale);
                const dateLabel = formatVancouverDate(
                  vLead.eventDate ?? vLead.publishedAt,
                  locale,
                );
                return (
                  <a
                    href={href}
                    onClick={(e) => onSelectArticle(vLead, e)}
                    className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                  >
                    <div className="overflow-hidden bg-[var(--bg-image-placeholder)]">
                      <EditorialImage
                        src={vLead.imageUrl}
                        alt={vLead.imageAlt}
                        aspect="16/9"
                        sizes="(max-width: 1024px) 100vw, 56vw"
                        className="transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                    </div>
                    <div className="mt-3.5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.06em]">
                        <span className="font-semibold text-[var(--accent-blue)]">
                          {kicker.primary}
                          {kicker.secondary ? ` · ${kicker.secondary}` : ''}
                        </span>
                        {dateLabel && (
                          <span className="text-[var(--text-muted)]">{dateLabel}</span>
                        )}
                      </div>
                      <h3 className="font-serif text-[22px] sm:text-[26px] font-bold leading-[1.2] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                        {vLead.headline}
                      </h3>
                      <p className="text-[14px] leading-[1.6] text-[var(--text-secondary)] line-clamp-2">
                        {vLead.deck}
                      </p>
                      <p className="font-mono text-[11px] text-[var(--text-muted)]">
                        {vLead.author}
                        {vLead.finalScore ? ` · ${vLead.finalScore}` : ''}
                      </p>
                    </div>
                  </a>
                );
              })()}
            </article>

            {/* Right Column: Latest School Match Reports (5 cols) */}
            <div className="lg:col-span-5 lg:pl-8 flex flex-col divide-y divide-[var(--border-hairline)]">
              {model.vssaaReports.map((report) => {
                const href = getArticleCanonicalPath(report, locale);
                const kicker = formatEditorialKicker(report, locale);
                const photoCount = getArticlePhotoCount(report);
                const dateLabel = formatVancouverDate(
                  report.eventDate ?? report.publishedAt,
                  locale,
                );
                return (
                  <article
                    key={report.id}
                    className="py-3.5 first:pt-0 last:pb-0"
                  >
                    <a
                      href={href}
                      onClick={(e) => onSelectArticle(report, e)}
                      className="group flex items-start justify-between gap-3.5"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--accent-blue)]">
                          {kicker.secondary ?? kicker.primary}
                          {dateLabel ? ` · ${dateLabel}` : ''}
                        </p>
                        <h3 className="font-serif text-[16px] font-bold leading-[1.28] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                          {report.headline}
                        </h3>
                        <p className="font-mono text-[11px] text-[var(--text-muted)]">
                          {report.author} · {formatPhotoCountLabel(photoCount, locale)}
                        </p>
                      </div>
                      <div className="w-[96px] shrink-0 overflow-hidden bg-[var(--bg-image-placeholder)]">
                        <EditorialImage
                          src={report.imageUrl}
                          alt={report.imageAlt}
                          aspect="4/3"
                          sizes="96px"
                        />
                      </div>
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ================================================================
          SECTION 5: UBC & SCHOOL LIFE (Balanced Side-by-Side 2 Columns)
         ================================================================ */}
      {(model.ubcStory || model.schoolLifeStory) && (
        <section
          aria-label={isZh ? 'UBC 与校园生活' : 'UBC and School Life'}
          data-testid="front-ubc-school-life"
          className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-0 border-b border-[var(--border-hairline)] pb-8 lg:pb-10"
        >
          {/* Left Column: UBC */}
          {model.ubcStory && (
            <div className="flex flex-col lg:pr-8 lg:border-r lg:border-[var(--border-hairline)]">
              <div className="mb-4 flex items-baseline justify-between border-t-2 border-[var(--accent-rule)] pt-2.5">
                <h2 className="font-serif text-[20px] sm:text-[22px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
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
                  className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
                >
                  <span>{isZh ? '全部 UBC' : 'All UBC'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <article>
                <a
                  href={getArticleCanonicalPath(model.ubcStory, locale)}
                  onClick={(e) => onSelectArticle(model.ubcStory!, e)}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                >
                  <div className="overflow-hidden bg-[var(--bg-image-placeholder)]">
                    <EditorialImage
                      src={model.ubcStory.imageUrl}
                      alt={model.ubcStory.imageAlt}
                      aspect="16/9"
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-3.5 space-y-1.5">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--accent-blue)]">
                      {t.ubcThunderbirds}
                    </p>
                    <h3 className="font-serif text-[20px] font-bold leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                      {model.ubcStory.headline}
                    </h3>
                    <p className="text-[14px] leading-[1.58] text-[var(--text-secondary)] line-clamp-2">
                      {model.ubcStory.deck}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      {model.ubcStory.author} ·{' '}
                      {formatPhotoCountLabel(getArticlePhotoCount(model.ubcStory), locale)}
                    </p>
                  </div>
                </a>
              </article>
            </div>
          )}

          {/* Right Column: School Life */}
          {model.schoolLifeStory && (
            <div className="flex flex-col lg:pl-8">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-t-2 border-[var(--accent-rule)] pt-2.5">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="font-serif text-[20px] sm:text-[22px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                    <a
                      href={schoolLifeHref}
                      onClick={(e) => onNavigate(schoolLifeHref, e)}
                      className="hover:text-[var(--accent-blue)] transition-colors"
                    >
                      {isZh ? '校园生活' : 'School Life'}
                    </a>
                  </h2>
                  {publishedSchoolLifeSchools.length > 0 && (
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                      {publishedSchoolLifeSchools.map((school, idx) => (
                        <React.Fragment key={school.slug}>
                          {idx > 0 && <span aria-hidden="true">·</span>}
                          <a
                            href={getSchoolLifeSchoolHref(school.slug, locale)}
                            onClick={(e) =>
                              onNavigate(getSchoolLifeSchoolHref(school.slug, locale), e)
                            }
                            className="hover:text-[var(--accent-blue)] hover:underline underline-offset-4"
                          >
                            {isZh ? school.shortNameZh : school.shortNameEn}
                          </a>
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </div>
                <a
                  href={schoolLifeHref}
                  onClick={(e) => onNavigate(schoolLifeHref, e)}
                  className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
                >
                  <span>{isZh ? '全部校园生活' : 'All School Life'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="space-y-4">
                <article>
                  {(() => {
                    const sl = model.schoolLifeStory!;
                    const kicker = formatEditorialKicker(sl, locale);
                    return (
                      <a
                        href={getArticleCanonicalPath(sl, locale)}
                        onClick={(e) => onSelectArticle(sl, e)}
                        className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                      >
                        <div className="overflow-hidden bg-[var(--bg-image-placeholder)]">
                          <EditorialImage
                            src={sl.imageUrl}
                            alt={sl.imageAlt}
                            aspect="16/9"
                            sizes="(max-width: 1024px) 100vw, 45vw"
                            className="transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        </div>
                        <div className="mt-3.5 space-y-1.5">
                          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--accent-blue)]">
                            {kicker.primary}
                            {kicker.secondary ? ` · ${kicker.secondary}` : ''}
                          </p>
                          <h3 className="font-serif text-[20px] font-bold leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                            {sl.headline}
                          </h3>
                          <p className="font-mono text-[11px] text-[var(--text-muted)]">
                            {sl.author} · {formatPhotoCountLabel(getArticlePhotoCount(sl), locale)}
                          </p>
                        </div>
                      </a>
                    );
                  })()}
                </article>

                {model.schoolLifeSecondary && (
                  <article className="border-t border-[var(--border-hairline)] pt-3.5">
                    {(() => {
                      const sl2 = model.schoolLifeSecondary!;
                      const kicker = formatEditorialKicker(sl2, locale);
                      return (
                        <a
                          href={getArticleCanonicalPath(sl2, locale)}
                          onClick={(e) => onSelectArticle(sl2, e)}
                          className="group flex items-start justify-between gap-3.5"
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--accent-blue)]">
                              {kicker.secondary ?? kicker.primary}
                            </p>
                            <h3 className="font-serif text-[16px] font-bold leading-[1.28] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                              {sl2.headline}
                            </h3>
                            <p className="font-mono text-[11px] text-[var(--text-muted)]">
                              {sl2.author} · {formatPhotoCountLabel(getArticlePhotoCount(sl2), locale)}
                            </p>
                          </div>
                          <div className="w-[88px] shrink-0 overflow-hidden bg-[var(--bg-image-placeholder)]">
                            <EditorialImage
                              src={sl2.imageUrl}
                              alt={sl2.imageAlt}
                              aspect="4/3"
                              sizes="88px"
                            />
                          </div>
                        </a>
                      );
                    })()}
                  </article>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* ================================================================
          SECTION 6: SUPPORTERS (Vancouver Southsiders)
         ================================================================ */}
      {model.supporterStory && (
        <section
          aria-label={isZh ? '球迷文化 · Vancouver Southsiders' : 'Supporters · Vancouver Southsiders'}
          data-testid="front-supporters"
          className="border-b border-[var(--border-hairline)] pb-8 lg:pb-10"
        >
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 border-t-2 border-[var(--accent-rule)] pt-2.5">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 className="font-serif text-[21px] sm:text-[23px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                <a
                  href={supportersHref}
                  onClick={(e) => onNavigate(supportersHref, e)}
                  className="hover:text-[var(--accent-blue)] transition-colors"
                >
                  Southsiders
                </a>
              </h2>
              <a
                href={southsidersHref}
                onClick={(e) => onNavigate(southsidersHref, e)}
                data-testid="front-southsiders-feature-link"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--accent-blue)] hover:underline underline-offset-4"
              >
                <span>Vancouver Southsiders</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={VANCOUVER_SOUTHSIDERS_WEBSITE}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="front-southsiders-website-link"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent-blue)] hover:underline underline-offset-4"
              >
                <span>vancouversouthsiders.ca</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <a
              href={supportersHref}
              onClick={(e) => onNavigate(supportersHref, e)}
              className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
            >
              <span>{isZh ? '全部球迷文化' : 'All Supporters'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 ${
              model.supporterSecondary ? 'lg:grid-cols-12 lg:gap-0' : ''
            }`}
          >
            <article
              className={
                model.supporterSecondary
                  ? 'lg:col-span-7 lg:pr-8 lg:border-r lg:border-[var(--border-hairline)]'
                  : 'max-w-3xl'
              }
            >
              <a
                href={getArticleCanonicalPath(model.supporterStory, locale)}
                onClick={(e) => onSelectArticle(model.supporterStory!, e)}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
              >
                <div className="overflow-hidden bg-[var(--bg-image-placeholder)]">
                  <EditorialImage
                    src={model.supporterStory.imageUrl}
                    alt={model.supporterStory.imageAlt}
                    aspect="16/9"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                </div>
                <div className="mt-3.5 space-y-1.5">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--accent-blue)]">
                    {isZh
                      ? '独立赛前街头球迷纪实 · 非赛场内凭证摄影'
                      : 'Independent Pre-Match Supporter Culture · Public Street Coverage'}
                  </p>
                  <h3 className="font-serif text-[21px] sm:text-[24px] font-bold leading-[1.22] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                    {model.supporterStory.headline}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[var(--text-secondary)] line-clamp-2">
                    {model.supporterStory.deck}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    {model.supporterStory.author} ·{' '}
                    {formatPhotoCountLabel(getArticlePhotoCount(model.supporterStory), locale)}
                  </p>
                </div>
              </a>
            </article>

            {model.supporterSecondary && (
              <article className="lg:col-span-5 lg:pl-8 flex flex-col justify-between">
                <a
                  href={getArticleCanonicalPath(model.supporterSecondary, locale)}
                  onClick={(e) => onSelectArticle(model.supporterSecondary!, e)}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                >
                  <div className="overflow-hidden bg-[var(--bg-image-placeholder)]">
                    <EditorialImage
                      src={model.supporterSecondary.imageUrl}
                      alt={model.supporterSecondary.imageAlt}
                      aspect="16/9"
                      sizes="(max-width: 1024px) 100vw, 38vw"
                      className="transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-3.5 space-y-1.5">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--accent-blue)]">
                      Vancouver Southsiders
                    </p>
                    <h3 className="font-serif text-[19px] font-bold leading-[1.26] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                      {model.supporterSecondary.headline}
                    </h3>
                    <p className="text-[13.5px] leading-[1.58] text-[var(--text-secondary)] line-clamp-2">
                      {model.supporterSecondary.deck}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      {model.supporterSecondary.author} ·{' '}
                      {formatPhotoCountLabel(
                        getArticlePhotoCount(model.supporterSecondary),
                        locale,
                      )}
                    </p>
                  </div>
                </a>
              </article>
            )}
          </div>
        </section>
      )}

      {/* ================================================================
          SECTION 7: CITYSCAPES & POSTERS (Cityscapes Preview + STORMFRAME Poster)
         ================================================================ */}
      {(model.photoEssayLead || model.featuredPoster) && (
        <section
          aria-label={isZh ? '城市景观与海报预览' : 'Cityscapes and STORMFRAME Posters'}
          data-testid="front-cityscapes-posters"
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0"
        >
          {/* Cityscapes Preview (7 cols) */}
          {model.photoEssayLead && (
            <div className="lg:col-span-7 lg:pr-8 lg:border-r lg:border-[var(--border-hairline)]">
              <div className="mb-4 flex items-baseline justify-between border-t border-[var(--border-strong)] pt-3">
                <h2 className="font-serif text-[19px] font-bold text-[var(--text-primary)]">
                  <a
                    href={essaysHref}
                    onClick={(e) => onNavigate(essaysHref, e)}
                    className="hover:text-[var(--accent-blue)] transition-colors"
                  >
                    {isZh ? '城市景观' : 'Cityscapes'}
                  </a>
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
                        <div className="w-20 shrink-0 overflow-hidden bg-[var(--bg-image-placeholder)]">
                          <EditorialImage
                            src={essay.imageUrl}
                            alt={essay.imageAlt}
                            aspect="4/3"
                            sizes="80px"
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
            <div className="lg:col-span-5 lg:pl-8">
              <div className="mb-4 flex items-baseline justify-between border-t border-[var(--border-strong)] pt-3">
                <h2 className="font-serif text-[19px] font-bold text-[var(--text-primary)]">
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
                  className="group flex items-start gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
                >
                  <div className="w-28 sm:w-32 shrink-0 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-2 transition-colors group-hover:border-[var(--accent-blue)]">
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
      )}
    </div>
  );
}
