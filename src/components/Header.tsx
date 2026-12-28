import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  ChevronDown,
  Globe,
  Menu,
  Monitor,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import type {
  NavSectionId,
  NavSectionMeta,
  ThemeMode,
} from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import { PRO_TEAMS_CONFIG } from '../config/sections';
import {
  getContributeHref,
  getLocalizedPath,
  getProTeamHref,
  getSectionHref,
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
  searchQuery: string;
  savedCount: number;
  themeMode: ThemeMode;
  onCycleThemeMode: () => void;
  onToggleLocale?: () => void;
  onNavigate: (href: string, event?: React.MouseEvent) => void;
  onSearchSubmit: (query: string) => void;
}

export function Header({
  activeSection,
  activeProTeamId,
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
  const [openDropdown, setOpenDropdown] = useState<'pro-sports' | 'more' | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const desktopNavRef = useRef<HTMLDivElement>(null);
  const proTriggerRef = useRef<HTMLButtonElement>(null);
  const moreTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDraftQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    if (searchBarOpen) {
      window.requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [searchBarOpen]);

  // Close desktop dropdowns on outside click or Escape key (restoring focus cleanly)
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
            moreTriggerRef.current?.focus();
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

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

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
  const proAllHref = getSectionHref('pro-sports', locale);
  const ubcHref = getSectionHref('ubc', locale);
  const vssaaHref = getSectionHref('vssaa', locale);
  const schoolLifeHref = getSectionHref('campus', locale);
  const supportersHref = getSectionHref('supporter-culture', locale);
  const cityscapesHref = getSectionHref('cityscapes', locale);
  const postersHref = getSectionHref('posters', locale);
  const aboutHref = getSectionHref('about', locale);
  const selectedCoverageHref = getLocalizedPath('/selected-coverage', locale);
  const contactHref = getSectionHref('contact', locale);
  const contributeHref = getContributeHref(locale);
  const savedHref = getLocalizedPath('/saved', locale);

  const isMoreActive =
    activeSection === 'cityscapes' ||
    activeSection === 'posters' ||
    activeSection === 'about' ||
    activeSection === 'contribute';

  const themeLabel =
    themeMode === 'system'
      ? t.themeAutoAria
      : themeMode === 'light'
        ? t.themeLightAria
        : t.themeDarkAria;

  const themeShortText =
    themeMode === 'system' ? t.themeAuto : themeMode === 'light' ? t.themeLight : t.themeDark;

  const mobileNavItems = [
    { id: 'pro-sports' as const, label: isZh ? '职业体育' : 'Pro Sports', href: proAllHref },
    { id: 'ubc' as const, label: 'UBC', href: ubcHref },
    { id: 'vssaa' as const, label: 'VSSAA', href: vssaaHref },
    { id: 'campus' as const, label: isZh ? '校园生活' : 'School Life', href: schoolLifeHref },
  ];

  return (
    <div className="bg-[var(--bg-canvas)]">
      {/* Skip to Main Content Link for Keyboard Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[var(--accent-button-bg)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:outline-none"
      >
        <span data-nosnippet="">{t.skipToContent}</span>
      </a>

      <header className="sticky top-0 z-40 bg-[var(--bg-canvas)] shadow-[0_1px_0_var(--border-hairline)]">
        {/* ============================================================
            DESKTOP ROW 1 — MASTHEAD (lg+)
            ============================================================ */}
        <div
          data-nosnippet=""
          className="hidden lg:flex mx-auto h-[64px] max-w-[1360px] items-center justify-between gap-4 px-6 lg:px-8"
        >
          {/* Left: PGPA Logo + Wordmark */}
          <a
            href={homeHref}
            onClick={(e) => handleLinkClick(homeHref, e)}
            aria-label={t.frontPageAria}
            data-testid="site-brand-link"
            className="group inline-flex min-w-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
          >
            <img
              src={CLUB_LOGO_PATH}
              alt={t.emblemAlt}
              width={38}
              height={38}
              className="h-9 w-9 rounded-full object-contain shrink-0"
            />
            <span className="font-masthead flex items-baseline gap-1.5 text-[21px] xl:text-[22px] font-extrabold tracking-[0.03em] leading-none">
              <span className="text-[var(--accent-blue)]">PGPA</span>
              <span className="text-[var(--text-primary)]">VISUAL NEWSROOM</span>
            </span>
          </a>

          {/* Right: Selected Coverage, Contact, Language, Search, Saved + count, Theme */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-5 pr-2 text-[13px] font-medium text-[var(--text-secondary)]">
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
                {isZh ? '联系我们' : 'Contact'}
              </a>
            </div>

            <span className="h-4 w-px bg-[var(--border-hairline)]" aria-hidden="true" />

            {/* Language Switch */}
            <button
              type="button"
              data-testid="locale-toggle"
              onClick={handleLocaleClick}
              aria-label={t.languageSwitchAria}
              title={t.languageSwitchTitle}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            >
              <Globe
                className="h-3.5 w-3.5 shrink-0 text-[var(--accent-blue)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{t.languageSwitchLabel}</span>
            </button>

            {/* Search Icon */}
            <button
              type="button"
              onClick={() => {
                setSearchBarOpen((prev) => !prev);
                setOpenDropdown(null);
              }}
              aria-label={t.searchDispatchesAria}
              aria-expanded={searchBarOpen}
              data-testid="header-search-toggle"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-[2px] border transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] ${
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

            {/* Saved Articles Icon with Count */}
            <a
              href={savedHref}
              onClick={(e) => handleLinkClick(savedHref, e)}
              aria-label={t.footerSaved(savedCount)}
              aria-current={activeSection === 'saved' ? 'page' : undefined}
              data-testid="header-saved-link"
              className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-[2px] border px-2.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] ${
                activeSection === 'saved'
                  ? 'border-[var(--accent-blue)] bg-[var(--bg-subtle)] text-[var(--accent-blue)] font-semibold'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{savedCount}</span>
            </a>

            {/* Theme Switch */}
            <button
              type="button"
              onClick={onCycleThemeMode}
              aria-label={themeLabel}
              title={themeLabel}
              data-testid="theme-toggle"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            >
              {themeMode === 'system' ? (
                <Monitor className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              ) : themeMode === 'light' ? (
                <Sun className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{themeShortText}</span>
            </button>
          </div>
        </div>

        {/* ============================================================
            DESKTOP ROW 2 — MAIN NAVIGATION (Deep Navy #0B2341, 50px)
            Order: Pro Sports | UBC | VSSAA | School Life | Supporters | More ▾
            ============================================================ */}
        <div
          ref={desktopNavRef}
          data-nosnippet=""
          data-testid="desktop-main-nav"
          className="hidden lg:block bg-[#0B2341] dark:bg-[#0D1D36] text-white"
        >
          <div className="mx-auto flex h-[50px] max-w-[1360px] items-center px-6 lg:px-8">
            <nav
              aria-label={t.primarySectionsAria}
              className="flex h-full items-center gap-7 xl:gap-10"
            >
              {/* 1. Pro Sports (Direct link + compact team dropdown) */}
              <div className="relative flex h-full items-center">
                <a
                  href={proAllHref}
                  onClick={(e) => handleLinkClick(proAllHref, e)}
                  aria-current={activeSection === 'pro-sports' ? 'page' : undefined}
                  className={`relative inline-flex h-full items-center text-[14.5px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
                    activeSection === 'pro-sports'
                      ? 'text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-white'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {isZh ? '职业体育' : 'Pro Sports'}
                </a>
                <button
                  ref={proTriggerRef}
                  type="button"
                  data-testid="nav-dropdown-trigger-pro-sports"
                  aria-label={isZh ? '展开职业体育球队菜单' : 'Toggle Pro Sports teams menu'}
                  aria-haspopup="menu"
                  aria-expanded={openDropdown === 'pro-sports'}
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === 'pro-sports' ? null : 'pro-sports'))
                  }
                  className="ml-0.5 inline-flex h-8 w-6 items-center justify-center text-white/75 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      openDropdown === 'pro-sports' ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>

                {openDropdown === 'pro-sports' && (
                  <div
                    role="menu"
                    data-testid="nav-dropdown-menu-pro-sports"
                    className="absolute left-0 top-full z-50 min-w-[236px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-1.5 text-[var(--text-primary)] shadow-lg"
                  >
                    {PRO_TEAMS_CONFIG.map((team) => {
                      const teamHref = getProTeamHref(team.id, locale);
                      const selected =
                        activeSection === 'pro-sports' && activeProTeamId === team.id;
                      return (
                        <a
                          key={team.id}
                          role="menuitem"
                          href={teamHref}
                          onClick={(e) => handleLinkClick(teamHref, e)}
                          className={`flex items-baseline justify-between gap-3 px-4 py-2 text-[13.5px] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-blue)] focus-visible:bg-[var(--bg-subtle)] focus-visible:outline-none ${
                            selected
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
                  </div>
                )}
              </div>

              {/* 2. UBC */}
              <a
                href={ubcHref}
                onClick={(e) => handleLinkClick(ubcHref, e)}
                aria-current={activeSection === 'ubc' ? 'page' : undefined}
                className={`relative inline-flex h-full items-center text-[14.5px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
                  activeSection === 'ubc'
                    ? 'text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-white'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                UBC
              </a>

              {/* 3. VSSAA */}
              <a
                href={vssaaHref}
                onClick={(e) => handleLinkClick(vssaaHref, e)}
                aria-current={activeSection === 'vssaa' ? 'page' : undefined}
                className={`relative inline-flex h-full items-center text-[14.5px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
                  activeSection === 'vssaa'
                    ? 'text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-white'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                VSSAA
              </a>

              {/* 4. School Life */}
              <a
                href={schoolLifeHref}
                onClick={(e) => handleLinkClick(schoolLifeHref, e)}
                aria-current={activeSection === 'campus' ? 'page' : undefined}
                className={`relative inline-flex h-full items-center text-[14.5px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
                  activeSection === 'campus'
                    ? 'text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-white'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {isZh ? '校园生活' : 'School Life'}
              </a>

              {/* 5. Supporters (shortened in main nav; full Vancouver Southsiders preserved inside section) */}
              <a
                href={supportersHref}
                onClick={(e) => handleLinkClick(supportersHref, e)}
                aria-current={activeSection === 'supporter-culture' ? 'page' : undefined}
                className={`relative inline-flex h-full items-center text-[14.5px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
                  activeSection === 'supporter-culture'
                    ? 'text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-white'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {isZh ? '球迷文化' : 'Supporters'}
              </a>

              {/* 6. More ▾ (Cityscapes, Posters, About) */}
              <div className="relative flex h-full items-center">
                <button
                  ref={moreTriggerRef}
                  type="button"
                  data-testid="nav-dropdown-trigger-more"
                  aria-haspopup="menu"
                  aria-expanded={openDropdown === 'more'}
                  onClick={() => setOpenDropdown((prev) => (prev === 'more' ? null : 'more'))}
                  className={`relative inline-flex h-full items-center gap-1 text-[14.5px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
                    isMoreActive
                      ? 'text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-white'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  <span>{isZh ? '更多' : 'More'}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      openDropdown === 'more' ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>

                {openDropdown === 'more' && (
                  <div
                    role="menu"
                    data-testid="nav-dropdown-menu-more"
                    className="absolute left-0 top-full z-50 min-w-[200px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-1.5 text-[var(--text-primary)] shadow-lg"
                  >
                    <a
                      role="menuitem"
                      href={cityscapesHref}
                      onClick={(e) => handleLinkClick(cityscapesHref, e)}
                      className={`block px-4 py-2.5 text-[13.5px] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-blue)] focus-visible:bg-[var(--bg-subtle)] focus-visible:outline-none ${
                        activeSection === 'cityscapes'
                          ? 'font-semibold text-[var(--accent-blue)] bg-[var(--bg-subtle)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {isZh ? '城市景观' : 'Cityscapes'}
                    </a>
                    <a
                      role="menuitem"
                      href={postersHref}
                      onClick={(e) => handleLinkClick(postersHref, e)}
                      className={`block px-4 py-2.5 text-[13.5px] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-blue)] focus-visible:bg-[var(--bg-subtle)] focus-visible:outline-none ${
                        activeSection === 'posters'
                          ? 'font-semibold text-[var(--accent-blue)] bg-[var(--bg-subtle)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {isZh ? 'STORMFRAME 海报展' : 'Posters'}
                    </a>
                    <a
                      role="menuitem"
                      href={aboutHref}
                      onClick={(e) => handleLinkClick(aboutHref, e)}
                      className={`block px-4 py-2.5 text-[13.5px] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-blue)] focus-visible:bg-[var(--bg-subtle)] focus-visible:outline-none ${
                        activeSection === 'about'
                          ? 'font-semibold text-[var(--accent-blue)] bg-[var(--bg-subtle)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {isZh ? '关于我们' : 'About'}
                    </a>
                    <div className="my-1 border-t border-[var(--border-hairline)]" role="separator" />
                    <a
                      role="menuitem"
                      href={contributeHref}
                      onClick={(e) => handleLinkClick(contributeHref, e)}
                      className={`block px-4 py-2.5 text-[13.5px] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-blue)] focus-visible:bg-[var(--bg-subtle)] focus-visible:outline-none ${
                        activeSection === 'contribute'
                          ? 'font-semibold text-[var(--accent-blue)] bg-[var(--bg-subtle)]'
                          : 'font-medium text-[var(--accent-blue)]'
                      }`}
                    >
                      {isZh ? '加入学生摄影师网络' : 'Contribute'}
                    </a>
                  </div>
                )}
              </div>
            </nav>
          </div>
        </div>

        {/* ============================================================
            MOBILE & TABLET HEADER (< lg)
            Row 1: Hamburger (left) | PGPA Logo + Wordmark (center) | Search + Language (right)
            Row 2: Compact navy bar: Pro Sports | UBC | VSSAA | School Life
            ============================================================ */}
        <div
          data-nosnippet=""
          className="grid grid-cols-[auto_1fr_auto] items-center h-14 px-2.5 sm:px-5 lg:hidden"
        >
          {/* Left: Hamburger */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setSearchBarOpen(false);
            }}
            aria-label={mobileMenuOpen ? t.closeMenuAria : t.openMenuAria}
            aria-expanded={mobileMenuOpen}
            data-testid="mobile-menu-toggle"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] text-[var(--accent-blue)] hover:bg-[var(--bg-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--accent-blue)] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          {/* Center: PGPA Logo + Wordmark */}
          <div className="flex justify-center min-w-0 px-1">
            <a
              href={homeHref}
              onClick={(e) => handleLinkClick(homeHref, e)}
              aria-label={t.frontPageAria}
              data-testid="mobile-brand-link"
              className="inline-flex min-w-0 items-center gap-1.5 sm:gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            >
              <img
                src={CLUB_LOGO_PATH}
                alt={t.emblemAlt}
                width={32}
                height={32}
                className="h-7 w-7 sm:h-8 sm:w-8 rounded-full object-contain shrink-0"
              />
              <span className="font-masthead flex items-baseline gap-1 text-[15px] sm:text-[18px] font-extrabold tracking-[0.025em] leading-none truncate">
                <span className="text-[var(--accent-blue)]">PGPA</span>
                <span className="hidden min-[380px]:inline text-[var(--text-primary)] text-[12px] sm:text-[17px]">
                  VISUAL NEWSROOM
                </span>
              </span>
            </a>
          </div>

          {/* Right: Search Icon + Language Switch */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSearchBarOpen((prev) => !prev);
                setMobileMenuOpen(false);
              }}
              aria-label={t.searchDispatchesAria}
              aria-expanded={searchBarOpen}
              data-testid="mobile-search-toggle"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-[2px] border transition-colors cursor-pointer ${
                searchBarOpen || activeSection === 'search'
                  ? 'border-[var(--accent-blue)] bg-[var(--bg-subtle)] text-[var(--accent-blue)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
              }`}
            >
              {searchBarOpen ? (
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Search className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              data-testid="mobile-locale-toggle"
              onClick={handleLocaleClick}
              aria-label={t.languageSwitchAria}
              className="inline-flex h-9 min-w-[38px] items-center justify-center rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 text-[11.5px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] whitespace-nowrap cursor-pointer"
            >
              {t.languageSwitchLabel}
            </button>
          </div>
        </div>

        {/* Single Compact Mobile Navy Bar: Pro Sports | UBC | VSSAA | School Life */}
        <nav
          data-nosnippet=""
          data-testid="mobile-primary-bar"
          aria-label={t.primarySectionsAria}
          className="lg:hidden bg-[#0B2341] dark:bg-[#0D1D36] text-white"
        >
          <div className="mx-auto grid grid-cols-4 h-11 max-w-[1360px] items-center px-1 sm:px-5">
            {mobileNavItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(item.href, e)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex h-full items-center justify-center px-1 text-[12px] min-[375px]:text-[13px] sm:text-[14px] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-white after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:bg-white'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>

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

        {/* Mobile & Tablet Hamburger Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label={t.mobileSectionsAria}
            data-testid="mobile-nav-drawer"
            className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 sm:px-6 py-3 lg:hidden max-h-[76vh] overflow-y-auto shadow-lg"
          >
            <div data-nosnippet="" className="flex flex-col divide-y divide-[var(--border-hairline)]">
              <a
                href={supportersHref}
                onClick={(e) => handleLinkClick(supportersHref, e)}
                className={`py-3 text-[15px] font-semibold ${
                  activeSection === 'supporter-culture'
                    ? 'text-[var(--accent-blue)]'
                    : 'text-[var(--text-primary)]'
                }`}
              >
                {isZh ? '球迷文化（Vancouver Southsiders）' : 'Supporters'}
              </a>

              <a
                href={cityscapesHref}
                onClick={(e) => handleLinkClick(cityscapesHref, e)}
                className={`py-3 text-[15px] font-medium ${
                  activeSection === 'cityscapes'
                    ? 'text-[var(--accent-blue)] font-semibold'
                    : 'text-[var(--text-primary)]'
                }`}
              >
                {isZh ? '城市景观' : 'Cityscapes'}
              </a>

              <a
                href={postersHref}
                onClick={(e) => handleLinkClick(postersHref, e)}
                className={`py-3 text-[15px] font-medium ${
                  activeSection === 'posters'
                    ? 'text-[var(--accent-blue)] font-semibold'
                    : 'text-[var(--text-primary)]'
                }`}
              >
                {isZh ? 'STORMFRAME 海报展' : 'Posters'}
              </a>

              <a
                href={selectedCoverageHref}
                onClick={(e) => handleLinkClick(selectedCoverageHref, e)}
                className={`py-3 text-[15px] font-medium ${
                  activeSection === 'selected-coverage'
                    ? 'text-[var(--accent-blue)] font-semibold'
                    : 'text-[var(--text-primary)]'
                }`}
              >
                {t.selectedCoverage}
              </a>

              <a
                href={aboutHref}
                onClick={(e) => handleLinkClick(aboutHref, e)}
                className={`py-3 text-[15px] font-medium ${
                  activeSection === 'about'
                    ? 'text-[var(--accent-blue)] font-semibold'
                    : 'text-[var(--text-primary)]'
                }`}
              >
                {isZh ? '关于我们' : 'About'}
              </a>

              <a
                href={contactHref}
                onClick={(e) => handleLinkClick(contactHref, e)}
                className={`py-3 text-[15px] font-medium ${
                  activeSection === 'contact'
                    ? 'text-[var(--accent-blue)] font-semibold'
                    : 'text-[var(--text-primary)]'
                }`}
              >
                {isZh ? '联系我们' : 'Contact'}
              </a>

              <a
                href={contributeHref}
                onClick={(e) => handleLinkClick(contributeHref, e)}
                className={`py-3 flex items-center justify-between text-[15px] font-semibold ${
                  activeSection === 'contribute'
                    ? 'text-[var(--accent-blue)]'
                    : 'text-[var(--accent-blue)]'
                }`}
              >
                <span>{isZh ? '加入学生摄影师网络' : 'Contribute'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={savedHref}
                onClick={(e) => handleLinkClick(savedHref, e)}
                className="py-3 flex items-center justify-between text-[15px] font-medium text-[var(--text-primary)]"
              >
                <span className="inline-flex items-center gap-2">
                  <Bookmark className="h-4 w-4 text-[var(--accent-blue)]" aria-hidden="true" />
                  <span>{isZh ? '已保存文章' : 'Saved Articles'}</span>
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">{savedCount}</span>
              </a>

              <div className="py-3 flex items-center justify-between">
                <span className="text-[14px] font-medium text-[var(--text-secondary)]">
                  {isZh ? '外观设置' : 'Theme Settings'}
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
    </div>
  );
}
