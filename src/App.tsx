import { useCallback, useEffect, useMemo, useState } from 'react';
import { ARTICLES, CAMPUS_SUB_SECTIONS, NAV_SECTIONS, SPORTS_SUB_SECTIONS } from './data/articles';
import {
  POSTER_EDITIONS,
  THOUGHTS_OF_THE_DAY,
  WEEKLY_MATCH_REPORTS,
} from './data/curatedArchive';
import type {
  AlertFrequency,
  Article,
  CampusSubSection,
  NavSectionId,
  PosterEdition,
  SportsSubSection,
  SubscriberRecord,
  ThemeMode,
  WeeklyReportItem,
} from './types/editorial';
import {
  buildArticleShareUrl,
  extractArticleIdFromUrl,
  filterArticles,
  getAdjacentPosterIndex,
  getBreakingArticle,
  getChannelLayout,
  getLatestNewsStories,
  getNextThemeMode,
  registerSubscriber,
  removeSubscriber,
  resolveIsDarkTheme,
  toggleSavedArticleId,
} from './utils/editorialLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ChannelSectionBlock } from './components/ChannelSectionBlock';
import { MorningBriefingBand } from './components/MorningBriefingBand';
import { PosterGallerySection } from './components/PosterGallerySection';
import { PosterLightboxModal } from './components/PosterLightboxModal';
import { FilteredFeedView } from './components/FilteredFeedView';
import { ArticleModal } from './components/ArticleModal';
import { SubscribeModal } from './components/SubscribeModal';
import { Footer } from './components/Footer';
import { NewsroomAssistantDrawer } from './components/NewsroomAssistantDrawer';
import { LocaleProvider, useLocale } from './i18n/LocaleContext';
import {
  localizeArticles,
  localizeCampusSubSections,
  localizeNavSections,
  localizePosters,
  localizeSportsSubSections,
  localizeThoughts,
  localizeWeeklyReports,
} from './i18n/translations';

const SAVED_STORAGE_KEY = 'pg_visual_newsroom_saved_v1';
const SUBSCRIBERS_STORAGE_KEY = 'pg_visual_newsroom_subscribers_v1';
const THEME_STORAGE_KEY = 'pg_visual_newsroom_theme_v1';

function loadSubscribersFromStorage(): SubscriberRecord[] {
  try {
    const raw = window.localStorage.getItem(SUBSCRIBERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SubscriberRecord =>
        Boolean(item) &&
        typeof item.email === 'string' &&
        typeof item.subscribedAt === 'string',
    );
  } catch {
    return [];
  }
}

function loadThemeModeFromStorage(): ThemeMode {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark' || raw === 'system') {
      return raw;
    }
  } catch {
    // Ignore storage errors.
  }
  return 'system';
}

function NewsroomApp() {
  const { locale, t } = useLocale();
  const [activeSection, setActiveSection] = useState<NavSectionId | 'front-page'>('front-page');
  const [activeSportsSub, setActiveSportsSub] = useState<SportsSubSection>('pro-sports');
  const [activeCampusSub, setActiveCampusSub] = useState<CampusSubSection>('campus-sports');
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showingSaved, setShowingSaved] = useState(false);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const articleId = extractArticleIdFromUrl(window.location.search);
    if (!articleId) return null;
    return ARTICLES.some((item) => item.id === articleId) ? articleId : null;
  });
  const [selectedPosterIndex, setSelectedPosterIndex] = useState<number | null>(null);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [themeMode, setThemeMode] = useState<ThemeMode>(loadThemeModeFromStorage);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === 'string')
        : [];
    } catch {
      return [];
    }
  });

  const [subscribers, setSubscribers] = useState<SubscriberRecord[]>(loadSubscribersFromStorage);

  // Sync dark mode automatically with OS prefers-color-scheme when themeMode === 'system'
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark = resolveIsDarkTheme(themeMode, mediaQuery.matches);
      document.documentElement.classList.toggle('dark', isDark);
    };

    applyTheme();
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage errors.
    }

    const handleSystemChange = () => {
      if (themeMode === 'system') {
        applyTheme();
      }
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, [themeMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SUBSCRIBERS_STORAGE_KEY, JSON.stringify(subscribers));
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }, [subscribers]);

  // Keep the URL query string synced with the active article modal for clean sharing & deep-linking
  useEffect(() => {
    try {
      const nextUrl = buildArticleShareUrl(window.location.href, selectedArticleId ?? '');
      if (nextUrl !== window.location.href) {
        window.history.replaceState(null, '', nextUrl);
      }
    } catch {
      // Ignore history errors in restricted frames.
    }
  }, [selectedArticleId]);

  const activeSubscriber = subscribers[0] ?? null;

  const localizedArticles = useMemo(() => localizeArticles(ARTICLES, locale), [locale]);
  const localizedNavSections = useMemo(() => localizeNavSections(NAV_SECTIONS, locale), [locale]);
  const localizedSportsSubs = useMemo(
    () => localizeSportsSubSections(SPORTS_SUB_SECTIONS, locale),
    [locale],
  );
  const localizedCampusSubs = useMemo(
    () => localizeCampusSubSections(CAMPUS_SUB_SECTIONS, locale),
    [locale],
  );
  const localizedWeeklyReports = useMemo(
    () => localizeWeeklyReports(WEEKLY_MATCH_REPORTS, locale),
    [locale],
  );
  const localizedPosters = useMemo(() => localizePosters(POSTER_EDITIONS, locale), [locale]);
  const localizedThoughts = useMemo(() => localizeThoughts(THOUGHTS_OF_THE_DAY, locale), [locale]);

  const selectedArticle = useMemo(
    () =>
      selectedArticleId
        ? localizedArticles.find((item) => item.id === selectedArticleId) ?? null
        : null,
    [localizedArticles, selectedArticleId],
  );

  const handleSelectArticle = useCallback((article: Article) => {
    setSelectedArticleId(article.id);
  }, []);

  const heroStory = useMemo(
    () =>
      localizedArticles.find((article) => article.placement === 'hero') ?? localizedArticles[0],
    [localizedArticles],
  );

  const breakingStory = useMemo(
    () => getBreakingArticle(localizedArticles),
    [localizedArticles],
  );

  const latestStories = useMemo(
    () => getLatestNewsStories(localizedArticles),
    [localizedArticles],
  );

  const sportsLayouts = useMemo(
    () => ({
      'ubc-thunderbirds': getChannelLayout(localizedArticles, 'ubc-thunderbirds'),
      'pro-sports': getChannelLayout(localizedArticles, 'pro-sports'),
    }),
    [localizedArticles],
  );

  const campusLayouts = useMemo(
    () => ({
      'campus-sports': getChannelLayout(localizedArticles, 'campus-sports'),
      'campus-events': getChannelLayout(localizedArticles, 'campus-events'),
    }),
    [localizedArticles],
  );

  const cityscapesLayout = useMemo(
    () => getChannelLayout(localizedArticles, 'cityscapes'),
    [localizedArticles],
  );

  const currentSportsSubMeta = useMemo(
    () =>
      localizedSportsSubs.find((item) => item.id === activeSportsSub) ?? localizedSportsSubs[0],
    [localizedSportsSubs, activeSportsSub],
  );

  const currentCampusSubMeta = useMemo(
    () =>
      localizedCampusSubs.find((item) => item.id === activeCampusSub) ?? localizedCampusSubs[0],
    [localizedCampusSubs, activeCampusSub],
  );

  const currentSportsLayout = sportsLayouts[activeSportsSub];
  const currentCampusLayout = campusLayouts[activeCampusSub];

  const filteredArticles = useMemo(() => {
    if (showingSaved) {
      return localizedArticles.filter((article) => savedIds.includes(article.id));
    }
    if (activeTopic || searchQuery.trim()) {
      const criteria = {
        topic: activeTopic,
        query: searchQuery,
      };
      const localizedMatches = filterArticles(localizedArticles, criteria);
      if (locale === 'en') {
        return localizedMatches;
      }
      const englishMatches = filterArticles(ARTICLES, criteria);
      const matchedIds = new Set([
        ...localizedMatches.map((a) => a.id),
        ...englishMatches.map((a) => a.id),
      ]);
      return localizedArticles.filter((a) => matchedIds.has(a.id));
    }
    return [];
  }, [showingSaved, savedIds, activeTopic, searchQuery, localizedArticles, locale]);

  const isFilteredMode = showingSaved || Boolean(activeTopic) || Boolean(searchQuery.trim());

  const handleCycleThemeMode = useCallback(() => {
    setThemeMode((prev) => getNextThemeMode(prev));
  }, []);

  const handleSelectSection = (section: NavSectionId | 'front-page') => {
    setActiveSection(section);
    setActiveTopic(null);
    setSearchQuery('');
    setShowingSaved(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSportsSub = (sub: SportsSubSection, navigateToSports = false) => {
    setActiveSportsSub(sub);
    if (navigateToSports) {
      setActiveSection('sports');
      setActiveTopic(null);
      setSearchQuery('');
      setShowingSaved(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCampusSub = (sub: CampusSubSection, navigateToCampus = false) => {
    setActiveCampusSub(sub);
    if (navigateToCampus) {
      setActiveSection('campus-life');
      setActiveTopic(null);
      setSearchQuery('');
      setShowingSaved(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectTopic = (topic: string | null) => {
    setActiveTopic(topic);
    setShowingSaved(false);
    if (topic) {
      setActiveSection('front-page');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      setShowingSaved(false);
      setActiveTopic(null);
    }
  };

  const handleClearFilters = () => {
    setActiveTopic(null);
    setSearchQuery('');
    setShowingSaved(false);
    setActiveSection('front-page');
  };

  const handleToggleSave = (articleId: string) => {
    setSavedIds((prev) => toggleSavedArticleId(prev, articleId));
  };

  const handleRegisterSubscriber = (
    email: string,
    frequency: AlertFrequency,
    source: 'morning-briefing' | 'header-modal',
  ) => {
    const result = registerSubscriber(subscribers, email, frequency, source);
    if (result.ok) {
      setSubscribers(result.subscribers);
    }
    return result;
  };

  const handleRemoveSubscriber = (email: string) => {
    setSubscribers((prev) => removeSubscriber(prev, email));
  };

  const handleSelectPoster = useCallback((poster: PosterEdition) => {
    const index = POSTER_EDITIONS.findIndex((item) => item.id === poster.id);
    if (index >= 0) {
      setSelectedPosterIndex(index);
    }
  }, []);

  const handleNavigatePoster = useCallback((direction: 'prev' | 'next') => {
    setSelectedPosterIndex((prev) => {
      if (prev === null) return null;
      return getAdjacentPosterIndex(prev, POSTER_EDITIONS.length, direction);
    });
  }, []);

  const handleOpenPosterArchive = useCallback(() => {
    setActiveSection('front-page');
    setActiveTopic(null);
    setSearchQuery('');
    setShowingSaved(false);
    window.requestAnimationFrame(() => {
      const target = document.getElementById('stormframe-folio');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const handleSelectWeeklyReport = useCallback(
    (report: WeeklyReportItem) => {
      if (report.scrollToFolio) {
        handleOpenPosterArchive();
        return;
      }
      if (report.articleId) {
        const exists = ARTICLES.some((item) => item.id === report.articleId);
        if (exists) {
          setSelectedArticleId(report.articleId);
        }
      }
    },
    [handleOpenPosterArchive],
  );

  const selectedPoster =
    selectedPosterIndex !== null ? localizedPosters[selectedPosterIndex] ?? null : null;

  const filterHeaderCopy = useMemo(() => {
    if (showingSaved) {
      return { title: t.savedReadingListTitle, subtitle: t.personalArchiveSubtitle };
    }
    if (searchQuery.trim()) {
      return { title: `“${searchQuery.trim()}”`, subtitle: t.searchResultsSubtitle };
    }
    return { title: activeTopic ?? t.dispatchesFallbackTitle, subtitle: t.topicArchiveSubtitle };
  }, [showingSaved, searchQuery, activeTopic, t]);

  const activeStandaloneMeta = useMemo(
    () => localizedNavSections.find((section) => section.id === activeSection) ?? null,
    [localizedNavSections, activeSection],
  );

  const standaloneLayout = useMemo(() => {
    if (activeSection === 'sports') return currentSportsLayout;
    if (activeSection === 'campus-life') return currentCampusLayout;
    if (activeSection === 'cityscapes') return cityscapesLayout;
    return null;
  }, [
    activeSection,
    currentSportsLayout,
    currentCampusLayout,
    cityscapesLayout,
  ]);

  const activeStandaloneChannelId =
    activeSection === 'sports'
      ? activeSportsSub
      : activeSection === 'campus-life'
        ? activeCampusSub
        : activeSection !== 'front-page'
          ? activeSection
          : null;

  const navSectionById = useMemo(
    () => new Map(localizedNavSections.map((s) => [s.id, s])),
    [localizedNavSections],
  );

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Header
        sections={localizedNavSections}
        weeklyReports={localizedWeeklyReports}
        activeSection={activeSection}
        activeSportsSub={activeSportsSub}
        activeCampusSub={activeCampusSub}
        searchQuery={searchQuery}
        themeMode={themeMode}
        onCycleThemeMode={handleCycleThemeMode}
        onSelectSection={handleSelectSection}
        onSelectSportsSub={handleSelectSportsSub}
        onSelectCampusSub={handleSelectCampusSub}
        onSelectWeeklyReport={handleSelectWeeklyReport}
        onSearchChange={handleSearchChange}
        onOpenAssistant={() => setAssistantOpen(true)}
        onOpenSubscribe={() => setSubscribeOpen(true)}
      />

      <main className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {isFilteredMode ? (
          <FilteredFeedView
            title={filterHeaderCopy.title}
            subtitle={filterHeaderCopy.subtitle}
            articles={filteredArticles}
            onSelectArticle={handleSelectArticle}
            onClearFilter={handleClearFilters}
          />
        ) : activeSection === 'front-page' ? (
          <>
            {/* Asymmetric 65% / 35% Hero with explicit 16:9 image container */}
            <HeroSection
              breakingStory={breakingStory}
              leadStory={heroStory}
              latestStories={latestStories}
              onSelectArticle={handleSelectArticle}
            />

            {/* Subtle Hairline Separator */}
            <div role="separator" className="border-t border-[var(--border-hairline)]" />

            {/* Unified Sports Section with Selectable Pro Sports / UBC Thunderbirds Partition Bar */}
            {currentSportsLayout.lead && (
              <ChannelSectionBlock
                sectionId="sports"
                title={navSectionById.get('sports')?.label ?? 'Sports'}
                deskNote={currentSportsSubMeta.deskNote}
                leadStory={currentSportsLayout.lead}
                secondaryLeadStory={currentSportsLayout.secondaryLead}
                compactStories={currentSportsLayout.compact}
                onSelectArticle={handleSelectArticle}
                onViewSection={handleSelectSection}
                partitions={localizedSportsSubs}
                activePartition={activeSportsSub}
                onSelectPartition={(sub) => handleSelectSportsSub(sub, false)}
                partitionsAriaLabel={t.sportsDivisionsAria}
              />
            )}

            {/* Subtle Hairline Separator */}
            <div role="separator" className="border-t border-[var(--border-hairline)]" />

            {/* Dedicated Point Grey Secondary Campus Life Section (Campus Sports & Campus Events) */}
            {currentCampusLayout.lead && (
              <ChannelSectionBlock
                sectionId="campus-life"
                title={navSectionById.get('campus-life')?.label ?? 'Campus Life'}
                deskNote={currentCampusSubMeta.deskNote}
                leadStory={currentCampusLayout.lead}
                secondaryLeadStory={currentCampusLayout.secondaryLead}
                compactStories={currentCampusLayout.compact}
                onSelectArticle={handleSelectArticle}
                onViewSection={handleSelectSection}
                partitions={localizedCampusSubs}
                activePartition={activeCampusSub}
                onSelectPartition={(sub) => handleSelectCampusSub(sub, false)}
                partitionsAriaLabel={t.campusDivisionsAria}
              />
            )}

            {/* Subtle Hairline Separator */}
            <div role="separator" className="border-t border-[var(--border-hairline)]" />

            {/* Morning Briefing Email Alert Band */}
            <MorningBriefingBand
              activeSubscriber={activeSubscriber}
              subscriberCount={subscribers.length}
              onSubscribe={(email, source) =>
                handleRegisterSubscriber(email, 'morning-briefing', source)
              }
              onUnsubscribe={handleRemoveSubscriber}
            />

            {/* Subtle Hairline Separator */}
            <div role="separator" className="border-t border-[var(--border-hairline)]" />

            {/* Cityscapes */}
            {cityscapesLayout.lead && (
              <ChannelSectionBlock
                sectionId="cityscapes"
                title={navSectionById.get('cityscapes')?.label ?? 'Cityscapes'}
                deskNote={navSectionById.get('cityscapes')?.deskNote ?? ''}
                leadStory={cityscapesLayout.lead}
                compactStories={cityscapesLayout.compact}
                onSelectArticle={handleSelectArticle}
                onViewSection={handleSelectSection}
              />
            )}

            {/* Subtle Hairline Separator */}
            <div role="separator" className="border-t border-[var(--border-hairline)]" />

            {/* STORMFRAME — Mediastorm Infinite Progress 3-Column Poster Folio */}
            <PosterGallerySection
              posters={localizedPosters}
              onSelectPoster={handleSelectPoster}
            />
          </>
        ) : activeStandaloneMeta && standaloneLayout?.lead ? (
          <div>
            {activeStandaloneMeta.id === 'sports' ? (
              <ChannelSectionBlock
                sectionId="sports"
                title={activeStandaloneMeta.label}
                deskNote={currentSportsSubMeta.deskNote}
                leadStory={standaloneLayout.lead}
                secondaryLeadStory={standaloneLayout.secondaryLead}
                compactStories={standaloneLayout.compact}
                onSelectArticle={handleSelectArticle}
                isStandaloneView
                partitions={localizedSportsSubs}
                activePartition={activeSportsSub}
                onSelectPartition={(sub) => handleSelectSportsSub(sub, false)}
                partitionsAriaLabel={t.sportsDivisionsAria}
              />
            ) : activeStandaloneMeta.id === 'campus-life' ? (
              <ChannelSectionBlock
                sectionId="campus-life"
                title={activeStandaloneMeta.label}
                deskNote={currentCampusSubMeta.deskNote}
                leadStory={standaloneLayout.lead}
                secondaryLeadStory={standaloneLayout.secondaryLead}
                compactStories={standaloneLayout.compact}
                onSelectArticle={handleSelectArticle}
                isStandaloneView
                partitions={localizedCampusSubs}
                activePartition={activeCampusSub}
                onSelectPartition={(sub) => handleSelectCampusSub(sub, false)}
                partitionsAriaLabel={t.campusDivisionsAria}
              />
            ) : (
              <ChannelSectionBlock
                sectionId={activeStandaloneMeta.id}
                title={activeStandaloneMeta.label}
                deskNote={activeStandaloneMeta.deskNote}
                leadStory={standaloneLayout.lead}
                secondaryLeadStory={standaloneLayout.secondaryLead}
                compactStories={standaloneLayout.compact}
                onSelectArticle={handleSelectArticle}
                isStandaloneView
              />
            )}

            {(() => {
              if (!activeStandaloneChannelId) return null;
              const shownIds = new Set(
                [
                  standaloneLayout.lead.id,
                  standaloneLayout.secondaryLead?.id,
                  ...standaloneLayout.compact.map((s) => s.id),
                ].filter((id): id is string => Boolean(id)),
              );
              const additional = localizedArticles.filter(
                (a) => a.channel === activeStandaloneChannelId && !shownIds.has(a.id),
              );
              if (additional.length === 0) return null;

              const sectionLabel =
                activeSection === 'sports'
                  ? currentSportsSubMeta.label
                  : activeSection === 'campus-life'
                    ? currentCampusSubMeta.label
                    : activeStandaloneMeta.label;
              const moreTitle =
                locale === 'zh'
                  ? `${t.moreInPrefix}${sectionLabel}`
                  : `${t.moreInPrefix} ${sectionLabel}`;

              return (
                <>
                  <div role="separator" className="border-t border-[var(--border-hairline)]" />
                  <FilteredFeedView
                    title={moreTitle}
                    subtitle={t.archiveSubtitle}
                    articles={additional}
                    onSelectArticle={handleSelectArticle}
                    onClearFilter={() => handleSelectSection('front-page')}
                  />
                </>
              );
            })()}
          </div>
        ) : null}
      </main>

      <Footer
        sections={localizedNavSections}
        thoughts={localizedThoughts}
        savedCount={savedIds.length}
        activeSubscriber={activeSubscriber}
        onSelectSection={handleSelectSection}
        onOpenPosterArchive={handleOpenPosterArchive}
        onOpenSaved={() => {
          setShowingSaved(true);
          setActiveTopic(null);
          setSearchQuery('');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSubscribe={() => setSubscribeOpen(true)}
      />

      <ArticleModal
        article={selectedArticle}
        isSaved={selectedArticle ? savedIds.includes(selectedArticle.id) : false}
        onToggleSave={handleToggleSave}
        onClose={() => setSelectedArticleId(null)}
        onSelectTopic={(topic) => handleSelectTopic(topic)}
      />

      <PosterLightboxModal
        poster={selectedPoster}
        currentIndex={selectedPosterIndex ?? 0}
        totalCount={localizedPosters.length}
        onNavigate={handleNavigatePoster}
        onClose={() => setSelectedPosterIndex(null)}
      />

      <SubscribeModal
        isOpen={subscribeOpen}
        activeSubscriber={activeSubscriber}
        subscriberCount={subscribers.length}
        onSubscribe={handleRegisterSubscriber}
        onUnsubscribe={handleRemoveSubscriber}
        onClose={() => setSubscribeOpen(false)}
      />

      <NewsroomAssistantDrawer
        isOpen={assistantOpen}
        initialPrompt={null}
        onClose={() => setAssistantOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <NewsroomApp />
    </LocaleProvider>
  );
}
