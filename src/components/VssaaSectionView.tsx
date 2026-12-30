import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUp, ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import type {
  Article,
  VssaaAgeLevel,
  VssaaFilterState,
  VssaaGenderCategory,
} from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import {
  formatPhotoCountLabel,
  getSchoolBySlug,
  getVssaaSportById,
} from '../config/sections';
import {
  countActiveVssaaFilters,
  filterVssaaArticles,
  formatEditorialKicker,
  getActiveVssaaSchools,
  getArticleSchoolBadges,
  getAvailableVssaaFilters,
  getVssaaSchoolSportTabs,
} from '../utils/vssaaLogic';
import { getArticlePhotoCount } from '../utils/frontPageLayout';
import { formatVancouverDate } from '../utils/editorialLogic';
import {
  getArticleCanonicalPath,
  getAuthorHref,
  getContributeHref,
  getVssaaSchoolHref,
} from '../utils/router';
import { EditorialImage } from './EditorialImage';

interface VssaaSectionViewProps {
  articles: Article[];
  schoolSlug?: string;
  filters: VssaaFilterState;
  onSelectArticle: (article: Article, event?: React.MouseEvent) => void;
  onNavigate: (
    href: string,
    event?: React.MouseEvent,
    options?: { replace?: boolean; preserveScroll?: boolean },
  ) => void;
}

export function VssaaSectionView({
  articles,
  schoolSlug,
  filters,
  onSelectArticle,
  onNavigate,
}: VssaaSectionViewProps) {
  const { locale, t } = useLocale();
  const isZh = locale === 'zh';

  const activeFilterCount = countActiveVssaaFilters(filters);
  const hasSecondaryDropdownFilter = Boolean(
    filters.ageLevel || filters.genderCategory || filters.season || filters.photographer,
  );
  const [filtersOpen, setFiltersOpen] = useState(hasSecondaryDropdownFilter);
  const [visibleRemainingCount, setVisibleRemainingCount] = useState(15);

  useEffect(() => {
    setVisibleRemainingCount(15);
  }, [
    schoolSlug,
    filters.sport,
    filters.ageLevel,
    filters.genderCategory,
    filters.season,
    filters.photographer,
  ]);

  const activeSchools = useMemo(() => getActiveVssaaSchools(articles), [articles]);
  const currentSchool = schoolSlug ? getSchoolBySlug(schoolSlug) : undefined;
  const schoolSportTabs = useMemo(() => getVssaaSchoolSportTabs(schoolSlug), [schoolSlug]);
  const selectedSportConfig = filters.sport ? getVssaaSportById(filters.sport) : undefined;

  const availableFilters = useMemo(
    () => getAvailableVssaaFilters(articles, schoolSlug),
    [articles, schoolSlug],
  );

  const effectiveFilters: VssaaFilterState = useMemo(
    () => ({
      ...filters,
      ...(schoolSlug ? { schoolSlug } : {}),
    }),
    [filters, schoolSlug],
  );

  const filteredArticles = useMemo(
    () => filterVssaaArticles(articles, effectiveFilters),
    [articles, effectiveFilters],
  );

  const updateFilter = (patch: Partial<Omit<VssaaFilterState, 'schoolSlug'>>) => {
    const next: Omit<VssaaFilterState, 'schoolSlug'> = {
      sport: filters.sport,
      ageLevel: filters.ageLevel,
      genderCategory: filters.genderCategory,
      season: filters.season,
      photographer: filters.photographer,
      ...patch,
    };
    const href = getVssaaSchoolHref(schoolSlug, locale, next);
    onNavigate(href, undefined, { replace: true, preserveScroll: true });
  };

  const resetAllFilters = () => {
    const href = getVssaaSchoolHref(schoolSlug, locale);
    onNavigate(href, undefined, { replace: true, preserveScroll: true });
  };

  const leadArticle = filteredArticles[0] ?? null;
  const remainingArticles = filteredArticles.slice(1);
  const visibleRemainingArticles = remainingArticles.slice(0, visibleRemainingCount);
  const hasMoreRemaining = visibleRemainingCount < remainingArticles.length;
  const contributeHref = getContributeHref(locale);
  const vssaaAllHref = getVssaaSchoolHref(undefined, locale);

  const schoolPhotographers = useMemo(() => {
    if (!currentSchool) return [];
    const set = new Set<string>();
    for (const a of filteredArticles) {
      if (a.author) set.add(a.author);
      for (const p of a.photographers ?? []) {
        if (p) set.add(p);
      }
    }
    return Array.from(set);
  }, [currentSchool, filteredArticles]);

  const hasAnyFilterControl =
    availableFilters.sports.length > 0 ||
    availableFilters.ageLevels.length > 0 ||
    availableFilters.genders.length > 0 ||
    availableFilters.seasons.length > 1 ||
    availableFilters.photographers.length > 1;

  return (
    <section data-testid="vssaa-section" className="py-8 sm:py-10">
      {/* Header & Editorial Independence Note */}
      <header className="border-t-2 border-[var(--accent-rule)] pb-6 mb-6 border-b border-b-[var(--border-hairline)] pt-5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-blue)]">
          {currentSchool ? (
            <>
              <a
                href={vssaaAllHref}
                onClick={(e) => onNavigate(vssaaAllHref, e)}
                className="hover:underline underline-offset-4"
              >
                VSSAA
              </a>
              <span className="text-[var(--border-strong)]" aria-hidden="true">
                /
              </span>
              <span>{isZh ? currentSchool.nameZh : currentSchool.nameEn}</span>
            </>
          ) : (
            <span>{isZh ? '温哥华中学体育 · 独立报道' : 'VANCOUVER SECONDARY SCHOOL ATHLETICS'}</span>
          )}
        </div>

        <div className="mt-2 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h1 className="font-serif text-[30px] sm:text-[38px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
              {currentSchool
                ? isZh
                  ? `${currentSchool.nameZh} · VSSAA 赛事报道`
                  : currentSchool.nameEn
                : isZh
                  ? 'VSSAA — 温哥华中学体育'
                  : 'VSSAA — High School Sports'}
            </h1>
            <p className="mt-2.5 text-[15px] leading-[1.62] text-[var(--text-secondary)]">
              {currentSchool
                ? isZh
                  ? `PGPA 视觉新闻社收录的 ${currentSchool.nameZh} 校队比赛摄影与战报档案，涵盖多校对阵与学生摄影师署名作品。`
                  : `Independent PGPA photography and matchday dispatches featuring ${currentSchool.nameEn} athletics, match galleries and credited student photography.`
                : isZh
                  ? '由温哥华各地学生摄影师采编制作的独立中学体育摄影与赛场报道，记录温哥华中学体育联盟（VSSAA）各项赛事。'
                  : 'Independent photography and matchday reporting covering Vancouver secondary school athletics, produced by student photographers across the city.'}
            </p>
            <p className="mt-2 font-mono text-[11.5px] leading-relaxed text-[var(--text-muted)]">
              {isZh
                ? '独立声明：PGPA 视觉新闻社为独立学生摄影新闻出版物，并非 VSSAA、温哥华教育局（VSB）或任何学校的官方媒体机构。'
                : 'Editorial independence: PGPA Visual Newsroom provides independent youth-led coverage and is not the official media organization of VSSAA or any school district.'}
            </p>
          </div>

          <span className="font-mono text-[11.5px] text-[var(--text-muted)] shrink-0">
            {isZh
              ? `${filteredArticles.length} 篇赛事报道`
              : `${filteredArticles.length} ${filteredArticles.length === 1 ? 'dispatch' : 'dispatches'}`}
          </span>
        </div>

        {/* School Page Summary Strip (Sports + Photographers when viewing /vssaa/:school) */}
        {currentSchool && (availableFilters.sports.length > 0 || schoolPhotographers.length > 0) && (
          <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11.5px] text-[var(--text-muted)]">
            {availableFilters.sports.length > 0 && (
              <div>
                <span className="uppercase tracking-[0.08em] text-[var(--text-muted)] mr-2">
                  {isZh ? '已覆盖项目：' : 'Sports covered:'}
                </span>
                <span className="text-[var(--text-primary)]">
                  {availableFilters.sports
                    .map((s) => (isZh ? s.labelZh : s.labelEn))
                    .join(' · ')}
                </span>
              </div>
            )}
            {schoolPhotographers.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="uppercase tracking-[0.08em] text-[var(--text-muted)] mr-1">
                  {isZh ? '摄影师：' : 'Photographers:'}
                </span>
                {schoolPhotographers.map((name, idx) => {
                  const authorHref = getAuthorHref(name, locale);
                  return (
                    <React.Fragment key={name}>
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <a
                        href={authorHref}
                        onClick={(e) => onNavigate(authorHref, e)}
                        className="text-[var(--text-primary)] hover:text-[var(--accent-blue)] hover:underline underline-offset-4"
                      >
                        {name}
                      </a>
                    </React.Fragment>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </header>

      {/* Single Clean Text-Based School Navigation Row + Compact Filters Toggle */}
      <div
        className={`${
          schoolSportTabs.length > 0 ? 'mb-0' : 'mb-7'
        } flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-3`}
      >
        <nav
          aria-label={isZh ? '学校导航' : 'School coverage navigation'}
          data-testid="vssaa-school-nav"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          <a
            href={vssaaAllHref}
            onClick={(e) => onNavigate(vssaaAllHref, e)}
            aria-current={!schoolSlug ? 'page' : undefined}
            className={`relative pb-1.5 text-[14.5px] transition-colors whitespace-nowrap ${
              !schoolSlug
                ? 'font-semibold text-[var(--accent-blue)] after:absolute after:inset-x-0 after:-bottom-[13px] after:h-[2px] after:bg-[var(--accent-blue)]'
                : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isZh ? '全部学校' : 'All Schools'}
          </a>

          {activeSchools.map((school) => {
            const href = getVssaaSchoolHref(school.slug, locale);
            const active = schoolSlug === school.slug;
            return (
              <a
                key={school.slug}
                href={href}
                onClick={(e) => onNavigate(href, e)}
                aria-current={active ? 'page' : undefined}
                data-testid={`vssaa-school-link-${school.slug}`}
                className={`relative pb-1.5 text-[14.5px] transition-colors whitespace-nowrap ${
                  active
                    ? 'font-semibold text-[var(--accent-blue)] after:absolute after:inset-x-0 after:-bottom-[13px] after:h-[2px] after:bg-[var(--accent-blue)]'
                    : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isZh ? school.shortNameZh : school.shortNameEn}
              </a>
            );
          })}
        </nav>

        {/* Compact Filters Toggle */}
        {hasAnyFilterControl && (
          <div className="flex items-center gap-3">
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetAllFilters}
                data-testid="vssaa-reset-filters"
                className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[var(--text-muted)] hover:text-[var(--accent-blue)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isZh ? '重置筛选' : 'Reset'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setFiltersOpen((prev) => !prev)}
              aria-expanded={filtersOpen}
              aria-controls="vssaa-filters-panel"
              data-testid="vssaa-filters-toggle"
              className={`inline-flex h-9 items-center gap-1.5 border px-3 text-xs font-medium transition-colors cursor-pointer ${
                filtersOpen || activeFilterCount > 0
                  ? 'border-[var(--accent-blue)] bg-[var(--bg-subtle)] text-[var(--accent-blue)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-blue)]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {isZh ? '筛选' : 'Filters'}
                {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  filtersOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>

      {/* Contextual School Sport Sub-Bar (Point Grey: Soccer, Basketball, Volleyball; Magee: Swimming, Soccer, Basketball, Volleyball, Ice Hockey) */}
      {schoolSportTabs.length > 0 && currentSchool && (
        <div
          data-testid="vssaa-school-sports-bar"
          className="mb-7 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4"
        >
          <nav
            aria-label={
              isZh
                ? `${currentSchool.shortNameZh} 运动项目筛选`
                : `${currentSchool.shortNameEn} sports`
            }
            className="flex h-10 items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar"
          >
            {(() => {
              const allSportHref = getVssaaSchoolHref(schoolSlug, locale, {
                ageLevel: filters.ageLevel,
                genderCategory: filters.genderCategory,
                season: filters.season,
                photographer: filters.photographer,
              });
              const isAllActive = !filters.sport;
              return (
                <a
                  href={allSportHref}
                  onClick={(e) => {
                    e.preventDefault();
                    updateFilter({ sport: undefined });
                  }}
                  aria-current={isAllActive ? 'page' : undefined}
                  data-testid="vssaa-sport-tab-all"
                  className={`relative inline-flex h-full shrink-0 items-center text-[13px] whitespace-nowrap transition-colors ${
                    isAllActive
                      ? 'font-semibold text-[var(--accent-blue)] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[var(--accent-blue)]'
                      : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isZh ? '全部' : 'All'}
                </a>
              );
            })()}
            {schoolSportTabs.map((sport) => {
              const sportHref = getVssaaSchoolHref(schoolSlug, locale, {
                ...filters,
                sport: sport.id,
              });
              const isActive = filters.sport?.toLowerCase() === sport.id;
              return (
                <a
                  key={sport.id}
                  href={sportHref}
                  onClick={(e) => {
                    e.preventDefault();
                    updateFilter({ sport: sport.id });
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  data-testid={`vssaa-sport-tab-${sport.id}`}
                  className={`relative inline-flex h-full shrink-0 items-center text-[13px] whitespace-nowrap transition-colors ${
                    isActive
                      ? 'font-semibold text-[var(--accent-blue)] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[var(--accent-blue)]'
                      : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isZh ? sport.labelZh : sport.labelEn}
                </a>
              );
            })}
          </nav>
        </div>
      )}

      {/* Collapsible Multi-Dimensional Filter Panel (Only shows options with real published coverage) */}
      {filtersOpen && hasAnyFilterControl && (
        <div
          id="vssaa-filters-panel"
          data-testid="vssaa-filters-panel"
          className="mb-8 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 sm:p-5"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {availableFilters.sports.length > 0 && (
              <div>
                <label
                  htmlFor="vssaa-filter-sport"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
                >
                  {isZh ? '运动项目' : 'Sport'}
                </label>
                <select
                  id="vssaa-filter-sport"
                  value={filters.sport ?? ''}
                  onChange={(e) => updateFilter({ sport: e.target.value || undefined })}
                  className="h-9 w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
                >
                  <option value="">{isZh ? '全部项目' : 'All Sports'}</option>
                  {availableFilters.sports.map((sport) => (
                    <option key={sport.id} value={sport.id}>
                      {isZh ? sport.labelZh : sport.labelEn}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {availableFilters.ageLevels.length > 0 && (
              <div>
                <label
                  htmlFor="vssaa-filter-age"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
                >
                  {isZh ? '年龄组别' : 'Age Division'}
                </label>
                <select
                  id="vssaa-filter-age"
                  value={filters.ageLevel ?? ''}
                  onChange={(e) =>
                    updateFilter({
                      ageLevel: (e.target.value || undefined) as VssaaAgeLevel | undefined,
                    })
                  }
                  className="h-9 w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
                >
                  <option value="">{isZh ? '全部组别' : 'All Divisions'}</option>
                  {availableFilters.ageLevels.map((lvl) => (
                    <option key={lvl.id} value={lvl.id}>
                      {isZh ? lvl.labelZh : lvl.labelEn}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {availableFilters.genders.length > 0 && (
              <div>
                <label
                  htmlFor="vssaa-filter-gender"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
                >
                  {isZh ? '性别组别' : 'Category'}
                </label>
                <select
                  id="vssaa-filter-gender"
                  value={filters.genderCategory ?? ''}
                  onChange={(e) =>
                    updateFilter({
                      genderCategory: (e.target.value || undefined) as
                        | VssaaGenderCategory
                        | undefined,
                    })
                  }
                  className="h-9 w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
                >
                  <option value="">{isZh ? '全部类别' : 'All Categories'}</option>
                  {availableFilters.genders.map((g) => (
                    <option key={g.id} value={g.id}>
                      {isZh ? g.labelZh : g.labelEn}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {availableFilters.seasons.length > 0 && (
              <div>
                <label
                  htmlFor="vssaa-filter-season"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
                >
                  {isZh ? '赛季' : 'Season'}
                </label>
                <select
                  id="vssaa-filter-season"
                  value={filters.season ?? ''}
                  onChange={(e) => updateFilter({ season: e.target.value || undefined })}
                  className="h-9 w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
                >
                  <option value="">{isZh ? '全部赛季' : 'All Seasons'}</option>
                  {availableFilters.seasons.map((season) => (
                    <option key={season} value={season}>
                      {season}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {availableFilters.photographers.length > 0 && (
              <div>
                <label
                  htmlFor="vssaa-filter-photographer"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1.5"
                >
                  {isZh ? '摄影师' : 'Photographer'}
                </label>
                <select
                  id="vssaa-filter-photographer"
                  value={filters.photographer ?? ''}
                  onChange={(e) => updateFilter({ photographer: e.target.value || undefined })}
                  className="h-9 w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
                >
                  <option value="">{isZh ? '全部摄影师' : 'All Photographers'}</option>
                  {availableFilters.photographers.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Empty School State (e.g. Magee awaiting upcoming uploads) vs Empty Filter Match State */}
      {filteredArticles.length === 0 ? (
        activeFilterCount === 0 && currentSchool ? (
          <div
            data-testid="vssaa-school-empty-state"
            className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-6 py-14 text-center"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-blue)] mb-2">
              {isZh ? 'VSSAA · 即将上线' : 'VSSAA · COVERAGE COMING SOON'}
            </p>
            <p className="font-serif text-[22px] sm:text-[26px] font-bold text-[var(--text-primary)]">
              {isZh
                ? `${currentSchool.nameZh} 赛事报道即将上线`
                : `${currentSchool.nameEn} coverage is coming soon`}
            </p>
            <p className="mt-2.5 mx-auto max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {isZh
                ? `目前暂未发布 ${currentSchool.nameZh} 的比赛摄影与战报。新的校园体育图集将于上传整理后第一时间在此更新。`
                : `No matchday galleries have been published for ${currentSchool.nameEn} yet. Upcoming photography and game reports will appear here as soon as they are uploaded.`}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={vssaaAllHref}
                onClick={(e) => onNavigate(vssaaAllHref, e)}
                className="inline-flex h-10 items-center justify-center bg-[var(--accent-button-bg)] px-5 text-xs font-semibold text-white hover:bg-[var(--accent-button-hover)] transition-colors"
              >
                {isZh ? '查看全部 VSSAA 报道' : 'Browse All VSSAA Coverage'}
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
        ) : currentSchool && selectedSportConfig && !hasSecondaryDropdownFilter ? (
          <div
            data-testid="vssaa-sport-empty-state"
            className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-6 py-14 text-center"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-blue)] mb-2">
              {isZh
                ? `VSSAA · ${selectedSportConfig.labelZh} · 即将上线`
                : `VSSAA · ${selectedSportConfig.labelEn.toUpperCase()} · COMING SOON`}
            </p>
            <p className="font-serif text-[22px] sm:text-[26px] font-bold text-[var(--text-primary)]">
              {isZh
                ? `${currentSchool.nameZh} · ${selectedSportConfig.labelZh}报道即将上线`
                : `${currentSchool.nameEn} ${selectedSportConfig.labelEn} coverage is coming soon`}
            </p>
            <p className="mt-2.5 mx-auto max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {isZh
                ? `目前暂未发布 ${currentSchool.nameZh} 的${selectedSportConfig.labelZh}比赛摄影与战报，上传整理后将第一时间在此更新。`
                : `No ${selectedSportConfig.labelEn.toLowerCase()} dispatches have been published for ${currentSchool.nameEn} yet. Upcoming match galleries will appear here once uploaded.`}
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-6 bg-[var(--accent-button-bg)] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-button-hover)] transition-colors cursor-pointer"
            >
              {isZh
                ? `查看 ${currentSchool.shortNameZh} 全部报道`
                : `View All ${currentSchool.shortNameEn} Coverage`}
            </button>
          </div>
        ) : (
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-6 py-12 text-center">
            <p className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              {isZh ? '未找到符合当前筛选条件的 VSSAA 报道' : 'No VSSAA dispatches match these filters'}
            </p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {isZh
                ? '请重置筛选条件以查看全部已发布的温哥华中学体育摄影报道。'
                : 'Reset your active filters to browse all published Vancouver secondary school coverage.'}
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 bg-[var(--accent-button-bg)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-button-hover)] transition-colors cursor-pointer"
            >
              {isZh ? '重置所有筛选' : 'Reset Filters'}
            </button>
          </div>
        )
      ) : (
        <div className="space-y-10">
          {/* Featured Coverage Lead */}
          {leadArticle && (
            <article
              data-testid="vssaa-lead-article"
              className="grid grid-cols-1 gap-7 lg:grid-cols-12 items-center border-b border-[var(--border-hairline)] pb-9"
            >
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
                  fit={leadArticle.galleryFrames?.[0]?.orientation === 'portrait' ? 'contain' : 'cover'}
                  priority
                  className="transition-transform duration-500 group-hover:scale-[1.015]"
                />
              </a>

              <div className="lg:col-span-5 space-y-3">
                {(() => {
                  const kicker = formatEditorialKicker(leadArticle, locale);
                  const schoolBadges = getArticleSchoolBadges(leadArticle, articles, locale);
                  return (
                    <>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-blue)]">
                        {kicker.primary}
                        {kicker.secondary ? ` · ${kicker.secondary}` : ''}
                        {leadArticle.finalScore ? ` · ${leadArticle.finalScore}` : ''}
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

                      {schoolBadges.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11.5px] text-[var(--text-muted)]">
                          {schoolBadges.map((s, idx) => (
                            <React.Fragment key={s.slug}>
                              {idx > 0 && (
                                <span aria-hidden="true">
                                  {leadArticle.contentType === 'match-report' || leadArticle.finalScore
                                    ? 'vs.'
                                    : '&'}
                                </span>
                              )}
                              {s.hasDedicatedPage ? (
                                <a
                                  href={getVssaaSchoolHref(s.slug, locale)}
                                  onClick={(e) => onNavigate(getVssaaSchoolHref(s.slug, locale), e)}
                                  className="text-[var(--text-primary)] hover:text-[var(--accent-blue)] hover:underline underline-offset-4"
                                >
                                  {s.shortLabel}
                                </a>
                              ) : (
                                <span>{s.shortLabel}</span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      )}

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
                    </>
                  );
                })()}
              </div>
            </article>
          )}

          {/* Latest Matchday Coverage & Archive Grid */}
          {remainingArticles.length > 0 && (
            <div>
              <div className="mb-5 flex items-baseline justify-between">
                <h2 className="font-serif text-[21px] font-bold text-[var(--text-primary)]">
                  {currentSchool
                    ? isZh
                      ? '赛事图集与报道档案'
                      : 'Matchday Coverage Archive'
                    : isZh
                      ? '近期中学赛事报道'
                      : 'Latest Matchday Coverage'}
                </h2>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {isZh
                    ? `共 ${remainingArticles.length} 篇`
                    : `${remainingArticles.length} ${remainingArticles.length === 1 ? 'report' : 'reports'}`}
                </span>
              </div>

              <div
                data-testid="vssaa-articles-grid"
                className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3"
              >
                {visibleRemainingArticles.map((article) => {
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
                      data-vssaa-article-id={article.id}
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
                          fit={article.galleryFrames?.[0]?.orientation === 'portrait' ? 'contain' : 'cover'}
                          className="transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </a>

                      <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--accent-blue)]">
                        {kicker.primary}
                        {kicker.secondary ? ` · ${kicker.secondary}` : ''}
                        {article.finalScore ? ` · ${article.finalScore}` : ''}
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

              {(hasMoreRemaining || remainingArticles.length > 15) && (
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {isZh
                      ? `已显示 ${visibleRemainingArticles.length} / ${remainingArticles.length} 篇报道`
                      : `Showing ${visibleRemainingArticles.length} of ${remainingArticles.length} reports`}
                  </span>
                  <div className="flex items-center gap-3">
                    {hasMoreRemaining && (
                      <button
                        type="button"
                        data-testid="vssaa-show-more"
                        onClick={() => setVisibleRemainingCount((prev) => prev + 15)}
                        className="inline-flex h-9 items-center justify-center rounded-[2px] border border-[var(--accent-blue)] px-4 text-xs font-semibold text-[var(--accent-blue)] transition-colors hover:bg-[var(--accent-button-bg)] hover:text-[var(--accent-button-text)] cursor-pointer"
                      >
                        {isZh ? '加载更多报道' : 'Show more'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className="inline-flex h-9 items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-blue)] cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isZh ? '回到顶部' : 'Back to top'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Single-Article Showcase Frames when a school has 1 deep gallery (e.g. Magee Secondary) */}
          {leadArticle &&
            remainingArticles.length === 0 &&
            leadArticle.galleryFrames &&
            leadArticle.galleryFrames.length > 1 && (
              <div className="border-t border-[var(--border-hairline)] pt-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)] mb-4">
                  {isZh
                    ? `赛事精选图集（共 ${leadArticle.galleryFrames.length} 帧）`
                    : `Matchday Gallery Frames (${leadArticle.galleryFrames.length} frames)`}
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
                      </figure>
                    );
                  })}
                </div>
              </div>
            )}
        </div>
      )}

      {/* Student Photographer Recruitment Callout */}
      <aside
        data-testid="vssaa-contribute-callout"
        className="mt-12 border-t-2 border-[var(--accent-rule)] bg-[var(--bg-surface)] border-x border-b border-[var(--border-hairline)] p-6 sm:p-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
      >
        <div className="max-w-2xl space-y-1.5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-blue)]">
            {isZh ? 'PGPA 学生摄影师网络' : 'PGPA Student Photographer Network'}
          </p>
          <h2 className="font-serif text-[22px] font-bold text-[var(--text-primary)]">
            {isZh
              ? '用镜头记录你的学校与温哥华中学体育'
              : 'Represent Your School on the Sidelines'}
          </h2>
          <p className="text-[14px] leading-[1.6] text-[var(--text-secondary)]">
            {isZh
              ? '欢迎温哥华各中学的学生摄影师、校园记者与图片编辑加入 PGPA，以完整个人署名发表高质量赛事与校园报道。'
              : 'PGPA welcomes student photographers, reporters and photo editors across Vancouver secondary schools to cover varsity fixtures and publish with full credits.'}
          </p>
        </div>

        <a
          href={contributeHref}
          onClick={(e) => onNavigate(contributeHref, e)}
          data-testid="vssaa-cover-your-school-cta"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 bg-[var(--accent-button-bg)] px-5 text-xs font-semibold tracking-[0.04em] text-white hover:bg-[var(--accent-button-hover)] transition-colors"
        >
          <span>{isZh ? '加入报道你的学校' : 'Cover Your School'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </aside>
    </section>
  );
}
