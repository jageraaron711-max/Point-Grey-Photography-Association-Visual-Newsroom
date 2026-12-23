import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  ChevronDown,
  ExternalLink,
  Globe,
  Menu,
  Monitor,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import type {
  CampusSubSection,
  NavSectionId,
  NavSectionMeta,
  ThemeMode,
  UbcSportConfig,
} from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import {
  PRO_TEAMS_CONFIG,
  SUPPORTER_FEATURES_CONFIG,
  VANCOUVER_SOUTHSIDERS_WEBSITE,
} from '../config/sections';
import {
  buildSearchHref,
  getLocalizedPath,
  getProTeamHref,
  getSectionHref,
  getSupporterFeatureHref,
  getUbcSportHref,
} from '../utils/router';

const CLUB_LOGO_PATH = '/assets/aistudio/a0a0e36ec5be61919b44205f78b6c9c8_a31b2e26.png';

// Feature flags: keep unverified backend controls hidden from primary UI until live verification passes
export const ENABLE_ASK_DESK = false;
export const ENABLE_EMAIL_ALERTS = false;

export type HeaderActiveSection =
  | NavSectionId
  | 'front-page'
  | 'selected-coverage'
  | 'search'
  | 'saved'
  | 'author'
  | 'not-found';

interface HeaderProps {
  sections: NavSectionMeta[];
  activeSection: HeaderActiveSection;
  activeProTeamId?: string;
  activeCampusSub: CampusSubSection | 'all';
  activeUbcSportId?: string;
  availableUbcSports: UbcSportConfig[];
  activeSupporterFeatureSlug?: string;
  searchQuery: string;
  savedCount: number;
  themeMode: ThemeMode;
  onCycleThemeMode: () => void;
  onToggleLocale?: () => void;
  onNavigate: (href: string, event?: React.MouseEvent) => void;
  onSearchSubmit: (query: string) => void;
}

export function Header({
  sections,
  activeSection,
  activeProTeamId,
  activeCampusSub,
  activeUbcSportId,
  availableUbcSports,
  activeSupporterFeatureSlug,
  searchQuery,
  savedCount,
  themeMode,
  onCycleThemeMode,
  onToggleLocale,
  onNavigate,
  onSearchSubmit,
}: HeaderProps) {
  const { locale, toggleLocale, t } = useLocale();
  const isZh = locale === 'zh';

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchBarOpen, setSearchBarOpen] = useState(false);
  const [draftQuery, setDraftQuery] = useState(searchQuery);
  const [openDropdown, setOpenDropdown] = useState<'pro-sports' | 'supporter-culture' | null>(null);
  const [mobileProExpanded, setMobileProExpanded] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const desktopNavRef = useRef<HTMLDivElement>(null);
  const proTriggerRef = useRef<HTMLButtonElement>(null);
  const supporterTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDraftQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    if (searchBarOpen) {
      window.requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [searchBarOpen]);

  // Expand mobile team selector automatically when visiting Pro Sports section
  useEffect(() => {
    if (activeSection === 'pro-sports') {
      setMobileProExpanded(true);
    } else {
      setMobileProExpanded(false);
    }
  }, [activeSection]);

  // Close desktop dropdown on outside click or Escape key
  useEffect(() => {
    if (!openDropdown) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (desktopNavRef.current && !desktopNavRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const prev = openDropdown;
        setOpenDropdown(null);
        window.requestAnimationFrame(() => {
          if (prev === 'pro-sports') {
            proTriggerRef.current?.focus();
          } else {
            supporterTriggerRef.current?.focus();
          }
        });
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  const handleLinkClick = (href: string, event: React.MouseEvent) => {
    setMobileMenuOpen(false);
    setSearchBarOpen(false);
    setOpenDropdown(null);
    onNavigate(href, event);
  };

  const handleSearchFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSearchBarOpen(false);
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
  const contactHref = getSectionHref('contact', locale);
  const savedHref = getLocalizedPath('/saved', locale);
  const searchBaseHref = buildSearchHref({}, locale);

  const primarySections = sections.filter((s) => s.tier === 'primary');
  const secondarySections = sections.filter(
    (s) => s.tier === 'secondary' && s.id !== 'contact',
  );

  const themeLabel =
    themeMode === 'system'
      ? t.themeAutoAria
      : themeMode === 'light'
        ? t.themeLightAria
        : t.themeDarkAria;

  const themeShortText =
    themeMode === 'system' ? t.themeAuto : themeMode === 'light' ? t.themeLight : t.themeDark;

  const showDesktopSubBar =
    activeSection === 'front-page' ||
    activeSection === 'pro-sports' ||
    activeSection === 'campus' ||
    activeSection === 'ubc' ||
    activeSection === 'supporter-culture';

  const campusAllHref = getSectionHref('campus', locale);
  const campusSportsHref = getLocalizedPath('/campus?division=campus-sports', locale);
  const campusEventsHref = getLocalizedPath('/campus?division=campus-events', locale);
  const proAllHref = getSectionHref('pro-sports', locale);
  const ubcAllHref = getSectionHref('ubc', locale);
  const supporterOverviewHref = getSectionHref('supporter-culture', locale);
  const southsidersHref = getSupporterFeatureHref('vancouver-southsiders', locale);

  return (
    <div className="bg-[var(--bg-canvas)]">
      {/* Skip to Main Content Link for Keyboard Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[var(--accent-button-bg)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:outline-none"
      >
        <span data-nosnippet="">{t.skipToContent}</span>
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        {/* Top Row: Clean, Zero-Overlap Masthead Bar (320px through 1440px+, including 768px tablet) */}
        <div
          data-nosnippet=""
          className="mx-auto flex h-14 sm:h-16 max-w-[1360px] items-center justify-between gap-2 px-3 sm:px-6 lg:px-8"
        >
          {/* Left: Mobile/Tablet Menu Toggle + Brand Mark */}
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setSearchBarOpen(false);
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
              className="group inline-flex min-w-0 items-center gap-2 sm:gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
            >
              <img
                src={CLUB_LOGO_PATH}
                alt={t.emblemAlt}
                width={38}
                height={38}
                className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-contain shrink-0"
              />
              <span className="font-masthead flex items-baseline gap-1.5 text-[17px] sm:text-[20px] lg:text-[22px] font-extrabold tracking-[0.03em] leading-none">
                <span className="text-[var(--accent-blue)]">PGPA</span>
                <span className="hidden sm:inline text-[var(--text-primary)]">
                  VISUAL NEWSROOM
                </span>
              </span>
            </a>
          </div>

          {/* Right Utilities: Broadsheet Masthead Utilities (Selected Coverage, Contact, Locale, Search, Theme) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div className="hidden lg:flex items-center gap-4 pr-2 text-[12.5px] font-medium text-[var(--text-secondary)]">
              <a
                href={selectedCoverageHref}
                onClick={(e) => handleLinkClick(selectedCoverageHref, e)}
                aria-current={activeSection === 'selected-coverage' ? 'page' : undefined}
                className={`transition-colors whitespace-nowrap hover:text-[var(--accent-blue)] ${
                  activeSection === 'selected-coverage'
                    ? 'text-[var(--accent-blue)] font-semibold'
                    : ''
                }`}
              >
                {t.selectedCoverage}
              </a>
              <a
                href={contactHref}
                onClick={(e) => handleLinkClick(contactHref, e)}
                aria-current={activeSection === 'contact' ? 'page' : undefined}
                className={`transition-colors whitespace-nowrap hover:text-[var(--accent-blue)] ${
                  activeSection === 'contact' ? 'text-[var(--accent-blue)] font-semibold' : ''
                }`}
              >
                {isZh ? '联系与更正' : 'Contact'}
              </a>
              <span className="h-4 w-px bg-[var(--border-hairline)]" aria-hidden="true" />
            </div>

            {/* Language Switch */}
            <button
              type="button"
              data-testid="locale-toggle"
              onClick={handleLocaleClick}
              aria-label={t.languageSwitchAria}
              title={t.languageSwitchTitle}
              className="inline-flex h-10 min-w-[44px] sm:h-9 sm:min-w-0 items-center justify-center gap-1.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            >
              <Globe
                className="hidden sm:inline h-3.5 w-3.5 shrink-0 text-[var(--accent-blue)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{t.languageSwitchLabel}</span>
            </button>

            {/* Expandable Search Toggle (Unified across 320px–1440px, zero overlap at 768px) */}
            <button
              type="button"
              onClick={() => {
                setSearchBarOpen((prev) => !prev);
                setMobileMenuOpen(false);
                setOpenDropdown(null);
              }}
              aria-label={t.searchDispatchesAria}
              aria-expanded={searchBarOpen}
              data-testid="header-search-toggle"
              className={`inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-[2px] border transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] ${
                searchBarOpen || activeSection === 'search'
                  ? 'border-[var(--accent-blue)] bg-[var(--bg-subtle)] text-[var(--accent-blue)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]'
              }`}
            >
              {searchBarOpen ? (
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Search className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>

            {/* Theme Mode Toggle (Visible sm+; also inside mobile drawer for <640px) */}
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
          </div>
        </div>

        {/* Desktop Broadsheet Navigation Row (4 Primary Sections + Hairline + Secondary + Saved) */}
        <div
          ref={desktopNavRef}
          data-nosnippet=""
          className="hidden lg:block border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
        >
          <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-6 lg:px-8">
            <nav
              aria-label={t.primarySectionsAria}
              className="flex items-center gap-5 xl:gap-6"
            >
              {/* 4 Primary News Sections in exact order: Campus, Pro Sports, UBC, Supporter Culture */}
              {primarySections.map((section) => {
                const href = getSectionHref(section.id, locale);
                const isActive = activeSection === section.id;
                const hasDropdown =
                  section.id === 'pro-sports' || section.id === 'supporter-culture';
                const isDropdownOpen = openDropdown === section.id;

                if (!hasDropdown) {
                  return (
                    <a
                      key={section.id}
                      href={href}
                      onClick={(e) => handleLinkClick(href, e)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative py-3 text-[13.5px] font-semibold tracking-[0.01em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] ${
                        isActive
                          ? 'text-[var(--accent-blue)] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[var(--accent-rule)]'
                          : 'text-[var(--text-primary)] hover:text-[var(--accent-blue)]'
                      }`}
                    >
                      {section.label}
                    </a>
                  );
                }

                const dropdownKey = section.id as 'pro-sports' | 'supporter-culture';
                const triggerRef =
                  dropdownKey === 'pro-sports' ? proTriggerRef : supporterTriggerRef;

                return (
                  <div key={section.id} className="relative flex items-center">
                    <a
                      href={href}
                      onClick={(e) => handleLinkClick(href, e)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative py-3 pr-0.5 text-[13.5px] font-semibold tracking-[0.01em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] ${
                        isActive
                          ? 'text-[var(--accent-blue)] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[var(--accent-rule)]'
                          : 'text-[var(--text-primary)] hover:text-[var(--accent-blue)]'
                      }`}
                    >
                      {section.label}
                    </a>
                    <button
                      ref={triggerRef}
                      type="button"
                      data-testid={`nav-dropdown-trigger-${section.id}`}
                      aria-label={
                        dropdownKey === 'pro-sports'
                          ? isZh
                            ? '展开职业体育球队菜单'
                            : 'Toggle Pro Sports teams menu'
                          : isZh
                            ? '展开 Vancouver Southsiders 菜单'
                            : 'Toggle Vancouver Southsiders menu'
                      }
                      aria-haspopup="menu"
                      aria-expanded={isDropdownOpen}
                      onClick={() =>
                        setOpenDropdown((prev) => (prev === dropdownKey ? null : dropdownKey))
                      }
                      className={`inline-flex h-7 w-6 items-center justify-center rounded-[2px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent-blue)] ${
                        isDropdownOpen || isActive
                          ? 'text-[var(--accent-blue)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--accent-blue)]'
                      }`}
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          isDropdownOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>

                    {isDropdownOpen && (
                      <div
                        role="menu"
                        data-testid={`nav-dropdown-menu-${section.id}`}
                        className="absolute left-0 top-full z-50 mt-0 min-w-[232px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-1.5 shadow-lg"
                      >
                        {dropdownKey === 'pro-sports' ? (
                          <>
                            {PRO_TEAMS_CONFIG.map((team) => {
                              const teamHref = getProTeamHref(team.id, locale);
                              const teamSelected =
                                activeSection === 'pro-sports' && activeProTeamId === team.id;
                              return (
                                <a
                                  key={team.id}
                                  role="menuitem"
                                  href={teamHref}
                                  onClick={(e) => handleLinkClick(teamHref, e)}
                                  className={`flex items-baseline justify-between gap-3 px-4 py-2 text-[13px] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-blue)] focus-visible:bg-[var(--bg-subtle)] focus-visible:outline-none ${
                                    teamSelected
                                      ? 'font-semibold text-[var(--accent-blue)] bg-[var(--bg-subtle)]'
                                      : 'text-[var(--text-primary)]'
                                  }`}
                                >
                                  <span>{isZh ? team.nameZh : team.nameEn}</span>
                                  <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                                    {isZh ? team.sportZh : team.sportEn}
                                  </span>
                                </a>
                              );
                            })}
                            <div className="my-1.5 border-t border-[var(--border-hairline)]" />
                            <a
                              role="menuitem"
                              href={proAllHref}
                              onClick={(e) => handleLinkClick(proAllHref, e)}
                              className="flex items-center justify-between px-4 py-2 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:bg-[var(--bg-subtle)] focus-visible:bg-[var(--bg-subtle)] focus-visible:outline-none"
                            >
                              <span>{t.allProSports}</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </>
                        ) : (
                          <>
                            {SUPPORTER_FEATURES_CONFIG.map((feature) => {
                              const featureHref = getSupporterFeatureHref(feature.slug, locale);
                              const featureSelected =
                                activeSection === 'supporter-culture' &&
                                activeSupporterFeatureSlug === feature.slug;
                              return (
                                <a
                                  key={feature.id}
                                  role="menuitem"
                                  href={featureHref}
                                  onClick={(e) => handleLinkClick(featureHref, e)}
                                  className={`block px-4 py-2 text-[13px] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-blue)] focus-visible:bg-[var(--bg-subtle)] focus-visible:outline-none ${
                                    featureSelected
                                      ? 'font-semibold text-[var(--accent-blue)] bg-[var(--bg-subtle)]'
                                      : 'text-[var(--text-primary)]'
                                  }`}
                                >
                                  {isZh ? feature.nameZh : feature.nameEn}
                                </a>
                              );
                            })}
                            <div className="my-1.5 border-t border-[var(--border-hairline)]" />
                            <a
                              role="menuitem"
                              href={VANCOUVER_SOUTHSIDERS_WEBSITE}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between px-4 py-2 font-mono text-[11.5px] font-semibold text-[var(--accent-blue)] hover:bg-[var(--bg-subtle)] focus-visible:bg-[var(--bg-subtle)] focus-visible:outline-none"
                            >
                              <span>vancouversouthsiders.ca</span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Visual separator between Primary 4 and Secondary sections */}
              <span className="h-4 w-px bg-[var(--border-strong)] shrink-0" aria-hidden="true" />

              {/* Secondary sections: Photo Essays, Posters, Recent Events, About */}
              {secondarySections.map((section) => {
                const href = getSectionHref(section.id, locale);
                const isActive = activeSection === section.id;
                return (
                  <a
                    key={section.id}
                    href={href}
                    onClick={(e) => handleLinkClick(href, e)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-3 text-[12.5px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] ${
                      isActive
                        ? 'text-[var(--accent-blue)] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[var(--accent-rule)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--accent-blue)]'
                    }`}
                  >
                    {section.label}
                  </a>
                );
              })}
            </nav>

            {/* Right: Saved reading list */}
            <a
              href={savedHref}
              onClick={(e) => handleLinkClick(savedHref, e)}
              aria-current={activeSection === 'saved' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 py-3 font-mono text-[12px] transition-colors whitespace-nowrap shrink-0 ${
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

        {/* Expandable Search Panel (Desktop, Tablet & Mobile) */}
        {searchBarOpen && (
          <div
            data-nosnippet=""
            className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 sm:px-6 lg:px-8 py-3"
          >
            <form
              onSubmit={handleSearchFormSubmit}
              role="search"
              aria-label={t.searchDispatchesAria}
              className="mx-auto flex max-w-2xl items-center gap-2"
            >
              <label htmlFor="header-expandable-search" className="sr-only">
                {t.searchDispatchesAria}
              </label>
              <div className="relative flex-1 min-w-0">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <input
                  id="header-expandable-search"
                  data-testid="header-search-input"
                  ref={searchInputRef}
                  type="search"
                  value={draftQuery}
                  onChange={(e) => setDraftQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="h-10 w-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] pl-9 pr-8 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none"
                />
                {draftQuery && (
                  <button
                    type="button"
                    onClick={() => setDraftQuery('')}
                    aria-label={t.clearSearchAria}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-[var(--accent-blue)] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="h-10 px-4 bg-[var(--accent-button-bg)] text-xs font-semibold text-white whitespace-nowrap hover:bg-[var(--accent-button-hover)] transition-colors cursor-pointer"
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
            className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 sm:px-6 py-3 lg:hidden max-h-[78vh] overflow-y-auto"
          >
            <div data-nosnippet="" className="flex flex-col divide-y divide-[var(--border-hairline)]">
              <a
                href={homeHref}
                onClick={(e) => handleLinkClick(homeHref, e)}
                className={`py-3 text-sm font-semibold ${
                  activeSection === 'front-page'
                    ? 'text-[var(--accent-blue)]'
                    : 'text-[var(--text-primary)]'
                }`}
              >
                {t.frontPage}
              </a>

              {/* Primary 4 sections with direct sub-links */}
              <div className="py-2.5">
                <a
                  href={campusAllHref}
                  onClick={(e) => handleLinkClick(campusAllHref, e)}
                  className={`block py-1 text-sm font-semibold ${
                    activeSection === 'campus'
                      ? 'text-[var(--accent-blue)]'
                      : 'text-[var(--text-primary)]'
                  }`}
                >
                  {t.campus}
                </a>
                <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 pl-3 text-xs">
                  <a
                    href={campusSportsHref}
                    onClick={(e) => handleLinkClick(campusSportsHref, e)}
                    className="text-[var(--text-muted)] hover:text-[var(--accent-blue)]"
                  >
                    {t.campusSports}
                  </a>
                  <a
                    href={campusEventsHref}
                    onClick={(e) => handleLinkClick(campusEventsHref, e)}
                    className="text-[var(--text-muted)] hover:text-[var(--accent-blue)]"
                  >
                    {t.campusEvents}
                  </a>
                </div>
              </div>

              <div className="py-2.5">
                <a
                  href={proAllHref}
                  onClick={(e) => handleLinkClick(proAllHref, e)}
                  className={`block py-1 text-sm font-semibold ${
                    activeSection === 'pro-sports'
                      ? 'text-[var(--accent-blue)]'
                      : 'text-[var(--text-primary)]'
                  }`}
                >
                  {t.proSports}
                </a>
                <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1.5 pl-3 text-xs">
                  {PRO_TEAMS_CONFIG.map((team) => {
                    const teamHref = getProTeamHref(team.id, locale);
                    return (
                      <a
                        key={team.id}
                        href={teamHref}
                        onClick={(e) => handleLinkClick(teamHref, e)}
                        className={
                          activeSection === 'pro-sports' && activeProTeamId === team.id
                            ? 'font-semibold text-[var(--accent-blue)] underline underline-offset-4'
                            : 'text-[var(--text-muted)] hover:text-[var(--accent-blue)]'
                        }
                      >
                        {isZh ? team.nameZh : team.nameEn}
                      </a>
                    );
                  })}
                  <a
                    href={proAllHref}
                    onClick={(e) => handleLinkClick(proAllHref, e)}
                    className="font-mono text-[var(--accent-blue)]"
                  >
                    {t.allProSports} →
                  </a>
                </div>
              </div>

              <a
                href={ubcAllHref}
                onClick={(e) => handleLinkClick(ubcAllHref, e)}
                className={`py-3 text-sm font-semibold ${
                  activeSection === 'ubc'
                    ? 'text-[var(--accent-blue)]'
                    : 'text-[var(--text-primary)]'
                }`}
              >
                {t.ubcThunderbirds}
              </a>

              <div className="py-2.5">
                <a
                  href={supporterOverviewHref}
                  onClick={(e) => handleLinkClick(supporterOverviewHref, e)}
                  className={`block py-1 text-sm font-semibold ${
                    activeSection === 'supporter-culture'
                      ? 'text-[var(--accent-blue)]'
                      : 'text-[var(--text-primary)]'
                  }`}
                >
                  {t.supporterCulture}
                </a>
                <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1.5 pl-3 text-xs">
                  <a
                    href={southsidersHref}
                    onClick={(e) => handleLinkClick(southsidersHref, e)}
                    className="font-medium text-[var(--accent-blue)] hover:underline underline-offset-4"
                  >
                    {isZh ? '专题直达页 →' : 'Feature Page →'}
                  </a>
                  <a
                    href={VANCOUVER_SOUTHSIDERS_WEBSITE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[var(--text-secondary)] hover:text-[var(--accent-blue)] hover:underline underline-offset-4"
                  >
                    <span>vancouversouthsiders.ca</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Secondary sections */}
              {secondarySections.map((section) => {
                const href = getSectionHref(section.id, locale);
                return (
                  <a
                    key={section.id}
                    href={href}
                    onClick={(e) => handleLinkClick(href, e)}
                    className={`py-3 text-sm font-medium ${
                      activeSection === section.id
                        ? 'text-[var(--accent-blue)]'
                        : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {section.label}
                  </a>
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
                href={contactHref}
                onClick={(e) => handleLinkClick(contactHref, e)}
                className={`py-3 text-sm font-medium ${
                  activeSection === 'contact'
                    ? 'text-[var(--accent-blue)]'
                    : 'text-[var(--text-primary)]'
                }`}
              >
                {isZh ? '联系与更正' : 'Contact'}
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

      {/* Desktop Static Deep-Navy Contextual Section Bar (Replaces scrolling ticker) */}
      {showDesktopSubBar && (
        <div
          role="region"
          data-testid="desktop-context-bar"
          data-nosnippet=""
          aria-label={
            activeSection === 'campus'
              ? t.campus
              : activeSection === 'ubc'
                ? t.ubcThunderbirds
                : activeSection === 'supporter-culture'
                  ? t.supporterCulture
                  : t.proSports
          }
          className="hidden lg:block bg-[#0B2341] dark:bg-[#0D1D36] text-white border-b border-white/10"
        >
          <div className="mx-auto flex min-h-10 max-w-[1360px] items-center justify-between gap-4 px-6 lg:px-8 text-[12.5px]">
            {(activeSection === 'front-page' || activeSection === 'pro-sports') && (
              <>
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#93B8E8] whitespace-nowrap shrink-0">
                    {isZh ? '职业体育' : 'PRO SPORTS'}
                  </span>
                  <span className="h-3.5 w-px bg-white/20 shrink-0" aria-hidden="true" />
                  <div className="flex items-center gap-5 flex-wrap">
                    {PRO_TEAMS_CONFIG.map((team, idx) => {
                      const teamHref = getProTeamHref(team.id, locale);
                      const selected =
                        activeSection === 'pro-sports' && activeProTeamId === team.id;
                      return (
                        <React.Fragment key={team.id}>
                          {idx > 0 && (
                            <span className="text-white/30" aria-hidden="true">
                              ·
                            </span>
                          )}
                          <a
                            href={teamHref}
                            onClick={(e) => handleLinkClick(teamHref, e)}
                            aria-current={selected ? 'page' : undefined}
                            className={`py-2.5 transition-colors whitespace-nowrap ${
                              selected
                                ? 'font-semibold text-white underline decoration-2 underline-offset-8'
                                : 'text-white/85 hover:text-white'
                            }`}
                          >
                            {isZh ? team.nameZh : team.nameEn}
                          </a>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
                <a
                  href={proAllHref}
                  onClick={(e) => handleLinkClick(proAllHref, e)}
                  className={`inline-flex items-center gap-1 font-mono text-[11.5px] whitespace-nowrap shrink-0 transition-colors ${
                    activeSection === 'pro-sports' && !activeProTeamId
                      ? 'text-white font-semibold underline underline-offset-4'
                      : 'text-[#B4D0F4] hover:text-white'
                  }`}
                >
                  <span>{t.allProSports}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </>
            )}

            {activeSection === 'campus' && (
              <div className="flex items-center gap-5">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#93B8E8] whitespace-nowrap shrink-0">
                  {isZh ? '校园' : 'CAMPUS'}
                </span>
                <span className="h-3.5 w-px bg-white/20 shrink-0" aria-hidden="true" />
                <a
                  href={campusAllHref}
                  onClick={(e) => handleLinkClick(campusAllHref, e)}
                  aria-current={activeCampusSub === 'all' ? 'page' : undefined}
                  className={`py-2.5 whitespace-nowrap transition-colors ${
                    activeCampusSub === 'all'
                      ? 'font-semibold text-white underline decoration-2 underline-offset-8'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {isZh ? '全部校园' : 'All Campus'}
                </a>
                <span className="text-white/30" aria-hidden="true">
                  ·
                </span>
                <a
                  href={campusSportsHref}
                  onClick={(e) => handleLinkClick(campusSportsHref, e)}
                  aria-current={activeCampusSub === 'campus-sports' ? 'page' : undefined}
                  className={`py-2.5 whitespace-nowrap transition-colors ${
                    activeCampusSub === 'campus-sports'
                      ? 'font-semibold text-white underline decoration-2 underline-offset-8'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {t.campusSports}
                </a>
                <span className="text-white/30" aria-hidden="true">
                  ·
                </span>
                <a
                  href={campusEventsHref}
                  onClick={(e) => handleLinkClick(campusEventsHref, e)}
                  aria-current={activeCampusSub === 'campus-events' ? 'page' : undefined}
                  className={`py-2.5 whitespace-nowrap transition-colors ${
                    activeCampusSub === 'campus-events'
                      ? 'font-semibold text-white underline decoration-2 underline-offset-8'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {t.campusEvents}
                </a>
              </div>
            )}

            {activeSection === 'ubc' && (
              <div className="flex items-center gap-5">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#93B8E8] whitespace-nowrap shrink-0">
                  {isZh ? 'UBC 雷鸟队' : 'UBC THUNDERBIRDS'}
                </span>
                <span className="h-3.5 w-px bg-white/20 shrink-0" aria-hidden="true" />
                <a
                  href={ubcAllHref}
                  onClick={(e) => handleLinkClick(ubcAllHref, e)}
                  aria-current={!activeUbcSportId ? 'page' : undefined}
                  className={`py-2.5 whitespace-nowrap transition-colors ${
                    !activeUbcSportId
                      ? 'font-semibold text-white underline decoration-2 underline-offset-8'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {t.allSportsLabel}
                </a>
                {availableUbcSports.map((sport) => {
                  const sportHref = getUbcSportHref(sport.id, locale);
                  const selected = activeUbcSportId === sport.id;
                  return (
                    <React.Fragment key={sport.id}>
                      <span className="text-white/30" aria-hidden="true">
                        ·
                      </span>
                      <a
                        href={sportHref}
                        onClick={(e) => handleLinkClick(sportHref, e)}
                        aria-current={selected ? 'page' : undefined}
                        className={`py-2.5 whitespace-nowrap transition-colors ${
                          selected
                            ? 'font-semibold text-white underline decoration-2 underline-offset-8'
                            : 'text-white/80 hover:text-white'
                        }`}
                      >
                        {isZh ? sport.labelZh : sport.labelEn}
                      </a>
                    </React.Fragment>
                  );
                })}
              </div>
            )}

            {activeSection === 'supporter-culture' && (
              <>
                <div className="flex items-center gap-5">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#93B8E8] whitespace-nowrap shrink-0">
                    VANCOUVER SOUTHSIDERS
                  </span>
                  <span className="h-3.5 w-px bg-white/20 shrink-0" aria-hidden="true" />
                  <a
                    href={supporterOverviewHref}
                    onClick={(e) => handleLinkClick(supporterOverviewHref, e)}
                    aria-current={!activeSupporterFeatureSlug ? 'page' : undefined}
                    className={`py-2.5 whitespace-nowrap transition-colors ${
                      !activeSupporterFeatureSlug
                        ? 'font-semibold text-white underline decoration-2 underline-offset-8'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {t.supporterOverview}
                  </a>
                  {SUPPORTER_FEATURES_CONFIG.map((feature) => {
                    const featureHref = getSupporterFeatureHref(feature.slug, locale);
                    const selected = activeSupporterFeatureSlug === feature.slug;
                    return (
                      <React.Fragment key={feature.id}>
                        <span className="text-white/30" aria-hidden="true">
                          ·
                        </span>
                        <a
                          href={featureHref}
                          onClick={(e) => handleLinkClick(featureHref, e)}
                          aria-current={selected ? 'page' : undefined}
                          className={`py-2.5 whitespace-nowrap transition-colors ${
                            selected
                              ? 'font-semibold text-white underline decoration-2 underline-offset-8'
                              : 'text-white/80 hover:text-white'
                          }`}
                        >
                          {isZh ? feature.nameZh : feature.nameEn}
                        </a>
                      </React.Fragment>
                    );
                  })}
                </div>
                <a
                  href={VANCOUVER_SOUTHSIDERS_WEBSITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-[#B4D0F4] hover:text-white whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>vancouversouthsiders.ca</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </>
            )}
          </div>
        </div>
      )}

      {/* Mobile & Tablet Utility Sub-Strip + Deep-Navy 4-Section Bar (< 1024px) */}
      <div data-nosnippet="" className="lg:hidden">
        {/* Compact Utility Sub-Strip: Selected Coverage · Contact · Saved */}
        <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 sm:px-6 py-2">
          <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2 text-[11.5px] text-[var(--text-secondary)]">
            <div className="flex items-center gap-3 min-w-0">
              <a
                href={selectedCoverageHref}
                onClick={(e) => handleLinkClick(selectedCoverageHref, e)}
                className={`whitespace-nowrap hover:text-[var(--accent-blue)] ${
                  activeSection === 'selected-coverage'
                    ? 'font-semibold text-[var(--accent-blue)]'
                    : ''
                }`}
              >
                {t.selectedCoverage}
              </a>
              <span className="text-[var(--border-strong)]" aria-hidden="true">
                ·
              </span>
              <a
                href={contactHref}
                onClick={(e) => handleLinkClick(contactHref, e)}
                className={`whitespace-nowrap hover:text-[var(--accent-blue)] ${
                  activeSection === 'contact' ? 'font-semibold text-[var(--accent-blue)]' : ''
                }`}
              >
                {isZh ? '联系与更正' : 'Contact'}
              </a>
            </div>
            <a
              href={savedHref}
              onClick={(e) => handleLinkClick(savedHref, e)}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-blue)] whitespace-nowrap shrink-0"
            >
              <Bookmark className="h-3 w-3" aria-hidden="true" />
              <span>{t.footerSaved(savedCount)}</span>
            </a>
          </div>
        </div>

        {/* Deep-Navy Mobile 4-Primary-Section Bar: Single row at 390px, clean 2-row wrap at 320px, zero truncation */}
        <nav
          aria-label={t.primarySectionsAria}
          data-testid="mobile-primary-sections-bar"
          className="bg-[#0B2341] dark:bg-[#0D1D36] text-white"
        >
          <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 sm:px-6 py-2 text-[12.5px] font-medium">
            <a
              href={campusAllHref}
              onClick={(e) => handleLinkClick(campusAllHref, e)}
              aria-current={activeSection === 'campus' ? 'page' : undefined}
              className={`py-1 whitespace-nowrap transition-colors ${
                activeSection === 'campus'
                  ? 'font-bold text-white underline decoration-2 underline-offset-4'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {t.campus}
            </a>

            <button
              type="button"
              data-testid="mobile-pro-sports-toggle"
              aria-expanded={mobileProExpanded}
              onClick={() => setMobileProExpanded((prev) => !prev)}
              className={`inline-flex items-center gap-1 py-1 whitespace-nowrap transition-colors cursor-pointer ${
                activeSection === 'pro-sports' || mobileProExpanded
                  ? 'font-bold text-white underline decoration-2 underline-offset-4'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <span>{t.proSports}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  mobileProExpanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <a
              href={ubcAllHref}
              onClick={(e) => handleLinkClick(ubcAllHref, e)}
              aria-current={activeSection === 'ubc' ? 'page' : undefined}
              className={`py-1 whitespace-nowrap transition-colors ${
                activeSection === 'ubc'
                  ? 'font-bold text-white underline decoration-2 underline-offset-4'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {t.ubcLabel}
            </a>

            <a
              href={supporterOverviewHref}
              onClick={(e) => handleLinkClick(supporterOverviewHref, e)}
              aria-current={activeSection === 'supporter-culture' ? 'page' : undefined}
              className={`py-1 whitespace-nowrap transition-colors ${
                activeSection === 'supporter-culture'
                  ? 'font-bold text-white underline decoration-2 underline-offset-4'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {t.supporterCulture}
            </a>
          </div>

          {/* Mobile Pro Sports Team Selector (Revealed directly on tapping Pro Sports) */}
          {mobileProExpanded && (
            <div
              data-testid="mobile-pro-teams-panel"
              className="border-t border-white/15 bg-[#081A32] dark:bg-[#091529] px-3 sm:px-6 py-2.5"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px]">
                {PRO_TEAMS_CONFIG.map((team) => {
                  const teamHref = getProTeamHref(team.id, locale);
                  const selected =
                    activeSection === 'pro-sports' && activeProTeamId === team.id;
                  return (
                    <a
                      key={team.id}
                      href={teamHref}
                      onClick={(e) => handleLinkClick(teamHref, e)}
                      aria-current={selected ? 'page' : undefined}
                      className={`py-0.5 whitespace-nowrap ${
                        selected
                          ? 'font-bold text-white underline underline-offset-4'
                          : 'text-white/85 hover:text-white'
                      }`}
                    >
                      {isZh ? team.nameZh : team.nameEn}
                    </a>
                  );
                })}
                <a
                  href={proAllHref}
                  onClick={(e) => handleLinkClick(proAllHref, e)}
                  className="inline-flex items-center gap-1 py-0.5 font-mono text-[11px] text-[#93B8E8] hover:text-white whitespace-nowrap"
                >
                  <span>{t.allProSports}</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </nav>
      </div>
    </div>
  );
}
