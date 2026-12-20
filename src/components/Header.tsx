import React, { useState, useRef, useEffect } from 'react';
import {
  Bookmark,
  ChevronDown,
  ChevronUp,
  Globe,
  Menu,
  MessageSquare,
  Monitor,
  Moon,
  Pause,
  Play,
  Search,
  Sun,
  X,
} from 'lucide-react';
import type {
  CampusSubSection,
  NavSectionId,
  NavSectionMeta,
  SportsSubSection,
  ThemeMode,
  WeeklyReportItem,
} from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import { ARTICLES } from '../data/articles';
import {
  buildSearchHref,
  getArticleCanonicalPath,
  getLocalizedPath,
  getSectionHref,
} from '../utils/router';

const CLUB_LOGO_PATH = '/assets/aistudio/a0a0e36ec5be61919b44205f78b6c9c8_a31b2e26.png';

// Feature flags: keep unverified backend controls hidden from primary UI until live verification passes
export const ENABLE_ASK_DESK = false;
export const ENABLE_EMAIL_ALERTS = false;

interface HeaderProps {
  sections: NavSectionMeta[];
  weeklyReports: WeeklyReportItem[];
  activeSection:
    | NavSectionId
    | 'front-page'
    | 'selected-coverage'
    | 'search'
    | 'saved'
    | 'author'
    | 'not-found';
  activeSportsSub: SportsSubSection;
  activeCampusSub: CampusSubSection;
  searchQuery: string;
  savedCount: number;
  themeMode: ThemeMode;
  onCycleThemeMode: () => void;
  onToggleLocale?: () => void;
  onNavigate: (href: string, event?: React.MouseEvent) => void;
  onSelectWeeklyReport: (report: WeeklyReportItem, event?: React.MouseEvent) => void;
  onSearchSubmit: (query: string) => void;
  onOpenAssistant: () => void;
  onOpenSubscribe: () => void;
}

export function Header({
  sections,
  weeklyReports,
  activeSection,
  activeSportsSub,
  activeCampusSub,
  searchQuery,
  savedCount,
  themeMode,
  onCycleThemeMode,
  onToggleLocale,
  onNavigate,
  onSelectWeeklyReport,
  onSearchSubmit,
  onOpenAssistant,
  onOpenSubscribe,
}: HeaderProps) {
  const { locale, toggleLocale, t } = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [draftQuery, setDraftQuery] = useState(searchQuery);
  const [briefsPaused, setBriefsPaused] = useState(false);
  const [briefsHidden, setBriefsHidden] = useState(false);
  const mobileSearchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraftQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    if (mobileSearchOpen) {
      mobileSearchRef.current?.focus();
    }
  }, [mobileSearchOpen]);

  const handleLinkClick = (href: string, event: React.MouseEvent) => {
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
    onNavigate(href, event);
  };

  const handleSearchFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setMobileSearchOpen(false);
    setMobileMenuOpen(false);
    onSearchSubmit(draftQuery);
  };

  const handleLocaleClick = () => {
    if (onToggleLocale) {
      onToggleLocale();
    } else {
      toggleLocale();
    }
  };

  const homeHref = getLocalizedPath('/', locale);
  const selectedCoverageHref = getLocalizedPath('/selected-coverage', locale);
  const savedHref = getLocalizedPath('/saved', locale);
  const searchBaseHref = buildSearchHref({}, locale);

  const themeLabel =
    themeMode === 'system'
      ? t.themeAutoAria
      : themeMode === 'light'
        ? t.themeLightAria
        : t.themeDarkAria;

  const themeShortText =
    themeMode === 'system' ? t.themeAuto : themeMode === 'light' ? t.themeLight : t.themeDark;

  return (
    <div className="bg-[var(--bg-canvas)]">
      {/* Skip to Main Content Link for Keyboard Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[var(--accent-button-bg)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:outline-none"
      >
        {t.skipToContent}
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        {/* Top Row: Clean, Zero-Overlap Masthead Bar (320px through 1440px+, including 768px tablet) */}
        <div className="mx-auto flex h-14 sm:h-16 max-w-[1360px] items-center justify-between gap-2 px-2.5 sm:px-6 lg:px-8">
          {/* Left: Mobile/Tablet Menu Button + Brand Mark */}
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setMobileSearchOpen(false);
              }}
              aria-label={mobileMenuOpen ? t.closeMenuAria : t.openMenuAria}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] text-[var(--accent-blue)] hover:bg-[var(--bg-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--accent-blue)] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>

            <a
              href={homeHref}
              onClick={(e) => handleLinkClick(homeHref, e)}
              aria-label={t.frontPageAria}
              data-testid="site-brand-link"
              className="group inline-flex min-w-0 items-center gap-2 sm:gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
            >
              <img
                src={CLUB_LOGO_PATH}
                alt={t.emblemAlt}
                width={40}
                height={40}
                className="h-8 w-8 sm:h-10 sm:w-10 rounded-full object-contain shrink-0"
              />
              <span className="font-masthead flex items-baseline gap-1.5 text-[18px] sm:text-[21px] lg:text-[23px] font-extrabold tracking-[0.03em] leading-none">
                <span className="text-[var(--accent-blue)]">PGPA</span>
                <span className="hidden sm:inline text-[var(--text-primary)]">
                  VISUAL NEWSROOM
                </span>
              </span>
            </a>
          </div>

          {/* Right Utilities: Search + Language + Theme (Zero overlap at 768px; expandable search on < lg) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Desktop Inline Search in Primary Header (>= 1024px) */}
            <form
              onSubmit={handleSearchFormSubmit}
              role="search"
              aria-label={t.searchDispatchesAria}
              className="hidden lg:flex items-center border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 h-9 focus-within:border-[var(--accent-blue)]"
            >
              <Search className="h-3.5 w-3.5 text-[var(--text-muted)] shrink-0 mr-2" aria-hidden="true" />
              <label htmlFor="header-desktop-search" className="sr-only">
                {t.searchDispatchesAria}
              </label>
              <input
                id="header-desktop-search"
                data-testid="header-search-input"
                type="search"
                value={draftQuery}
                onChange={(e) => setDraftQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-44 xl:w-56 bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              {draftQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setDraftQuery('');
                    if (activeSection === 'search') {
                      onSearchSubmit('');
                    }
                  }}
                  aria-label={t.clearSearchAria}
                  className="p-0.5 text-[var(--text-muted)] hover:text-[var(--accent-blue)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </form>

            {/* Mobile & Tablet Search Button (320px through 1023px, >= 44x44 touch target) */}
            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen((prev) => !prev);
                setMobileMenuOpen(false);
              }}
              aria-label={t.searchDispatchesAria}
              aria-expanded={mobileSearchOpen}
              data-testid="mobile-search-toggle"
              className="inline-flex h-11 w-11 lg:hidden items-center justify-center rounded-[2px] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-blue)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            >
              <Search className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>

            {ENABLE_ASK_DESK && (
              <button
                type="button"
                onClick={onOpenAssistant}
                aria-label={t.askDeskAria}
                title={t.askDeskTitle}
                className="hidden sm:inline-flex h-9 items-center justify-center gap-1.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-xs font-semibold text-[var(--accent-blue)] transition-colors hover:border-[var(--accent-blue)] hover:bg-[var(--bg-subtle)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquare className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{t.askDesk}</span>
              </button>
            )}

            {/* Language Switch (44x44 touch target on mobile) */}
            <button
              type="button"
              data-testid="locale-toggle"
              onClick={handleLocaleClick}
              aria-label={t.languageSwitchAria}
              title={t.languageSwitchTitle}
              className="inline-flex h-11 min-w-[44px] sm:h-9 sm:min-w-0 items-center justify-center gap-1.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            >
              <Globe
                className="hidden sm:inline h-3.5 w-3.5 shrink-0 text-[var(--accent-blue)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="sm:hidden">{locale === 'en' ? '中文' : 'EN'}</span>
              <span className="hidden sm:inline">{t.languageSwitchLabel}</span>
            </button>

            {/* Theme Mode Toggle (hidden on < 640px; lives in mobile drawer) */}
            <button
              type="button"
              onClick={onCycleThemeMode}
              aria-label={themeLabel}
              title={themeLabel}
              data-testid="theme-toggle"
              className="hidden sm:inline-flex h-9 items-center justify-center gap-1.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            >
              {themeMode === 'system' ? (
                <Monitor className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              ) : themeMode === 'light' ? (
                <Sun className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              )}
              <span className="hidden lg:inline">{themeShortText}</span>
            </button>

            {ENABLE_EMAIL_ALERTS && (
              <button
                type="button"
                onClick={onOpenSubscribe}
                className="hidden sm:inline-flex h-9 items-center rounded-[2px] bg-[var(--accent-button-bg)] px-3.5 text-xs font-semibold tracking-[0.03em] text-[var(--accent-button-text)] transition-colors hover:bg-[var(--accent-button-hover)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.subscribe}
              </button>
            )}
          </div>
        </div>

        {/* Desktop Broadsheet Navigation Bar (7 Primary Sections + Selected Coverage & Saved) */}
        <div className="hidden lg:block border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
          <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 lg:px-8">
            <nav
              aria-label={t.primarySectionsAria}
              className="flex items-center gap-6 xl:gap-8"
            >
              {sections.map((section) => {
                const href = getSectionHref(section.id, locale);
                const isActive = activeSection === section.id;
                return (
                  <a
                    key={section.id}
                    href={href}
                    onClick={(e) => handleLinkClick(href, e)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-3 text-[13px] font-medium tracking-[0.02em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] ${
                      isActive
                        ? 'text-[var(--accent-blue)] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[var(--accent-rule)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--accent-blue)]'
                    }`}
                  >
                    {section.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-5 text-[12px] font-mono">
              <a
                href={selectedCoverageHref}
                onClick={(e) => handleLinkClick(selectedCoverageHref, e)}
                aria-current={activeSection === 'selected-coverage' ? 'page' : undefined}
                className={`py-3 transition-colors whitespace-nowrap ${
                  activeSection === 'selected-coverage'
                    ? 'text-[var(--accent-blue)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--accent-blue)]'
                }`}
              >
                {t.selectedCoverage}
              </a>
              <a
                href={savedHref}
                onClick={(e) => handleLinkClick(savedHref, e)}
                aria-current={activeSection === 'saved' ? 'page' : undefined}
                className={`inline-flex items-center gap-1 py-3 transition-colors whitespace-nowrap ${
                  activeSection === 'saved'
                    ? 'text-[var(--accent-blue)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--accent-blue)]'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{t.footerSaved(savedCount)}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Expandable Search Panel (< 1024px) */}
        {mobileSearchOpen && (
          <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 sm:px-6 py-3 lg:hidden">
            <form
              onSubmit={handleSearchFormSubmit}
              role="search"
              aria-label={t.searchDispatchesAria}
              className="mx-auto flex max-w-2xl items-center gap-2"
            >
              <label htmlFor="header-mobile-search" className="sr-only">
                {t.searchDispatchesAria}
              </label>
              <input
                id="header-mobile-search"
                ref={mobileSearchRef}
                type="search"
                value={draftQuery}
                onChange={(e) => setDraftQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="h-11 min-w-0 flex-1 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 px-4 bg-[var(--accent-button-bg)] text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
              >
                {t.searchLabel}
              </button>
            </form>
          </div>
        )}

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label={t.mobileSectionsAria}
            className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 sm:px-6 py-3 lg:hidden max-h-[80vh] overflow-y-auto"
          >
            <div className="flex flex-col divide-y divide-[var(--border-hairline)]">
              <a
                href={homeHref}
                onClick={(e) => handleLinkClick(homeHref, e)}
                className={`py-3 text-sm font-medium ${
                  activeSection === 'front-page'
                    ? 'text-[var(--accent-blue)]'
                    : 'text-[var(--text-primary)]'
                }`}
              >
                {t.frontPage}
              </a>

              {sections.map((section) => {
                const href = getSectionHref(section.id, locale);
                const proSportsHref = getLocalizedPath('/sports?division=pro-sports', locale);
                const ubcHref = getLocalizedPath('/sports?division=ubc-thunderbirds', locale);
                const campusSportsHref = getLocalizedPath('/campus?division=campus-sports', locale);
                const campusEventsHref = getLocalizedPath('/campus?division=campus-events', locale);
                return (
                  <div key={section.id} className="py-2.5">
                    <a
                      href={href}
                      onClick={(e) => handleLinkClick(href, e)}
                      className={`block py-1 text-sm font-medium ${
                        activeSection === section.id
                          ? 'text-[var(--accent-blue)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {section.label}
                    </a>
                    {section.id === 'sports' && (
                      <div className="mt-1.5 flex items-center gap-4 pl-3 text-xs">
                        <a
                          href={proSportsHref}
                          onClick={(e) => handleLinkClick(proSportsHref, e)}
                          className={
                            activeSportsSub === 'pro-sports' && activeSection === 'sports'
                              ? 'font-semibold text-[var(--accent-blue)] underline underline-offset-4'
                              : 'text-[var(--text-muted)] hover:text-[var(--accent-blue)]'
                          }
                        >
                          {t.proSports}
                        </a>
                        <a
                          href={ubcHref}
                          onClick={(e) => handleLinkClick(ubcHref, e)}
                          className={
                            activeSportsSub === 'ubc-thunderbirds' && activeSection === 'sports'
                              ? 'font-semibold text-[var(--accent-blue)] underline underline-offset-4'
                              : 'text-[var(--text-muted)] hover:text-[var(--accent-blue)]'
                          }
                        >
                          {t.ubcThunderbirds}
                        </a>
                      </div>
                    )}
                    {section.id === 'campus-life' && (
                      <div className="mt-1.5 flex items-center gap-4 pl-3 text-xs">
                        <a
                          href={campusSportsHref}
                          onClick={(e) => handleLinkClick(campusSportsHref, e)}
                          className={
                            activeCampusSub === 'campus-sports' && activeSection === 'campus-life'
                              ? 'font-semibold text-[var(--accent-blue)] underline underline-offset-4'
                              : 'text-[var(--text-muted)] hover:text-[var(--accent-blue)]'
                          }
                        >
                          {t.campusSports}
                        </a>
                        <a
                          href={campusEventsHref}
                          onClick={(e) => handleLinkClick(campusEventsHref, e)}
                          className={
                            activeCampusSub === 'campus-events' && activeSection === 'campus-life'
                              ? 'font-semibold text-[var(--accent-blue)] underline underline-offset-4'
                              : 'text-[var(--text-muted)] hover:text-[var(--accent-blue)]'
                          }
                        >
                          {t.campusEvents}
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}

              <a
                href={selectedCoverageHref}
                onClick={(e) => handleLinkClick(selectedCoverageHref, e)}
                className={`py-3 text-sm font-medium ${
                  activeSection === 'selected-coverage'
                    ? 'text-[var(--accent-blue)]'
                    : 'text-[var(--text-primary)]'
                }`}
              >
                {t.selectedCoverage}
              </a>

              <a
                href={searchBaseHref}
                onClick={(e) => handleLinkClick(searchBaseHref, e)}
                className="py-3 text-sm font-medium text-[var(--text-primary)]"
              >
                {t.searchLabel}
              </a>

              <div className="py-3 space-y-1">
                <a
                  href={savedHref}
                  onClick={(e) => handleLinkClick(savedHref, e)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)]"
                >
                  <Bookmark className="h-4 w-4 text-[var(--accent-blue)]" aria-hidden="true" />
                  <span>{t.footerSaved(savedCount)}</span>
                </a>
                <p className="text-[11px] text-[var(--text-muted)]">{t.savedLocalNote}</p>
              </div>

              <div className="py-3 flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  {themeShortText}
                </span>
                <button
                  type="button"
                  onClick={onCycleThemeMode}
                  aria-label={themeLabel}
                  className="inline-flex h-10 items-center gap-2 border border-[var(--border-strong)] px-3 text-xs font-medium text-[var(--text-primary)] cursor-pointer"
                >
                  {themeMode === 'system' ? (
                    <Monitor className="h-4 w-4" aria-hidden="true" />
                  ) : themeMode === 'light' ? (
                    <Sun className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Moon className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{themeShortText}</span>
                </button>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Compact, Pausable & Collapsible Recent Briefs Strip (Hidden on Mobile < 640px) */}
      <div
        role="region"
        aria-label={t.weeklyReportsAria}
        className="hidden sm:block overflow-x-clip border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
      >
        <div className="mx-auto flex min-h-9 max-w-[1360px] items-center justify-between gap-3 px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--accent-blue)] whitespace-nowrap shrink-0">
              {t.weeklyReportsLabel}
            </span>
            <span className="h-3.5 w-px bg-[var(--border-strong)] shrink-0" aria-hidden="true" />

            {!briefsHidden ? (
              <div className="pg-ticker-viewport relative min-w-0 flex-1 overflow-hidden">
                <div
                  className="pg-ticker-track items-center"
                  style={briefsPaused ? { animationPlayState: 'paused' } : undefined}
                >
                  {[0, 1].map((loopIdx) => (
                    <div
                      key={loopIdx}
                      aria-hidden={loopIdx === 1 ? 'true' : undefined}
                      className="flex shrink-0 items-center"
                    >
                      {weeklyReports.map((report) => {
                        const matchedArticle = report.articleId
                          ? ARTICLES.find((a) => a.id === report.articleId)
                          : undefined;
                        const href = report.scrollToFolio
                          ? getLocalizedPath('/posters', locale)
                          : matchedArticle
                            ? getArticleCanonicalPath(matchedArticle, locale)
                            : getLocalizedPath('/latest', locale);
                        return (
                          <a
                            key={`${loopIdx}-${report.id}`}
                            href={href}
                            tabIndex={loopIdx === 1 ? -1 : 0}
                            onClick={(e) => onSelectWeeklyReport(report, e)}
                            className="group inline-flex shrink-0 items-center gap-5 pr-5 text-xs text-[var(--text-secondary)] hover:text-[var(--accent-blue)]"
                          >
                            <span className="whitespace-nowrap group-hover:underline underline-offset-4">
                              {report.summary}
                            </span>
                            <span
                              className="h-1 w-1 rounded-full bg-[var(--border-strong)] shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        );
                      })}
                    </div>
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[var(--bg-subtle)] to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[var(--bg-subtle)] via-[var(--bg-subtle)]/85 to-transparent"
                />
              </div>
            ) : (
              <p className="text-xs text-[var(--text-muted)] truncate">
                {t.brandTagline}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0 border-l border-[var(--border-strong)] pl-3 font-mono text-[10.5px]">
            {!briefsHidden && (
              <button
                type="button"
                onClick={() => setBriefsPaused((p) => !p)}
                aria-pressed={briefsPaused}
                className="inline-flex items-center gap-1 py-1 text-[var(--text-muted)] hover:text-[var(--accent-blue)] cursor-pointer"
              >
                {briefsPaused ? (
                  <Play className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                )}
                <span>{briefsPaused ? t.resumeBriefs : t.pauseBriefs}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setBriefsHidden((h) => !h)}
              aria-expanded={!briefsHidden}
              className="inline-flex items-center gap-1 py-1 text-[var(--text-muted)] hover:text-[var(--accent-blue)] cursor-pointer"
            >
              {briefsHidden ? (
                <ChevronDown className="h-3 w-3" aria-hidden="true" />
              ) : (
                <ChevronUp className="h-3 w-3" aria-hidden="true" />
              )}
              <span>{briefsHidden ? t.showBriefs : t.hideBriefs}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
