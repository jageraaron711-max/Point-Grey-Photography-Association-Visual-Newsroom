import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Article } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import {
  formatPhotoCountLabel,
  formatViewPhotosCta,
  getProTeamById,
  PRO_TEAMS_CONFIG,
} from '../config/sections';
import {
  getArticlePhotoCount,
  getProSportsArticles,
} from '../utils/frontPageLayout';
import { formatVancouverDate } from '../utils/editorialLogic';
import {
  getArticleCanonicalPath,
  getAuthorHref,
  getProTeamHref,
} from '../utils/router';
import { EditorialImage } from './EditorialImage';

interface ProSportsSectionViewProps {
  articles: Article[];
  activeTeamId?: string;
  onSelectArticle: (article: Article, event?: React.MouseEvent) => void;
  onNavigate: (href: string, event?: React.MouseEvent) => void;
}

export function ProSportsSectionView({
  articles,
  activeTeamId,
  onSelectArticle,
  onNavigate,
}: ProSportsSectionViewProps) {
  const { locale, t } = useLocale();
  const isZh = locale === 'zh';

  const activeTeam = getProTeamById(activeTeamId);
  const filteredArticles = getProSportsArticles(articles, activeTeam?.id);

  const headingTitle = activeTeam
    ? isZh
      ? activeTeam.nameZh
      : activeTeam.nameEn
    : t.proSports;

  const headingSub = activeTeam
    ? isZh
      ? `职业体育 · ${activeTeam.sportZh} · ${activeTeam.leagueZh}`
      : `PRO SPORTS · ${activeTeam.sportEn.toUpperCase()} · ${activeTeam.leagueEn.toUpperCase()}`
    : isZh
      ? '大温哥华职业赛场 · 原创视觉报道'
      : 'METRO VANCOUVER PRO SPORTS · ORIGINAL PHOTOJOURNALISM';

  const deskDescription = activeTeam
    ? isZh
      ? `共 ${filteredArticles.length} 篇 ${activeTeam.nameZh} 原创赛场摄影报道。`
      : `${filteredArticles.length} original PGPA ${filteredArticles.length === 1 ? 'dispatch' : 'dispatches'} covering ${activeTeam.nameEn}.`
    : isZh
      ? `收录全部 ${filteredArticles.length} 篇大温哥华职业体育赛场报道，涵盖 Vancouver Canadians、Vancouver Rise FC、Vancouver FC 与 BC Lions。`
      : `All ${filteredArticles.length} PGPA pro sports dispatches across Vancouver Canadians, Vancouver Rise FC, Vancouver FC and BC Lions.`;

  const leadArticle = filteredArticles[0] ?? null;
  const remainingArticles = filteredArticles.slice(1);
  const proAllHref = getProTeamHref('all', locale);

  return (
    <section data-testid="pro-sports-section" className="py-8 sm:py-10">
      {/* Section Header */}
      <header className="border-t-2 border-[var(--accent-rule)] border-b border-b-[var(--border-hairline)] py-5 mb-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-blue)]">
          {headingSub}
        </p>
        <div className="mt-1.5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-serif text-[30px] sm:text-[38px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
              {headingTitle}
            </h1>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--text-secondary)] max-w-2xl">
              {deskDescription}
            </p>
          </div>
          <span className="font-mono text-[11.5px] text-[var(--text-muted)] shrink-0">
            {isZh
              ? `${filteredArticles.length} 篇报道`
              : `${filteredArticles.length} ${filteredArticles.length === 1 ? 'dispatch' : 'dispatches'}`}
          </span>
        </div>
      </header>

      {/* Clean Single-Row Team Filter Bar inside Pro Sports Section */}
      <nav
        aria-label={isZh ? '职业体育球队筛选' : 'Pro Sports teams'}
        data-testid="pro-sports-team-nav"
        className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[var(--border-hairline)] pb-3"
      >
        <a
          href={proAllHref}
          onClick={(e) => onNavigate(proAllHref, e)}
          aria-current={!activeTeam ? 'page' : undefined}
          className={`relative pb-1.5 text-[14px] transition-colors whitespace-nowrap ${
            !activeTeam
              ? 'font-semibold text-[var(--accent-blue)] after:absolute after:inset-x-0 after:-bottom-[13px] after:h-[2px] after:bg-[var(--accent-blue)]'
              : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          {t.allTeams}
        </a>
        {PRO_TEAMS_CONFIG.map((team) => {
          const teamHref = getProTeamHref(team.id, locale);
          const selected = activeTeam?.id === team.id;
          return (
            <a
              key={team.id}
              href={teamHref}
              onClick={(e) => onNavigate(teamHref, e)}
              aria-current={selected ? 'page' : undefined}
              className={`relative pb-1.5 text-[14px] transition-colors whitespace-nowrap ${
                selected
                  ? 'font-semibold text-[var(--accent-blue)] after:absolute after:inset-x-0 after:-bottom-[13px] after:h-[2px] after:bg-[var(--accent-blue)]'
                  : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isZh ? team.nameZh : team.nameEn}
            </a>
          );
        })}
      </nav>

      {/* Single-Article Featured Gallery Showcase (e.g. Vancouver Rise FC) */}
      {leadArticle && remainingArticles.length === 0 && (
        <div data-testid="pro-single-showcase" className="space-y-8">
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
                {leadArticle.seriesLabel ?? leadArticle.categoryLabel}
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
              <div className="pt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11.5px] text-[var(--text-muted)]">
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

          {/* Real Gallery Frames Showcase (never duplicate cards) */}
          {leadArticle.galleryFrames && leadArticle.galleryFrames.length > 1 && (
            <div className="border-t border-[var(--border-hairline)] pt-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)] mb-4">
                {isZh
                  ? `图集实景预览（共 ${leadArticle.galleryFrames.length} 帧）`
                  : `Matchday Frames (${leadArticle.galleryFrames.length} frames)`}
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

      {/* Multi-Article Lead + Editorial Grid */}
      {leadArticle && remainingArticles.length > 0 && (
        <div className="space-y-10">
          <article className="grid grid-cols-1 gap-7 lg:grid-cols-12 items-center border-b border-[var(--border-hairline)] pb-9">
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
                {getProTeamById(leadArticle.teamId)?.[isZh ? 'nameZh' : 'nameEn'] ??
                  leadArticle.categoryLabel}
                {leadArticle.venue ? ` · ${leadArticle.venue}` : ''}
              </p>
              <h2 className="font-serif text-[25px] sm:text-[30px] font-bold leading-[1.18] tracking-[-0.015em] text-[var(--text-primary)]">
                <a
                  href={getArticleCanonicalPath(leadArticle, locale)}
                  onClick={(e) => onSelectArticle(leadArticle, e)}
                  className="hover:text-[var(--accent-blue)] transition-colors"
                >
                  {leadArticle.headline}
                </a>
              </h2>
              <p className="text-[14.5px] leading-[1.62] text-[var(--text-secondary)]">
                {leadArticle.deck}
              </p>
              <p className="font-mono text-[11.5px] text-[var(--text-muted)]">
                <a
                  href={getAuthorHref(leadArticle.author, locale)}
                  onClick={(e) => onNavigate(getAuthorHref(leadArticle.author, locale), e)}
                  className="text-[var(--text-primary)] hover:text-[var(--accent-blue)] hover:underline underline-offset-2"
                >
                  {leadArticle.author}
                </a>
                {' · '}
                {formatVancouverDate(leadArticle.eventDate ?? leadArticle.publishedAt, locale) ??
                  t.archiveDateFallback}
                {' · '}
                {formatPhotoCountLabel(getArticlePhotoCount(leadArticle), locale)}
              </p>
            </div>
          </article>

          <div
            data-testid="pro-articles-grid"
            className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {remainingArticles.map((article) => {
              const articleHref = getArticleCanonicalPath(article, locale);
              const authorHref = getAuthorHref(article.author, locale);
              const teamMeta = getProTeamById(article.teamId);
              const dateLabel = formatVancouverDate(
                article.eventDate ?? article.publishedAt,
                locale,
              );
              const photoCount = getArticlePhotoCount(article);

              return (
                <article
                  key={article.id}
                  data-team-id={article.teamId}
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
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 32vw"
                      className="transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </a>

                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--accent-blue)]">
                    {teamMeta ? (isZh ? teamMeta.nameZh : teamMeta.nameEn) : article.categoryLabel}
                    {article.seriesLabel ? ` · ${article.seriesLabel}` : ''}
                  </p>

                  <h3 className="mt-1.5 font-serif text-[19px] font-bold leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)]">
                    <a
                      href={articleHref}
                      onClick={(e) => onSelectArticle(article, e)}
                      className="hover:text-[var(--accent-blue)] transition-colors"
                    >
                      {article.headline}
                    </a>
                  </h3>

                  <p className="mt-2 text-[13.5px] leading-[1.58] text-[var(--text-secondary)] line-clamp-3">
                    {article.deck}
                  </p>

                  <div className="mt-auto pt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[var(--text-muted)]">
                    <a
                      href={authorHref}
                      onClick={(e) => onNavigate(authorHref, e)}
                      className="text-[var(--text-primary)] hover:text-[var(--accent-blue)] hover:underline underline-offset-2"
                    >
                      {article.author}
                    </a>
                    <span>·</span>
                    <span>{dateLabel ?? t.archiveDateFallback}</span>
                    <span>·</span>
                    <span>{formatPhotoCountLabel(photoCount, locale)}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
