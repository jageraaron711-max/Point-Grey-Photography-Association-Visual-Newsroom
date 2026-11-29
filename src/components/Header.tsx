import { useState, useRef, useEffect } from 'react';
import { Globe, Menu, MessageSquare, Monitor, Moon, Search, Sun, X } from 'lucide-react';
import type {
  CampusSubSection,
  NavSectionId,
  NavSectionMeta,
  SportsSubSection,
  ThemeMode,
  WeeklyReportItem,
} from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';

const CLUB_LOGO_PATH = '/assets/aistudio/a0a0e36ec5be61919b44205f78b6c9c8_a31b2e26.png';

interface HeaderProps {
  sections: NavSectionMeta[];
  weeklyReports: WeeklyReportItem[];
  activeSection: NavSectionId | 'front-page';
  activeSportsSub: SportsSubSection;
  activeCampusSub: CampusSubSection;
  searchQuery: string;
  themeMode: ThemeMode;
  onCycleThemeMode: () => void;
  onSelectSection: (section: NavSectionId | 'front-page') => void;
  onSelectSportsSub: (sub: SportsSubSection, navigateToSports?: boolean) => void;
  onSelectCampusSub: (sub: CampusSubSection, navigateToCampus?: boolean) => void;
  onSelectWeeklyReport: (report: WeeklyReportItem) => void;
  onSearchChange: (query: string) => void;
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
  themeMode,
  onCycleThemeMode,
  onSelectSection,
  onSelectSportsSub,
  onSelectCampusSub,
  onSelectWeeklyReport,
  onSearchChange,
  onOpenAssistant,
  onOpenSubscribe,
}: HeaderProps) {
  const { locale, toggleLocale, t } = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const handleSectionClick = (section: NavSectionId | 'front-page') => {
    onSelectSection(section);
    setMobileMenuOpen(false);
  };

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
      {/* Primary Sticky Header with Official PG Logo, High-Contrast Bodoni Masthead & System/Manual Dark Toggle */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-1.5 px-3 sm:gap-5 sm:px-6 lg:px-8">
          {/* Left: Mobile Drawer Button + Official Logo & High-Contrast Masthead Wordmark */}
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? t.closeMenuAria : t.openMenuAria}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-[2px] text-[var(--accent-blue)] hover:bg-[var(--bg-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--accent-blue)] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleSectionClick('front-page')}
              aria-label={t.frontPageAria}
              className="group inline-flex min-w-0 items-center gap-1.5 sm:gap-3 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
            >
              <img
                src={CLUB_LOGO_PATH}
                alt={t.emblemAlt}
                className="h-7 w-7 sm:h-10 sm:w-10 rounded-full object-contain shrink-0"
              />
              <span className="font-masthead flex items-baseline gap-1 sm:gap-1.5 text-[13px] sm:text-[22px] font-extrabold tracking-[0.02em] sm:tracking-[0.04em] leading-none">
                <span className="text-[var(--accent-blue)]">PGPA</span>
                <span className="text-[var(--text-primary)]">
                  <span className="hidden sm:inline">VISUAL </span>NEWSROOM
                </span>
              </span>
            </button>
          </div>

          {/* Center: Clean 5-Section Navigation */}
          <nav
            aria-label={t.primarySectionsAria}
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {sections.map((section) => {
              const isActive = activeSection === section.id && !searchQuery.trim();
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleSectionClick(section.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-5 text-[13px] font-medium tracking-[0.02em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] ${
                    isActive
                      ? 'text-[var(--accent-blue)] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[var(--accent-rule)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--accent-blue)]'
                  }`}
                >
                  {section.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Ask Desk + EN/中文 Switch + Theme Mode Toggle + Subscribe CTA */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenAssistant}
              aria-label={t.askDeskAria}
              title={t.askDeskTitle}
              className="inline-flex h-7 w-7 sm:h-8 sm:w-auto items-center justify-center gap-1.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-0 sm:px-2.5 text-[11px] font-semibold text-[var(--accent-blue)] transition-colors hover:border-[var(--accent-blue)] hover:bg-[var(--bg-subtle)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            >
              <MessageSquare className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline">{t.askDesk}</span>
            </button>

            <button
              type="button"
              data-testid="locale-toggle"
              onClick={toggleLocale}
              aria-label={t.languageSwitchAria}
              title={t.languageSwitchTitle}
              className="inline-flex h-7 min-w-[28px] sm:h-8 sm:min-w-0 items-center justify-center gap-1 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-1.5 sm:px-2.5 text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            >
              <Globe className="hidden sm:inline h-3.5 w-3.5 shrink-0 text-[var(--accent-blue)]" strokeWidth={1.75} aria-hidden="true" />
              <span className="sm:hidden">{locale === 'en' ? '中' : 'EN'}</span>
              <span className="hidden sm:inline">{t.languageSwitchLabel}</span>
            </button>

            <button
              type="button"
              onClick={onCycleThemeMode}
              aria-label={themeLabel}
              title={themeLabel}
              className="inline-flex h-7 w-7 sm:h-8 sm:w-auto items-center justify-center gap-1.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-0 sm:px-2.5 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            >
              {themeMode === 'system' ? (
                <Monitor className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              ) : themeMode === 'light' ? (
                <Sun className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              )}
              <span className="hidden xl:inline">{themeShortText}</span>
            </button>

            <button
              type="button"
              onClick={onOpenSubscribe}
              className="rounded-[2px] bg-[var(--accent-button-bg)] px-2 py-1.5 sm:px-3.5 sm:py-2 text-[10.5px] sm:text-xs font-semibold tracking-[0.02em] sm:tracking-[0.03em] text-[var(--accent-button-text)] transition-colors duration-150 hover:bg-[var(--accent-button-hover)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            >
              {t.subscribe}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label={t.mobileSectionsAria}
            className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() => handleSectionClick('front-page')}
                className={`py-3 text-left text-sm font-medium ${
                  activeSection === 'front-page'
                    ? 'text-[var(--accent-blue)]'
                    : 'text-[var(--text-primary)]'
                }`}
              >
                {t.frontPage}
              </button>
              {sections.map((section) => (
                <div key={section.id} className="py-2.5">
                  <button
                    type="button"
                    onClick={() => handleSectionClick(section.id)}
                    className={`w-full py-1 text-left text-sm font-medium ${
                      activeSection === section.id
                        ? 'text-[var(--accent-blue)]'
                        : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {section.label}
                  </button>
                  {section.id === 'sports' && (
                    <div className="mt-1.5 flex items-center gap-4 pl-3 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectSportsSub('pro-sports', true);
                          setMobileMenuOpen(false);
                        }}
                        className={
                          activeSportsSub === 'pro-sports'
                            ? 'font-semibold text-[var(--accent-blue)] underline underline-offset-4'
                            : 'text-[var(--text-muted)]'
                        }
                      >
                        {t.proSports}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectSportsSub('ubc-thunderbirds', true);
                          setMobileMenuOpen(false);
                        }}
                        className={
                          activeSportsSub === 'ubc-thunderbirds'
                            ? 'font-semibold text-[var(--accent-blue)] underline underline-offset-4'
                            : 'text-[var(--text-muted)]'
                        }
                      >
                        {t.ubcThunderbirds}
                      </button>
                    </div>
                  )}
                  {section.id === 'campus-life' && (
                    <div className="mt-1.5 flex items-center gap-4 pl-3 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCampusSub('campus-sports', true);
                          setMobileMenuOpen(false);
                        }}
                        className={
                          activeCampusSub === 'campus-sports'
                            ? 'font-semibold text-[var(--accent-blue)] underline underline-offset-4'
                            : 'text-[var(--text-muted)]'
                        }
                      >
                        {t.campusSports}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCampusSub('campus-events', true);
                          setMobileMenuOpen(false);
                        }}
                        className={
                          activeCampusSub === 'campus-events'
                            ? 'font-semibold text-[var(--accent-blue)] underline underline-offset-4'
                            : 'text-[var(--text-muted)]'
                        }
                      >
                        {t.campusEvents}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Scrolling 0.5x-Speed Weekly Match Reports Bar with Retained Search */}
      <div
        role="region"
        aria-label={t.weeklyReportsAria}
        className="overflow-x-clip border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
      >
        <div className="mx-auto flex h-10 max-w-[1360px] items-center justify-between gap-3 px-3 sm:gap-4 sm:px-6 lg:px-8">
          <div className="relative flex min-w-0 flex-1 items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--accent-blue)] whitespace-nowrap shrink-0">
              {t.weeklyReportsLabel}
            </span>
            <span className="h-3.5 w-px bg-[var(--border-strong)] shrink-0" aria-hidden="true" />

            <div className="pg-ticker-viewport relative min-w-0 flex-1 overflow-hidden">
              <div className="pg-ticker-track items-center">
                {[0, 1].map((loopIdx) => (
                  <div
                    key={loopIdx}
                    aria-hidden={loopIdx === 1 ? 'true' : undefined}
                    className="flex shrink-0 items-center"
                  >
                    {weeklyReports.map((report) => (
                      <button
                        key={`${loopIdx}-${report.id}`}
                        type="button"
                        tabIndex={loopIdx === 1 ? -1 : 0}
                        onClick={() => onSelectWeeklyReport(report)}
                        className="group inline-flex shrink-0 items-center gap-6 pr-6 text-xs text-[var(--text-secondary)] hover:text-[var(--accent-blue)] cursor-pointer"
                      >
                        <span className="whitespace-nowrap group-hover:underline underline-offset-4">
                          {report.summary}
                        </span>
                        <span
                          className="h-1 w-1 rounded-full bg-[var(--border-strong)] shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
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
          </div>

          {/* Retained Inline Search Control */}
          <div className="flex items-center shrink-0 border-l border-[var(--border-strong)] pl-3">
            {searchOpen || searchQuery ? (
              <div className="flex items-center gap-1.5">
                <label htmlFor="editorial-search-input" className="sr-only">
                  {t.searchDispatchesAria}
                </label>
                <Search className="h-3.5 w-3.5 text-[var(--accent-blue)] shrink-0" aria-hidden="true" />
                <input
                  id="editorial-search-input"
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-28 sm:w-44 bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    setSearchOpen(false);
                  }}
                  aria-label={t.clearSearchAria}
                  className="inline-flex h-6 w-6 items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent-blue)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label={t.searchDispatchesAria}
                className="inline-flex items-center gap-1.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-blue)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
              >
                <Search className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span className="hidden sm:inline">{t.searchLabel}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
