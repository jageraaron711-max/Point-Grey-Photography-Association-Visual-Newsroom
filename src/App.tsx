import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ARTICLES, CAMPUS_SUB_SECTIONS, NAV_SECTIONS } from './data/articles';
import { POSTER_EDITIONS } from './data/curatedArchive';
import type {
  AlertFrequency,
  Article,
  CampusSubSection,
  PhotoEssayFilter,
  PosterEdition,
  SubscriberRecord,
  ThemeMode,
} from './types/editorial';
import {
  getAdjacentPosterIndex,
  getAdditionalChannelArticles,
  getAllChronologicalArticles,
  getChannelLayout,
  getNextThemeMode,
  registerSubscriber,
  removeSubscriber,
  resolveIsDarkTheme,
  searchNewsroom,
  toggleSavedArticleId,
} from './utils/editorialLogic';
import {
  getAvailableUbcSports,
  getCampusArticles,
} from './utils/frontPageLayout';
import {
  buildSearchHref,
  getAllAuthors,
  getArticleCanonicalPath,
  getLocalizedPath,
  getPosterCanonicalPath,
  getSectionForArticle,
  getSectionHref,
  parseRoute,
} from './utils/router';
import { computePageSeoMeta } from './utils/seoMeta';
import {
  ENABLE_EMAIL_ALERTS,
  Header,
  type HeaderActiveSection,
} from './components/Header';
import { FrontPageView } from './components/FrontPageView';
import { ProSportsSectionView } from './components/ProSportsSectionView';
import { UbcSectionView } from './components/UbcSectionView';
import { SupporterCultureView } from './components/SupporterCultureView';
import { ChannelSectionBlock, type SectionPartitionOption } from './components/ChannelSectionBlock';
import { PosterGallerySection } from './components/PosterGallerySection';
import { PosterLightboxModal } from './components/PosterLightboxModal';
import { FilteredFeedView } from './components/FilteredFeedView';
import { ArticleModal } from './components/ArticleModal';
import { SubscribeModal } from './components/SubscribeModal';
import { Footer } from './components/Footer';
import { NewsroomAssistantDrawer } from './components/NewsroomAssistantDrawer';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { SelectedCoveragePage } from './components/SelectedCoveragePage';
import { AuthorPage } from './components/AuthorPage';
import { NotFoundPage } from './components/NotFoundPage';
import { LocaleProvider, useLocale } from './i18n/LocaleContext';
import {
  localizeArticles,
  localizeCampusSubSections,
  localizeNavSections,
  localizePosters,
} from './i18n/translations';

const SAVED_STORAGE_KEY = 'pg_visual_newsroom_saved_v1';
const SUBSCRIBERS_STORAGE_KEY = 'pg_visual_newsroom_subscribers_v1';
const THEME_STORAGE_KEY = 'pg_visual_newsroom_theme_v1';

interface HistoryRouteState {
  scrollY?: number;
  fromInAppModal?: boolean;
  backgroundUrl?: string;
}

function getCurrentBrowserUrl(): string {
  if (typeof window === 'undefined') return '/';
  return `${window.location.pathname}${window.location.search}`;
}

function isModifiedClick(event?: React.MouseEvent): boolean {
  if (!event) return false;
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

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

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertAlternateLink(hreflang: string, href: string) {
  let el = document.querySelector<HTMLLinkElement>(
    `link[rel="alternate"][hreflang="${hreflang}"]`,
  );
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'alternate');
    el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function NewsroomApp() {
  const { locale, setLocale, t } = useLocale();
  const [currentUrl, setCurrentUrl] = useState<string>(getCurrentBrowserUrl);
  const [backgroundUrl, setBackgroundUrl] = useState<string>(() => {
    const initial = getCurrentBrowserUrl();
    const parsed = parseRoute(initial, ARTICLES, POSTER_EDITIONS);
    if (parsed.kind === 'article' && parsed.section) {
      return getSectionHref(parsed.section, parsed.isChinesePath ? 'zh' : 'en');
    }
    if (parsed.kind === 'poster') {
      return parsed.isChinesePath ? '/zh/posters' : '/posters';
    }
    return initial;
  });

  const [activeCampusSub, setActiveCampusSub] = useState<CampusSubSection | 'all'>('all');
  const [activeEssayFilter, setActiveEssayFilter] = useState<PhotoEssayFilter>('all');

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

  const [subscribers, setSubscribers] = useState<SubscriberRecord[]>(() =>
    ENABLE_EMAIL_ALERTS ? loadSubscribersFromStorage() : [],
  );
  const backgroundShellRef = useRef<HTMLDivElement>(null);

  // Parsed route for current URL & underlying non-modal background view
  const route = useMemo(
    () => parseRoute(currentUrl, ARTICLES, POSTER_EDITIONS),
    [currentUrl],
  );

  const backgroundRoute = useMemo(() => {
    if (route.kind !== 'article' && route.kind !== 'poster') {
      return route;
    }
    const parsedBg = parseRoute(backgroundUrl, ARTICLES, POSTER_EDITIONS);
    if (parsedBg.kind === 'article' || parsedBg.kind === 'poster') {
      return { kind: 'home' as const, pathname: '/' };
    }
    return parsedBg;
  }, [route, backgroundUrl]);

  // Keep division and locale states synced when navigating directly via URL
  useEffect(() => {
    if (route.section === 'campus') {
      setActiveCampusSub(route.campusDivision ?? 'all');
    }
    if (route.essayCategory) {
      setActiveEssayFilter(route.essayCategory);
    }
    if (route.langParam && route.langParam !== locale) {
      setLocale(route.langParam);
    }
  }, [route.section, route.campusDivision, route.essayCategory, route.langParam, locale, setLocale]);

  // Listen to browser Back / Forward navigation and restore scroll position
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const nextUrl = getCurrentBrowserUrl();
      const nextParsed = parseRoute(nextUrl, ARTICLES, POSTER_EDITIONS);
      const state = (event.state ?? {}) as HistoryRouteState;

      setCurrentUrl(nextUrl);
      if (nextParsed.kind !== 'article' && nextParsed.kind !== 'poster') {
        setBackgroundUrl(nextUrl);
        if (typeof state.scrollY === 'number') {
          const targetY = state.scrollY;
          window.requestAnimationFrame(() => {
            window.scrollTo({ top: targetY, behavior: 'auto' });
          });
        }
      } else if (state.backgroundUrl) {
        setBackgroundUrl(state.backgroundUrl);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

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
      // Ignore storage errors.
    }
  }, [savedIds]);

  useEffect(() => {
    if (!ENABLE_EMAIL_ALERTS) return;
    try {
      window.localStorage.setItem(SUBSCRIBERS_STORAGE_KEY, JSON.stringify(subscribers));
    } catch {
      // Ignore storage errors.
    }
  }, [subscribers]);

  // Localized datasets
  const articlesEn = ARTICLES;
  const articlesZh = useMemo(() => localizeArticles(ARTICLES, 'zh'), []);
  const postersEn = POSTER_EDITIONS;
  const postersZh = useMemo(() => localizePosters(POSTER_EDITIONS, 'zh'), []);

  const localizedArticles = locale === 'zh' ? articlesZh : articlesEn;
  const localizedPosters = locale === 'zh' ? postersZh : postersEn;

  const localizedNavSections = useMemo(() => localizeNavSections(NAV_SECTIONS, locale), [locale]);
  const localizedCampusSubs = useMemo(
    () => localizeCampusSubSections(CAMPUS_SUB_SECTIONS, locale),
    [locale],
  );

  const campusPartitions = useMemo<SectionPartitionOption<CampusSubSection | 'all'>[]>(
    () => [
      {
        id: 'all',
        label: locale === 'zh' ? '全部校园' : 'All Campus',
        deskNote:
          locale === 'zh'
            ? 'Point Grey 中学灰狗校队赛事、学生社团与校园活动全部纪实报道。'
            : 'Point Grey Secondary varsity athletics, student clubs, assemblies and campus life.',
      },
      ...localizedCampusSubs,
    ],
    [locale, localizedCampusSubs],
  );

  const photoEssayPartitions = useMemo<SectionPartitionOption<PhotoEssayFilter>[]>(
    () => [
      {
        id: 'all',
        label: locale === 'zh' ? '全部作品' : 'All',
        deskNote:
          locale === 'zh'
            ? '涵盖大温哥华、西雅图、北京与上海的城市航拍与自然风光单幅纪实。'
            : 'Urban aerial frames and natural landscapes from Metro Vancouver, Seattle, Beijing and Shanghai.',
      },
      {
        id: 'urban',
        label: locale === 'zh' ? '城市与航拍' : 'Urban & Aerial',
        deskNote:
          locale === 'zh'
            ? '聚焦温哥华港湾航拍、狮门大桥、西雅图天际线、北京工体与上海外滩的城市建筑影像。'
            : 'Aerial frames and street scenes from Vancouver, Burrard Inlet, Seattle, Beijing and Shanghai.',
      },
      {
        id: 'nature',
        label: locale === 'zh' ? '自然风光' : 'Nature & Landscape',
        deskNote:
          locale === 'zh'
            ? '卑诗省高海拔冰湖、冬季针叶林雪山与长曝光林间瀑布风光纪实。'
            : 'Alpine glacial lakes, winter evergreens and long-exposure forest waterfalls in British Columbia.',
      },
    ],
    [locale],
  );

  const availableUbcSports = useMemo(
    () => getAvailableUbcSports(localizedArticles),
    [localizedArticles],
  );

  const activeSubscriber = subscribers[0] ?? null;

  const selectedArticle = useMemo(() => {
    if (route.kind !== 'article' || !route.articleId) return null;
    return localizedArticles.find((item) => item.id === route.articleId) ?? null;
  }, [route, localizedArticles]);

  const selectedPosterIndex = useMemo(() => {
    if (route.kind !== 'poster' || !route.posterId) return null;
    const idx = localizedPosters.findIndex((item) => item.id === route.posterId);
    return idx >= 0 ? idx : null;
  }, [route, localizedPosters]);

  const selectedPoster =
    selectedPosterIndex !== null ? localizedPosters[selectedPosterIndex] ?? null : null;

  // Enforce true background inertness while any dialog/modal/drawer is open so keyboard Tab cannot escape
  const hasOpenModal = Boolean(selectedArticle || selectedPoster || subscribeOpen || assistantOpen);
  useEffect(() => {
    const el = backgroundShellRef.current as (HTMLDivElement & { inert: boolean }) | null;
    if (!el) return;
    el.inert = hasOpenModal;
    if (hasOpenModal) {
      el.setAttribute('aria-hidden', 'true');
    } else {
      el.removeAttribute('aria-hidden');
    }
  }, [hasOpenModal]);

  // Dynamic per-route SEO title, meta tags, canonical link, and JSON-LD structured data
  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : undefined;
    const seo = computePageSeoMeta({
      route,
      articlesEn,
      articlesZh,
      postersEn,
      postersZh,
      locale,
      origin,
    });

    document.title = seo.title;
    upsertMetaTag('name', 'robots', seo.robots);
    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('property', 'og:site_name', seo.ogSiteName);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:type', seo.ogType);
    upsertMetaTag('property', 'og:url', seo.canonicalUrl);
    upsertMetaTag('property', 'og:image', seo.ogImage);
    upsertMetaTag('property', 'og:locale', seo.ogLocale);
    upsertMetaTag(
      'property',
      'og:locale:alternate',
      seo.ogLocale === 'zh_CN' ? 'en_CA' : 'zh_CN',
    );
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertMetaTag('name', 'twitter:image', seo.ogImage);

    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', seo.canonicalUrl);

    upsertAlternateLink('en', seo.alternateEnUrl);
    upsertAlternateLink('zh-Hans', seo.alternateZhUrl);
    upsertAlternateLink('x-default', seo.alternateEnUrl);

    let ldScript = document.getElementById('pgpa-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'pgpa-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(seo.jsonLd);
  }, [route, articlesEn, articlesZh, postersEn, postersZh, locale]);

  // Central SPA navigator preserving real browser history and scroll positions
  const navigateTo = useCallback(
    (
      href: string,
      event?: React.MouseEvent,
      options?: { replace?: boolean; preserveScroll?: boolean },
    ) => {
      if (isModifiedClick(event)) return;
      if (event) {
        event.preventDefault();
      }

      const targetParsed = parseRoute(href, ARTICLES, POSTER_EDITIONS);
      const isTargetModal = targetParsed.kind === 'article' || targetParsed.kind === 'poster';
      const isCurrentModal = route.kind === 'article' || route.kind === 'poster';

      try {
        // Save current scroll position on the current history entry before leaving a non-modal page
        if (!isCurrentModal) {
          const prevState = (window.history.state ?? {}) as HistoryRouteState;
          window.history.replaceState(
            { ...prevState, scrollY: window.scrollY },
            '',
            window.location.pathname + window.location.search,
          );
        }

        const nextBackgroundUrl = isCurrentModal ? backgroundUrl : currentUrl;
        const nextState: HistoryRouteState = isTargetModal
          ? {
              fromInAppModal: true,
              backgroundUrl: nextBackgroundUrl,
              scrollY: window.scrollY,
            }
          : { scrollY: 0 };

        if (options?.replace) {
          window.history.replaceState(nextState, '', href);
        } else {
          window.history.pushState(nextState, '', href);
        }
      } catch {
        // Ignore history restrictions in sandboxed environments.
      }

      setCurrentUrl(href);

      if (!isTargetModal) {
        setBackgroundUrl(href);
        if (!options?.preserveScroll) {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      } else if (!isCurrentModal) {
        setBackgroundUrl(currentUrl);
      }
    },
    [route.kind, backgroundUrl, currentUrl],
  );

  const handleToggleLocale = useCallback(() => {
    const nextLocale = locale === 'en' ? 'zh' : 'en';
    setLocale(nextLocale);

    const stripLangParam = (url: string) => {
      const [pathPart, searchPart = ''] = url.split('?');
      const params = new URLSearchParams(searchPart);
      params.delete('lang');
      const qs = params.toString();
      return qs ? `${pathPart}?${qs}` : pathPart;
    };

    const nextUrl = getLocalizedPath(stripLangParam(currentUrl), nextLocale);
    const nextBgUrl = getLocalizedPath(stripLangParam(backgroundUrl), nextLocale);
    try {
      window.history.replaceState(window.history.state, '', nextUrl);
    } catch {
      // Ignore restricted history APIs.
    }
    setCurrentUrl(nextUrl);
    setBackgroundUrl(nextBgUrl);
  }, [locale, setLocale, currentUrl, backgroundUrl]);

  const handleSelectArticle = useCallback(
    (article: Article, event?: React.MouseEvent) => {
      navigateTo(getArticleCanonicalPath(article, locale), event);
    },
    [locale, navigateTo],
  );

  const handleCloseArticle = useCallback(() => {
    const state = (window.history.state ?? {}) as HistoryRouteState;
    if (state.fromInAppModal && window.history.length > 1) {
      window.history.back();
      return;
    }
    const fallbackHref = selectedArticle
      ? getSectionHref(getSectionForArticle(selectedArticle), locale)
      : getLocalizedPath('/', locale);
    navigateTo(fallbackHref, undefined, { replace: false });
  }, [selectedArticle, locale, navigateTo]);

  const handleArticleFrameChange = useCallback(
    (frameIndex: number) => {
      if (!selectedArticle) return;
      const basePath = getArticleCanonicalPath(selectedArticle, locale);
      const params = new URLSearchParams(window.location.search);
      params.delete('article');
      if (frameIndex > 0) {
        params.set('frame', String(frameIndex + 1));
      } else {
        params.delete('frame');
      }
      const qs = params.toString();
      const nextUrl = qs ? `${basePath}?${qs}` : basePath;
      if (nextUrl !== `${window.location.pathname}${window.location.search}`) {
        try {
          window.history.replaceState(window.history.state, '', nextUrl);
        } catch {
          // Ignore restricted history APIs.
        }
        setCurrentUrl(nextUrl);
      }
    },
    [selectedArticle, locale],
  );

  const handleSelectPoster = useCallback(
    (poster: PosterEdition, event?: React.MouseEvent) => {
      navigateTo(getPosterCanonicalPath(poster, locale), event);
    },
    [locale, navigateTo],
  );

  const handleNavigatePoster = useCallback(
    (direction: 'prev' | 'next') => {
      if (selectedPosterIndex === null) return;
      const nextIdx = getAdjacentPosterIndex(selectedPosterIndex, localizedPosters.length, direction);
      const nextPoster = localizedPosters[nextIdx];
      if (nextPoster) {
        navigateTo(getPosterCanonicalPath(nextPoster, locale), undefined, {
          replace: true,
          preserveScroll: true,
        });
      }
    },
    [selectedPosterIndex, localizedPosters, locale, navigateTo],
  );

  const handleClosePoster = useCallback(() => {
    const state = (window.history.state ?? {}) as HistoryRouteState;
    if (state.fromInAppModal && window.history.length > 1) {
      window.history.back();
      return;
    }
    navigateTo(getLocalizedPath('/posters', locale));
  }, [locale, navigateTo]);

  const handleSearchSubmit = useCallback(
    (query: string) => {
      const href = buildSearchHref({ q: query }, locale);
      navigateTo(href);
    },
    [locale, navigateTo],
  );

  const handleSearchQueryChange = useCallback(
    (query: string) => {
      const href = buildSearchHref(
        {
          q: query,
          type: route.searchType ?? 'all',
        },
        locale,
      );
      navigateTo(href, undefined, { replace: true, preserveScroll: true });
    },
    [route.searchType, locale, navigateTo],
  );

  const handleSearchTypeChange = useCallback(
    (nextType: 'all' | 'articles' | 'posters') => {
      const href = buildSearchHref(
        {
          q: route.searchQuery,
          topic: route.topic,
          type: nextType,
        },
        locale,
      );
      navigateTo(href, undefined, { replace: true, preserveScroll: true });
    },
    [route.searchQuery, route.topic, locale, navigateTo],
  );

  const handleSelectTopic = useCallback(
    (topic: string) => {
      navigateTo(buildSearchHref({ topic }, locale));
    },
    [locale, navigateTo],
  );

  const handleCycleThemeMode = useCallback(() => {
    setThemeMode((prev) => getNextThemeMode(prev));
  }, []);

  const handleToggleSave = useCallback((articleId: string) => {
    setSavedIds((prev) => toggleSavedArticleId(prev, articleId));
  }, []);

  const handleRegisterSubscriber = (
    email: string,
    frequency: AlertFrequency,
    source: 'header-modal',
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

  const handleSelectCampusPartition = useCallback(
    (sub: CampusSubSection | 'all') => {
      setActiveCampusSub(sub);
      if (backgroundRoute.kind === 'section' && backgroundRoute.section === 'campus') {
        const rawHref = sub === 'all' ? '/campus' : `/campus?division=${sub}`;
        navigateTo(getLocalizedPath(rawHref, locale), undefined, {
          replace: true,
          preserveScroll: true,
        });
      }
    },
    [backgroundRoute.kind, backgroundRoute.section, locale, navigateTo],
  );

  const handleSelectEssayPartition = useCallback(
    (filter: PhotoEssayFilter) => {
      setActiveEssayFilter(filter);
      if (backgroundRoute.kind === 'section' && backgroundRoute.section === 'cityscapes') {
        const rawHref = filter === 'all' ? '/photo-essays' : `/photo-essays?category=${filter}`;
        navigateTo(getLocalizedPath(rawHref, locale), undefined, {
          replace: true,
          preserveScroll: true,
        });
      }
    },
    [backgroundRoute.kind, backgroundRoute.section, locale, navigateTo],
  );

  // Derived section data
  const allChronologicalArticles = useMemo(
    () => getAllChronologicalArticles(localizedArticles),
    [localizedArticles],
  );

  const campusFilteredArticles = useMemo(
    () => getCampusArticles(localizedArticles, activeCampusSub),
    [localizedArticles, activeCampusSub],
  );

  const campusLayout = useMemo(() => {
    if (activeCampusSub === 'all') {
      const lead = campusFilteredArticles[0] ?? null;
      const secondaryLead = campusFilteredArticles[1] ?? null;
      const compact = campusFilteredArticles.slice(2, 10);
      return { lead, secondaryLead, compact };
    }
    return getChannelLayout(localizedArticles, activeCampusSub);
  }, [activeCampusSub, campusFilteredArticles, localizedArticles]);

  const campusAdditional = useMemo(() => {
    const shownIds = new Set(
      [
        campusLayout.lead?.id,
        campusLayout.secondaryLead?.id,
        ...campusLayout.compact.map((item) => item.id),
      ].filter((id): id is string => Boolean(id)),
    );
    return campusFilteredArticles.filter((a) => !shownIds.has(a.id));
  }, [campusFilteredArticles, campusLayout]);

  const filteredCityscapeArticles = useMemo(() => {
    const cityArticles = localizedArticles.filter((a) => a.channel === 'cityscapes');
    if (activeEssayFilter === 'all') return cityArticles;
    return cityArticles.filter((a) => a.essaySubCategory === activeEssayFilter);
  }, [localizedArticles, activeEssayFilter]);

  const cityscapesLayout = useMemo(
    () => getChannelLayout(filteredCityscapeArticles, 'cityscapes'),
    [filteredCityscapeArticles],
  );

  const currentCampusMeta = useMemo(
    () => campusPartitions.find((item) => item.id === activeCampusSub) ?? campusPartitions[0],
    [campusPartitions, activeCampusSub],
  );

  const currentEssayMeta = useMemo(
    () =>
      photoEssayPartitions.find((item) => item.id === activeEssayFilter) ?? photoEssayPartitions[0],
    [photoEssayPartitions, activeEssayFilter],
  );

  const allAuthors = useMemo(
    () => getAllAuthors(localizedArticles, localizedPosters),
    [localizedArticles, localizedPosters],
  );

  const activeAuthorProfile = useMemo(() => {
    if (backgroundRoute.kind !== 'author' || !backgroundRoute.authorSlug) return null;
    return allAuthors.find((a) => a.slug === backgroundRoute.authorSlug) ?? null;
  }, [backgroundRoute, allAuthors]);

  // Unified bilingual search across EN + ZH articles and STORMFRAME posters
  const searchResults = useMemo(() => {
    if (backgroundRoute.kind !== 'search') {
      return { articles: [] as Article[], posters: [] as PosterEdition[] };
    }
    return searchNewsroom(articlesEn, articlesZh, postersEn, postersZh, locale, {
      query: backgroundRoute.searchQuery,
      topic: backgroundRoute.topic,
      type: backgroundRoute.searchType ?? 'all',
    });
  }, [backgroundRoute, articlesEn, articlesZh, postersEn, postersZh, locale]);

  const savedArticles = useMemo(
    () => localizedArticles.filter((article) => savedIds.includes(article.id)),
    [localizedArticles, savedIds],
  );

  const relatedArticles = useMemo(() => {
    if (!selectedArticle) return [];
    const byId = new Map(localizedArticles.map((a) => [a.id, a]));
    const explicit = (selectedArticle.relatedArticleIds ?? [])
      .map((id) => byId.get(id))
      .filter((item): item is Article => Boolean(item && item.id !== selectedArticle.id));

    if (explicit.length > 0) return explicit.slice(0, 4);

    return localizedArticles
      .filter(
        (a) =>
          a.id !== selectedArticle.id && a.primarySection === selectedArticle.primarySection,
      )
      .slice(0, 3);
  }, [selectedArticle, localizedArticles]);

  const navSectionById = useMemo(
    () => new Map(localizedNavSections.map((s) => [s.id, s])),
    [localizedNavSections],
  );

  const headerActiveSection: HeaderActiveSection = useMemo(() => {
    if (route.kind === 'article' && route.section) return route.section;
    if (route.kind === 'poster') return 'posters';
    switch (backgroundRoute.kind) {
      case 'home':
        return 'front-page';
      case 'section':
        return backgroundRoute.section ?? 'front-page';
      case 'about':
        return 'about';
      case 'contact':
        return 'contact';
      case 'selected-coverage':
        return 'selected-coverage';
      case 'search':
        return 'search';
      case 'saved':
        return 'saved';
      case 'author':
        return 'author';
      case 'not-found':
        return 'not-found';
      default:
        return 'front-page';
    }
  }, [route.kind, route.section, backgroundRoute]);

  const renderMainView = () => {
    switch (backgroundRoute.kind) {
      case 'about':
        return (
          <AboutPage
            authors={allAuthors}
            articleCount={ARTICLES.length}
            posterCount={POSTER_EDITIONS.length}
            onNavigate={navigateTo}
          />
        );

      case 'contact':
        return (
          <ContactPage
            initialTopic={backgroundRoute.contactTopic}
            initialReferenceUrl={backgroundRoute.contactRefUrl}
            initialFrame={backgroundRoute.contactFrame}
            onNavigate={navigateTo}
          />
        );

      case 'selected-coverage':
        return (
          <SelectedCoveragePage
            articles={localizedArticles}
            onNavigate={navigateTo}
            onSelectArticle={handleSelectArticle}
          />
        );

      case 'author':
        return activeAuthorProfile ? (
          <AuthorPage
            author={activeAuthorProfile}
            onNavigate={navigateTo}
            onSelectArticle={handleSelectArticle}
            onSelectPoster={handleSelectPoster}
          />
        ) : (
          <NotFoundPage attemptedPath={backgroundRoute.pathname} onNavigate={navigateTo} />
        );

      case 'saved':
        return (
          <FilteredFeedView
            title={t.savedReadingListTitle}
            subtitle={t.personalArchiveSubtitle}
            note={t.savedLocalNote}
            articles={savedArticles}
            onSelectArticle={handleSelectArticle}
            onNavigate={navigateTo}
            onClearFilter={() => navigateTo(getLocalizedPath('/', locale))}
          />
        );

      case 'search': {
        const hasQuery = Boolean(backgroundRoute.searchQuery?.trim());
        const hasTopic = Boolean(backgroundRoute.topic?.trim());
        const title = hasQuery
          ? `“${backgroundRoute.searchQuery?.trim()}”`
          : hasTopic
            ? backgroundRoute.topic!.trim()
            : locale === 'zh'
              ? '全站搜索'
              : 'Search the Newsroom';
        const subtitle = hasTopic ? t.topicArchiveSubtitle : t.searchResultsSubtitle;
        return (
          <FilteredFeedView
            title={title}
            subtitle={subtitle}
            articles={searchResults.articles}
            posters={searchResults.posters}
            showSearchControls
            searchQuery={backgroundRoute.searchQuery ?? ''}
            searchType={backgroundRoute.searchType ?? 'all'}
            onSearchQueryChange={handleSearchQueryChange}
            onSearchTypeChange={handleSearchTypeChange}
            onSelectArticle={handleSelectArticle}
            onSelectPoster={handleSelectPoster}
            onNavigate={navigateTo}
            onClearFilter={() => navigateTo(getLocalizedPath('/', locale))}
          />
        );
      }

      case 'not-found':
        return <NotFoundPage attemptedPath={route.pathname} onNavigate={navigateTo} />;

      case 'section': {
        const sec = backgroundRoute.section;

        if (sec === 'pro-sports') {
          return (
            <ProSportsSectionView
              articles={localizedArticles}
              activeTeamId={backgroundRoute.proTeamId}
              onSelectArticle={handleSelectArticle}
              onNavigate={navigateTo}
            />
          );
        }

        if (sec === 'ubc') {
          return (
            <UbcSectionView
              articles={localizedArticles}
              activeSportId={backgroundRoute.ubcSportId}
              onSelectArticle={handleSelectArticle}
              onNavigate={navigateTo}
            />
          );
        }

        if (sec === 'supporter-culture') {
          return (
            <SupporterCultureView
              articles={localizedArticles}
              featureSlug={backgroundRoute.supporterFeatureSlug}
              activeTopicId={backgroundRoute.supporterTopicId}
              onSelectArticle={handleSelectArticle}
              onNavigate={navigateTo}
            />
          );
        }

        if (sec === 'campus' && campusLayout.lead) {
          const moreTitle =
            locale === 'zh'
              ? `${t.moreInPrefix}${currentCampusMeta.label}`
              : `${t.moreInPrefix} ${currentCampusMeta.label}`;
          return (
            <div>
              <ChannelSectionBlock
                sectionId="campus"
                title={navSectionById.get('campus')?.label ?? t.campus}
                deskNote={currentCampusMeta.deskNote}
                leadStory={campusLayout.lead}
                secondaryLeadStory={campusLayout.secondaryLead}
                compactStories={campusLayout.compact}
                onSelectArticle={handleSelectArticle}
                isStandaloneView
                partitions={campusPartitions}
                activePartition={activeCampusSub}
                onSelectPartition={handleSelectCampusPartition}
                partitionsAriaLabel={t.campusDivisionsAria}
              />
              {campusAdditional.length > 0 && (
                <>
                  <div role="separator" className="border-t border-[var(--border-hairline)]" />
                  <FilteredFeedView
                    title={moreTitle}
                    subtitle={t.archiveSubtitle}
                    articles={campusAdditional}
                    isEmbedded
                    onSelectArticle={handleSelectArticle}
                    onNavigate={navigateTo}
                    onClearFilter={() => navigateTo(getLocalizedPath('/', locale))}
                  />
                </>
              )}
            </div>
          );
        }

        if (sec === 'latest') {
          return (
            <FilteredFeedView
              title={
                navSectionById.get('latest')?.label ??
                (locale === 'zh' ? '近期活动' : 'Recent Events')
              }
              subtitle={
                navSectionById.get('latest')?.deskNote ??
                (locale === 'zh'
                  ? '按比赛与拍摄时间倒序排列的全部原创报道。'
                  : 'Chronological index of verified PGPA visual dispatches.')
              }
              articles={allChronologicalArticles}
              onSelectArticle={handleSelectArticle}
              onNavigate={navigateTo}
              onClearFilter={() => navigateTo(getLocalizedPath('/', locale))}
            />
          );
        }

        if (sec === 'posters') {
          return (
            <PosterGallerySection
              posters={localizedPosters}
              isStandaloneView
              onSelectPoster={handleSelectPoster}
            />
          );
        }

        if (sec === 'cityscapes' && cityscapesLayout.lead) {
          const additional = getAdditionalChannelArticles(
            filteredCityscapeArticles,
            'cityscapes',
            cityscapesLayout,
          );
          const moreTitle =
            locale === 'zh'
              ? `${t.moreInPrefix}${navSectionById.get('cityscapes')?.label ?? '城市景观'}`
              : `${t.moreInPrefix} ${navSectionById.get('cityscapes')?.label ?? 'Cityscapes'}`;
          return (
            <div>
              <ChannelSectionBlock
                sectionId="cityscapes"
                title={navSectionById.get('cityscapes')?.label ?? 'Cityscapes'}
                deskNote={currentEssayMeta.deskNote}
                leadStory={cityscapesLayout.lead}
                secondaryLeadStory={cityscapesLayout.secondaryLead}
                compactStories={cityscapesLayout.compact}
                onSelectArticle={handleSelectArticle}
                isStandaloneView
                partitions={photoEssayPartitions}
                activePartition={activeEssayFilter}
                onSelectPartition={handleSelectEssayPartition}
                partitionsAriaLabel={t.photoEssayFiltersAria}
              />
              {additional.length > 0 && (
                <>
                  <div role="separator" className="border-t border-[var(--border-hairline)]" />
                  <FilteredFeedView
                    title={moreTitle}
                    subtitle={t.archiveSubtitle}
                    articles={additional}
                    isEmbedded
                    onSelectArticle={handleSelectArticle}
                    onNavigate={navigateTo}
                    onClearFilter={() => navigateTo(getLocalizedPath('/', locale))}
                  />
                </>
              )}
            </div>
          );
        }

        return <NotFoundPage attemptedPath={backgroundRoute.pathname} onNavigate={navigateTo} />;
      }

      case 'home':
      default:
        return (
          <FrontPageView
            articles={localizedArticles}
            posters={localizedPosters}
            onSelectArticle={handleSelectArticle}
            onSelectPoster={handleSelectPoster}
            onNavigate={navigateTo}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Main editorial shell — marked inert when any modal/dialog is open to keep keyboard Tab trapped inside */}
      <div ref={backgroundShellRef}>
        <Header
          sections={localizedNavSections}
          activeSection={headerActiveSection}
          activeProTeamId={backgroundRoute.proTeamId}
          activeCampusSub={activeCampusSub}
          activeUbcSportId={backgroundRoute.ubcSportId}
          availableUbcSports={availableUbcSports}
          activeSupporterFeatureSlug={backgroundRoute.supporterFeatureSlug}
          searchQuery={route.kind === 'search' ? route.searchQuery ?? '' : ''}
          savedCount={savedIds.length}
          themeMode={themeMode}
          onCycleThemeMode={handleCycleThemeMode}
          onToggleLocale={handleToggleLocale}
          onNavigate={navigateTo}
          onSearchSubmit={handleSearchSubmit}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 focus:outline-none"
        >
          {renderMainView()}
        </main>

        <Footer
          sections={localizedNavSections}
          savedCount={savedIds.length}
          activeSubscriber={activeSubscriber}
          onNavigate={navigateTo}
          onOpenSubscribe={() => setSubscribeOpen(true)}
        />
      </div>

      <ArticleModal
        article={selectedArticle}
        relatedArticles={relatedArticles}
        initialFrameIndex={route.frameIndex ?? 0}
        isSaved={selectedArticle ? savedIds.includes(selectedArticle.id) : false}
        onToggleSave={handleToggleSave}
        onClose={handleCloseArticle}
        onNavigate={navigateTo}
        onSelectArticle={handleSelectArticle}
        onSelectTopic={handleSelectTopic}
        onFrameChange={handleArticleFrameChange}
      />

      <PosterLightboxModal
        poster={selectedPoster}
        currentIndex={selectedPosterIndex ?? 0}
        totalCount={localizedPosters.length}
        onNavigate={handleNavigatePoster}
        onNavigateUrl={navigateTo}
        onClose={handleClosePoster}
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
        onOpenSiteSearch={(query) => {
          setAssistantOpen(false);
          navigateTo(buildSearchHref({ q: query }, locale));
        }}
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
