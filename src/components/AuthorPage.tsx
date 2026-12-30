import React, { useEffect, useState } from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import type { Article, PosterEdition } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import { formatVancouverDate } from '../utils/editorialLogic';
import { buildContactHref } from '../config/siteConfig';
import {
  getArticleCanonicalPath,
  getAuthorHref,
  getLocalizedPath,
  getPosterCanonicalPath,
  type AuthorProfile,
} from '../utils/router';
import { EditorialImage } from './EditorialImage';

const ARTICLES_PAGE_SIZE = 12;

interface AuthorPageProps {
  author: AuthorProfile;
  onNavigate: (href: string, event?: React.MouseEvent) => void;
  onSelectArticle: (article: Article, event?: React.MouseEvent) => void;
  onSelectPoster: (poster: PosterEdition, event?: React.MouseEvent) => void;
}

export const AuthorPage: React.FC<AuthorPageProps> = ({
  author,
  onNavigate,
  onSelectArticle,
  onSelectPoster,
}) => {
  const { locale, t } = useLocale();
  const isZh = locale === 'zh';
  const [visibleCount, setVisibleCount] = useState(ARTICLES_PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(ARTICLES_PAGE_SIZE);
  }, [author.slug]);

  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://pgpavisualnewsroom.netlify.app';
  const authorCanonicalUrl = `${origin}${getAuthorHref(author.name, locale)}`;
  const verifyAuthorHref = buildContactHref({
    topic: 'media-verification',
    url: authorCanonicalUrl,
    locale,
  });

  const featuredWorks =
    author.articles.length > 6
      ? author.articles.filter((a) => a.isSelectedCoverage).slice(0, 3)
      : [];
  const visibleArticles = author.articles.slice(0, visibleCount);
  const hasMoreArticles = visibleCount < author.articles.length;

  const summaryParts = isZh
    ? [
        author.photographyCount > 0 ? `${author.photographyCount} 篇现场摄影` : null,
        author.reportingCount > 0 ? `${author.reportingCount} 篇战报 / 视频剪辑` : null,
        author.posterCount > 0 ? `${author.posterCount} 幅 STORMFRAME 海报` : null,
      ].filter(Boolean)
    : [
        author.photographyCount > 0
          ? `${author.photographyCount} ${author.photographyCount === 1 ? 'photography dispatch' : 'photography dispatches'}`
          : null,
        author.reportingCount > 0
          ? `${author.reportingCount} ${author.reportingCount === 1 ? 'report / video edit' : 'reports / video edits'}`
          : null,
        author.posterCount > 0
          ? `${author.posterCount} STORMFRAME ${author.posterCount === 1 ? 'poster' : 'posters'}`
          : null,
      ].filter(Boolean);

  const renderArticleCard = (article: Article, showRoleTag = false) => {
    const href = getArticleCanonicalPath(article, locale);
    const dateLabel = formatVancouverDate(article.eventDate ?? article.publishedAt, locale);
    const isNonPhotoRole =
      Array.isArray(article.photographers) && !article.photographers.includes(author.name);

    return (
      <article key={article.id} className="flex flex-col border-b border-[var(--rule-subtle)] pb-6">
        <a
          href={href}
          onClick={(e) => onSelectArticle(article, e)}
          className="group block overflow-hidden bg-[var(--bg-image-placeholder)] mb-3.5"
        >
          <EditorialImage
            src={article.imageUrl}
            alt={article.imageAlt}
            aspect="16/9"
            sizes="(max-width: 768px) 100vw, 33vw"
            className="group-hover:scale-[1.015] transition-transform duration-500"
          />
        </a>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--accent-text)] mb-1">
          <span>{article.categoryLabel}</span>
          {showRoleTag && isNonPhotoRole && (
            <span className="border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--text-primary)]">
              {isZh ? '报道与视频剪辑' : 'Reporting & Video'}
            </span>
          )}
        </div>
        <h3 className="font-serif text-[19px] font-bold leading-[1.22] text-[var(--text-primary)] mb-2">
          <a
            href={href}
            onClick={(e) => onSelectArticle(article, e)}
            className="hover:text-[var(--accent-text)] transition-colors"
          >
            {article.headline}
          </a>
        </h3>
        <p className="text-[13.5px] leading-[1.55] text-[var(--text-secondary)] line-clamp-3 mb-3">
          {article.deck}
        </p>
        <div className="mt-auto font-mono text-[11px] text-[var(--text-muted)]">
          {dateLabel ? (
            <time dateTime={article.eventDate ?? article.publishedAt}>{dateLabel}</time>
          ) : (
            t.archiveDateFallback
          )}
          {article.venue ? ` · ${article.venue}` : ''}
        </div>
      </article>
    );
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mb-6">
        <a
          href={getLocalizedPath('/about', locale)}
          onClick={(e) => onNavigate(getLocalizedPath('/about', locale), e)}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isZh ? '全部创作者名录' : 'All Contributors'}</span>
        </a>
      </div>

      <header className="border-b-2 border-[var(--rule-strong)] pb-6 mb-10 max-w-[920px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
          {isZh ? 'PGPA 视觉新闻社创作者档案' : 'PGPA Visual Newsroom Contributor'}
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="font-serif text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
            {author.name}
          </h1>
          <a
            href={verifyAuthorHref}
            onClick={(e) => onNavigate(verifyAuthorHref, e)}
            className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-[var(--accent-text)] hover:underline underline-offset-4"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isZh ? '署名核验 / 联系编辑部' : 'Verify Credit / Contact Desk'}</span>
          </a>
        </div>
        <p className="mt-3 font-mono text-[12px] text-[var(--text-muted)]">
          {summaryParts.join(' · ')}
        </p>
      </header>

      {featuredWorks.length > 0 && (
        <section className="mb-12" aria-label={isZh ? '精选代表作' : 'Featured Work'}>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--rule-strong)] pb-2.5 mb-7">
            <h2 className="font-serif text-[22px] font-bold text-[var(--text-primary)]">
              {isZh ? '精选代表作' : 'Selected Highlights'}
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
              {isZh ? `共 ${featuredWorks.length} 篇` : `${featuredWorks.length} Highlights`}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10">
            {featuredWorks.map((article) => renderArticleCard(article, true))}
          </div>
        </section>
      )}

      {author.articles.length > 0 && (
        <section className="mb-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--rule-strong)] pb-2.5 mb-7">
            <h2 className="font-serif text-[22px] font-bold text-[var(--text-primary)]">
              {isZh ? '全部已发布报道与图集' : 'All Published Dispatches'}
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
              {isZh
                ? `显示 ${visibleArticles.length} / ${author.articles.length} 篇`
                : `Showing ${visibleArticles.length} of ${author.articles.length}`}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {visibleArticles.map((article) => renderArticleCard(article, true))}
          </div>
          {hasMoreArticles && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + ARTICLES_PAGE_SIZE)}
                data-testid="author-show-more"
                className="border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
              >
                {isZh
                  ? `加载更多（剩余 ${author.articles.length - visibleCount} 篇）`
                  : `Show more (${author.articles.length - visibleCount} remaining)`}
              </button>
            </div>
          )}
        </section>
      )}

      {author.posters.length > 0 && (
        <section>
          <h2 className="font-serif text-[22px] font-bold text-[var(--text-primary)] border-b border-[var(--rule-strong)] pb-2.5 mb-7">
            {isZh ? 'STORMFRAME 海报作品' : 'STORMFRAME Poster Editions'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {author.posters.map((poster) => {
              const href = getPosterCanonicalPath(poster, locale);
              return (
                <article
                  key={poster.id}
                  className="flex flex-col border-b border-[var(--rule-subtle)] pb-5"
                >
                  <a
                    href={href}
                    onClick={(e) => onSelectPoster(poster, e)}
                    className="group block overflow-hidden bg-[var(--bg-image-placeholder)] aspect-[4/5] mb-3"
                  >
                    <EditorialImage
                      src={poster.imageUrl}
                      alt={poster.imageAlt}
                      fit="contain"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="w-full h-full group-hover:scale-[1.015] transition-transform duration-500"
                    />
                  </a>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent-text)] mb-1">
                    {poster.editionCode} · {poster.year}
                  </p>
                  <h3 className="font-serif text-[18px] font-bold text-[var(--text-primary)] mb-1">
                    <a
                      href={href}
                      onClick={(e) => onSelectPoster(poster, e)}
                      className="hover:text-[var(--accent-text)] transition-colors"
                    >
                      {poster.title}
                    </a>
                  </h3>
                  <p className="text-[13px] text-[var(--text-secondary)]">{poster.subtitle}</p>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
