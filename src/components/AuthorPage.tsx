import React from 'react';
import { ArrowLeft } from 'lucide-react';
import type { Article, PosterEdition } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import { formatVancouverDate } from '../utils/editorialLogic';
import {
  getArticleCanonicalPath,
  getLocalizedPath,
  getPosterCanonicalPath,
  type AuthorProfile,
} from '../utils/router';
import { EditorialImage } from './EditorialImage';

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

  return (
    <div className="py-10 sm:py-14">
      <div className="mb-6">
        <a
          href={getLocalizedPath('/about', locale)}
          onClick={(e) => onNavigate(getLocalizedPath('/about', locale), e)}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isZh ? '全部创作者名录' : 'All Contributors'}</span>
        </a>
      </div>

      <header className="border-b-2 border-[var(--rule-strong)] pb-6 mb-10 max-w-[920px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
          {isZh ? 'PGPA 视觉新闻社创作者档案' : 'PGPA Visual Newsroom Contributor'}
        </p>
        <h1 className="font-serif text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
          {author.name}
        </h1>
        <p className="mt-3 font-mono text-[12px] text-[var(--text-muted)]">
          {isZh
            ? [
                author.articleCount > 0 ? `${author.articleCount} 篇已发布报道` : null,
                author.posterCount > 0 ? `${author.posterCount} 幅 STORMFRAME 海报` : null,
              ]
                .filter(Boolean)
                .join(' · ')
            : [
                author.articleCount > 0
                  ? `${author.articleCount} published ${author.articleCount === 1 ? 'dispatch' : 'dispatches'}`
                  : null,
                author.posterCount > 0
                  ? `${author.posterCount} STORMFRAME ${author.posterCount === 1 ? 'poster' : 'posters'}`
                  : null,
              ]
                .filter(Boolean)
                .join(' · ')}
        </p>
      </header>

      {author.articles.length > 0 && (
        <section className="mb-14">
          <h2 className="font-serif text-[22px] font-bold text-[var(--text-primary)] border-b border-[var(--rule-strong)] pb-2.5 mb-7">
            {isZh ? '已发布报道与图集' : 'Published Dispatches'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {author.articles.map((article) => {
              const href = getArticleCanonicalPath(article, locale);
              const dateLabel = formatVancouverDate(article.eventDate ?? article.publishedAt, locale);
              return (
                <article key={article.id} className="flex flex-col border-b border-[var(--rule-subtle)] pb-6">
                  <a
                    href={href}
                    onClick={(e) => onSelectArticle(article, e)}
                    className="group block overflow-hidden bg-[var(--bg-image-placeholder)] aspect-[16/10] mb-3.5"
                  >
                    <EditorialImage
                      src={article.imageUrl}
                      alt={article.imageAlt}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="w-full h-full object-cover group-hover:scale-[1.015] transition-transform duration-500"
                    />
                  </a>
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--accent-text)] mb-1">
                    {article.categoryLabel}
                  </p>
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
            })}
          </div>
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
                <article key={poster.id} className="flex flex-col border-b border-[var(--rule-subtle)] pb-5">
                  <a
                    href={href}
                    onClick={(e) => onSelectPoster(poster, e)}
                    className="group block overflow-hidden bg-[var(--bg-image-placeholder)] aspect-[4/5] mb-3"
                  >
                    <EditorialImage
                      src={poster.imageUrl}
                      alt={poster.imageAlt}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="w-full h-full object-contain group-hover:scale-[1.015] transition-transform duration-500"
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
