import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Article, SchoolLifeCategoryId } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import {
  formatPhotoCountLabel,
  formatViewPhotosCta,
} from '../config/sections';
import {
  formatEditorialKicker,
  getAvailableSchoolLifeCategories,
  getSchoolLifeArticles,
} from '../utils/vssaaLogic';
import { getArticlePhotoCount } from '../utils/frontPageLayout';
import { formatVancouverDate } from '../utils/editorialLogic';
import {
  getArticleCanonicalPath,
  getAuthorHref,
  getSchoolLifeHref,
  getVssaaSchoolHref,
} from '../utils/router';
import { EditorialImage } from './EditorialImage';

interface SchoolLifeSectionViewProps {
  articles: Article[];
  activeCategory: SchoolLifeCategoryId | 'all';
  onSelectArticle: (article: Article, event?: React.MouseEvent) => void;
  onNavigate: (
    href: string,
    event?: React.MouseEvent,
    options?: { replace?: boolean; preserveScroll?: boolean },
  ) => void;
}

export function SchoolLifeSectionView({
  articles,
  activeCategory,
  onSelectArticle,
  onNavigate,
}: SchoolLifeSectionViewProps) {
  const { locale, t } = useLocale();
  const isZh = locale === 'zh';

  const availableCategories = useMemo(
    () => getAvailableSchoolLifeCategories(articles),
    [articles],
  );

  const filteredArticles = useMemo(
    () => getSchoolLifeArticles(articles, activeCategory),
    [articles, activeCategory],
  );

  const leadArticle = filteredArticles[0] ?? null;
  const remainingArticles = filteredArticles.slice(1);
  const vssaaHref = getVssaaSchoolHref(undefined, locale);

  return (
    <section data-testid="school-life-section" className="py-8 sm:py-10">
      <header className="border-t-2 border-[var(--accent-rule)] border-b border-b-[var(--border-hairline)] py-5 mb-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-blue)]">
          {isZh ? '温哥华中学 · 学生社区与文化纪实' : 'VANCOUVER SECONDARY SCHOOLS · COMMUNITY & CULTURE'}
        </p>
        <div className="mt-1.5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h1 className="font-serif text-[30px] sm:text-[38px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
              {isZh ? '校园生活' : 'School Life'}
            </h1>
            <p className="mt-2.5 text-[15px] leading-[1.62] text-[var(--text-secondary)]">
              {isZh
                ? '记录温哥华各中学学生生活、校园活动、学生社团与创意摄影社区的影像与纪实报道。'
                : 'Photography and stories documenting student life, school events, clubs and creative communities across Vancouver secondary schools.'}
            </p>
          </div>
          <span className="font-mono text-[11.5px] text-[var(--text-muted)] shrink-0">
            {isZh
              ? `${filteredArticles.length} 篇报道`
              : `${filteredArticles.length} ${filteredArticles.length === 1 ? 'dispatch' : 'dispatches'}`}
          </span>
        </div>
      </header>

      {/* Single Clean Category Navigation (Only displays categories with real published coverage) */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-3">
        <nav
          aria-label={isZh ? '校园生活分类' : 'School Life categories'}
          data-testid="school-life-category-nav"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          <a
            href={getSchoolLifeHref('all', locale)}
            onClick={(e) =>
              onNavigate(getSchoolLifeHref('all', locale), e, {
                replace: true,
                preserveScroll: true,
              })
            }
            aria-current={activeCategory === 'all' ? 'page' : undefined}
            className={`relative pb-1.5 text-[14px] transition-colors whitespace-nowrap ${
              activeCategory === 'all'
                ? 'font-semibold text-[var(--accent-blue)] after:absolute after:inset-x-0 after:-bottom-[13px] after:h-[2px] after:bg-[var(--accent-blue)]'
                : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isZh ? '全部校园生活' : 'All School Life'}
          </a>

          {availableCategories.map((cat) => {
            const href = getSchoolLifeHref(cat.id, locale);
            const active = activeCategory === cat.id;
            return (
              <a
                key={cat.id}
                href={href}
                onClick={(e) =>
                  onNavigate(href, e, { replace: true, preserveScroll: true })
                }
                aria-current={active ? 'page' : undefined}
                className={`relative pb-1.5 text-[14px] transition-colors whitespace-nowrap ${
                  active
                    ? 'font-semibold text-[var(--accent-blue)] after:absolute after:inset-x-0 after:-bottom-[13px] after:h-[2px] after:bg-[var(--accent-blue)]'
                    : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isZh ? cat.labelZh : cat.labelEn}
              </a>
            );
          })}
        </nav>

        <a
          href={vssaaHref}
          onClick={(e) => onNavigate(vssaaHref, e)}
          className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4 whitespace-nowrap"
        >
          <span>{isZh ? '查看 VSSAA 中学体育赛事' : 'Browse VSSAA High School Sports'}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Lead + Grid */}
      {leadArticle && (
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
              {(() => {
                const kicker = formatEditorialKicker(leadArticle, locale);
                return (
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-blue)]">
                    {kicker.primary}
                    {kicker.secondary ? ` · ${kicker.secondary}` : ''}
                  </p>
                );
              })()}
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

          {remainingArticles.length > 0 && (
            <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
              {remainingArticles.map((article) => {
                const href = getArticleCanonicalPath(article, locale);
                const authorHref = getAuthorHref(article.author, locale);
                const kicker = formatEditorialKicker(article, locale);
                const dateLabel = formatVancouverDate(
                  article.eventDate ?? article.publishedAt,
                  locale,
                );
                const photoCount = getArticlePhotoCount(article);

                return (
                  <article
                    key={article.id}
                    className="flex flex-col border-b border-[var(--border-hairline)] pb-6"
                  >
                    <a
                      href={href}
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
                      {kicker.primary}
                      {kicker.secondary ? ` · ${kicker.secondary}` : ''}
                    </p>

                    <h3 className="mt-1.5 font-serif text-[19px] font-bold leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)]">
                      <a
                        href={href}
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
          )}
        </div>
      )}
    </section>
  );
}
