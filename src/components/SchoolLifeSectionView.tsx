import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Article, SchoolLifeCategoryId } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import {
  formatPhotoCountLabel,
  getSchoolBySlug,
} from '../config/sections';
import {
  formatEditorialKicker,
  getActiveSchoolLifeSchools,
  getAvailableSchoolLifeCategories,
  getSchoolLifeArticles,
} from '../utils/vssaaLogic';
import { getArticlePhotoCount } from '../utils/frontPageLayout';
import { formatVancouverDate } from '../utils/editorialLogic';
import {
  getArticleCanonicalPath,
  getAuthorHref,
  getContributeHref,
  getSchoolLifeSchoolHref,
  getVssaaSchoolHref,
} from '../utils/router';
import { EditorialImage } from './EditorialImage';

interface SchoolLifeSectionViewProps {
  articles: Article[];
  schoolSlug?: string;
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
  schoolSlug,
  activeCategory,
  onSelectArticle,
  onNavigate,
}: SchoolLifeSectionViewProps) {
  const { locale, t } = useLocale();
  const isZh = locale === 'zh';

  const activeSchools = useMemo(() => {
    const allConfigured = getActiveSchoolLifeSchools(articles);
    return allConfigured.filter(
      (school) =>
        school.slug === schoolSlug || getSchoolLifeArticles(articles, 'all', school.slug).length > 0,
    );
  }, [articles, schoolSlug]);
  const currentSchool = schoolSlug ? getSchoolBySlug(schoolSlug) : undefined;

  const availableCategories = useMemo(
    () => getAvailableSchoolLifeCategories(articles, schoolSlug),
    [articles, schoolSlug],
  );

  const filteredArticles = useMemo(
    () => getSchoolLifeArticles(articles, activeCategory, schoolSlug),
    [articles, activeCategory, schoolSlug],
  );

  const leadArticle = filteredArticles[0] ?? null;
  const remainingArticles = filteredArticles.slice(1);
  const schoolLifeAllHref = getSchoolLifeSchoolHref(undefined, locale);
  const vssaaHref = getVssaaSchoolHref(schoolSlug, locale);
  const contributeHref = getContributeHref(locale);

  return (
    <section data-testid="school-life-section" className="py-8 sm:py-10">
      <header className="border-t-2 border-[var(--accent-rule)] border-b border-b-[var(--border-hairline)] py-5 mb-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-blue)]">
          {currentSchool ? (
            <>
              <a
                href={schoolLifeAllHref}
                onClick={(e) => onNavigate(schoolLifeAllHref, e)}
                className="hover:underline underline-offset-4"
              >
                {isZh ? '校园生活' : 'SCHOOL LIFE'}
              </a>
              <span className="text-[var(--border-strong)]" aria-hidden="true">
                /
              </span>
              <span>{isZh ? currentSchool.nameZh : currentSchool.nameEn}</span>
            </>
          ) : (
            <span>
              {isZh
                ? '温哥华中学 · 学生社区与文化纪实'
                : 'VANCOUVER SECONDARY SCHOOLS · COMMUNITY & CULTURE'}
            </span>
          )}
        </div>

        <div className="mt-1.5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h1 className="font-serif text-[30px] sm:text-[38px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
              {currentSchool
                ? isZh
                  ? `${currentSchool.nameZh} · 校园生活`
                  : currentSchool.nameEn
                : isZh
                  ? '校园生活'
                  : 'School Life'}
            </h1>
            <p className="mt-2.5 text-[15px] leading-[1.62] text-[var(--text-secondary)]">
              {currentSchool
                ? isZh
                  ? `PGPA 视觉新闻社学生摄影师记录的 ${currentSchool.nameZh} 学生社团、校园活动、集会演出与日常纪实摄影。`
                  : `Independent PGPA student photography and stories documenting clubs, school events and student life at ${currentSchool.nameEn}.`
                : isZh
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

      {/* Primary School Navigation Row (All Schools | Point Grey | Magee) */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-[var(--border-hairline)] pb-3">
        <nav
          aria-label={isZh ? '校园生活学校导航' : 'School Life school navigation'}
          data-testid="school-life-school-nav"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          <a
            href={schoolLifeAllHref}
            onClick={(e) => onNavigate(schoolLifeAllHref, e)}
            aria-current={!schoolSlug ? 'page' : undefined}
            className={`pb-1 text-[14.5px] transition-colors whitespace-nowrap border-b-2 ${
              !schoolSlug
                ? 'font-semibold text-[var(--accent-blue)] border-[var(--accent-blue)]'
                : 'font-medium text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]'
            }`}
          >
            {isZh ? '全部学校' : 'All Schools'}
          </a>

          {activeSchools.map((school) => {
            const href = getSchoolLifeSchoolHref(school.slug, locale);
            const active = schoolSlug === school.slug;
            return (
              <a
                key={school.slug}
                href={href}
                onClick={(e) => onNavigate(href, e)}
                aria-current={active ? 'page' : undefined}
                data-testid={`school-life-school-link-${school.slug}`}
                className={`pb-1 text-[14.5px] transition-colors whitespace-nowrap border-b-2 ${
                  active
                    ? 'font-semibold text-[var(--accent-blue)] border-[var(--accent-blue)]'
                    : 'font-medium text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]'
                }`}
              >
                {isZh ? school.shortNameZh : school.shortNameEn}
              </a>
            );
          })}
        </nav>

        <a
          href={vssaaHref}
          onClick={(e) => onNavigate(vssaaHref, e)}
          className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4 whitespace-nowrap"
        >
          <span>
            {currentSchool
              ? isZh
                ? `查看 ${currentSchool.shortNameZh} VSSAA 赛事`
                : `Browse ${currentSchool.shortNameEn} VSSAA Sports`
              : isZh
                ? '查看 VSSAA 中学体育赛事'
                : 'Browse VSSAA High School Sports'}
          </span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Secondary Category Filter Strip (Only rendered when active school scope has real published categories) */}
      {availableCategories.length > 0 && (
        <nav
          aria-label={isZh ? '校园生活分类' : 'School Life categories'}
          data-testid="school-life-category-nav"
          className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12px]"
        >
          <a
            href={getSchoolLifeSchoolHref(schoolSlug, locale, 'all')}
            onClick={(e) =>
              onNavigate(getSchoolLifeSchoolHref(schoolSlug, locale, 'all'), e, {
                replace: true,
                preserveScroll: true,
              })
            }
            aria-current={activeCategory === 'all' ? 'page' : undefined}
            className={`transition-colors whitespace-nowrap ${
              activeCategory === 'all'
                ? 'font-semibold text-[var(--accent-blue)] underline underline-offset-4'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isZh ? '全部分类' : 'All Topics'}
          </a>

          {availableCategories.map((cat) => {
            const href = getSchoolLifeSchoolHref(schoolSlug, locale, cat.id);
            const active = activeCategory === cat.id;
            return (
              <a
                key={cat.id}
                href={href}
                onClick={(e) =>
                  onNavigate(href, e, { replace: true, preserveScroll: true })
                }
                aria-current={active ? 'page' : undefined}
                className={`transition-colors whitespace-nowrap ${
                  active
                    ? 'font-semibold text-[var(--accent-blue)] underline underline-offset-4'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isZh ? cat.labelZh : cat.labelEn}
              </a>
            );
          })}
        </nav>
      )}

      {/* Empty State (e.g. Magee Secondary awaiting first uploaded School Life dispatches) */}
      {filteredArticles.length === 0 ? (
        <div
          data-testid="school-life-empty-state"
          className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-6 py-12 sm:py-16 text-center"
        >
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-blue)]">
            {currentSchool
              ? isZh
                ? `${currentSchool.nameZh} · 校园生活筹备中`
                : `${currentSchool.nameEn.toUpperCase()} · COVERAGE COMING SOON`
              : isZh
                ? '校园生活筹备中'
                : 'COVERAGE COMING SOON'}
          </p>
          <h2 className="mt-2 font-serif text-[24px] sm:text-[28px] font-bold text-[var(--text-primary)]">
            {currentSchool
              ? isZh
                ? `${currentSchool.shortNameZh} 校园生活报道即将上线`
                : `${currentSchool.shortNameEn} School Life coverage coming soon`
              : isZh
                ? '暂无符合当前条件的校园生活报道'
                : 'No School Life dispatches available yet'}
          </h2>
          <p className="mt-3 mx-auto max-w-xl text-[14.5px] leading-[1.65] text-[var(--text-secondary)]">
            {currentSchool
              ? isZh
                ? `PGPA 视觉新闻社正在整理并上传 ${currentSchool.nameZh} 的学生社团与校园活动影像报道。敬请稍后查看，或浏览全部已发布的校园生活内容。`
                : `PGPA Visual Newsroom is preparing our first student life and campus photography dispatches for ${currentSchool.nameEn}. Check back shortly or browse published coverage from other schools.`
              : isZh
                ? '请重置筛选条件以查看全部已发布的温哥华中学校园生活报道。'
                : 'Reset your active filters to browse all published Vancouver secondary school life dispatches.'}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={schoolLifeAllHref}
              onClick={(e) => onNavigate(schoolLifeAllHref, e)}
              className="inline-flex h-10 items-center justify-center bg-[var(--accent-button-bg)] px-5 text-xs font-semibold text-white hover:bg-[var(--accent-button-hover)] transition-colors"
            >
              {isZh ? '查看全部校园生活' : 'Browse All School Life'}
            </a>
            <a
              href={contributeHref}
              onClick={(e) => onNavigate(contributeHref, e)}
              className="inline-flex h-10 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors"
            >
              {isZh ? '加入报道你的学校' : 'Cover Your School'}
            </a>
          </div>
        </div>
      ) : (
        /* Lead + Grid */
        leadArticle && (
          <div className="space-y-10">
            <article className="grid grid-cols-1 gap-7 lg:grid-cols-12 items-center border-b border-[var(--border-hairline)] pb-9">
              <a
                href={getArticleCanonicalPath(leadArticle, locale)}
                onClick={(e) => onSelectArticle(leadArticle, e)}
                className="group lg:col-span-7 block overflow-hidden bg-[var(--bg-image-placeholder)]"
              >
                <EditorialImage
                  src={leadArticle.imageUrl}
                  alt={leadArticle.imageAlt}
                  aspect="16/9"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  priority
                  className="transition-transform duration-500 group-hover:scale-[1.015]"
                />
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
        )
      )}
    </section>
  );
}
