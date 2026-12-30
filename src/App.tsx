import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ARTICLES, NAV_SECTIONS } from './data/articles';
import { POSTER_EDITIONS } from './data/curatedArchive';
import type {
  AlertFrequency,
  Article,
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
  sortArticlesByDateDesc,
  toggleSavedArticleId,
} from './utils/editorialLogic';
import {
  findMatchingActiveSchools,
  getSmartRelatedArticles,
  isActiveSchoolLifeSchoolSlug,
  isActiveVssaaSchoolSlug,
} from './utils/vssaaLogic';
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
import { VssaaSectionView } from './components/VssaaSectionView';
import { SchoolLifeSectionView } from './components/SchoolLifeSectionView';
import { UbcSectionView } from './components/UbcSectionView';
import { ChannelSectionBlock, type SectionPartitionOption } from './components/ChannelSectionBlock';
import { PosterGallerySection } from './components/PosterGallerySection';
import { FilteredFeedView } from './components/FilteredFeedView';
import { Footer } from './components/Footer';
import { LocaleProvider, useLocale } from './i18n/LocaleContext';
import {
  localizeArticles,
  localizeNavSections,
  localizePosters,
} from './i18n/translations';

const SupporterCultureView = lazy(() =>
  import('./components/SupporterCultureView').then((m) => ({ default: m.SupporterCultureView })),
);
const ContributePage = lazy(() =>
  import('./components/ContributePage').then((m) => ({ default: m.ContributePage })),
);
const AboutPage = lazy(() =>
  import('./components/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const ContactPage = lazy(() =>
  import('./components/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const SelectedCoveragePage = lazy(() =>
  import('./components/SelectedCoveragePage').then((m) => ({ default: m.SelectedCoveragePage })),
);
const AuthorPage = lazy(() =>
  import('./components/AuthorPage').then((m) => ({ default: m.AuthorPage })),
);
const NotFoundPage = lazy(() =>
  import('./components/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);
const ArticleModal = lazy(() =>
  import('./components/ArticleModal').then((m) => ({ default: m.ArticleModal })),
);
const PosterLightboxModal = lazy(() =>
  import('./components/PosterLightboxModal').then((m) => ({ default: m.PosterLightboxModal })),
);
const SubscribeModal = lazy(() =>
  import('./components/SubscribeModal').then((m) => ({ default: m.SubscribeModal })),
);
const NewsroomAssistantDrawer = lazy(() =>
  import('./components/NewsroomAssistantDrawer').then((m) => ({
    default: m.NewsroomAssistantDrawer,
  })),
);

const SAVED_STORAGE_KEY = 'pg_visual_newsroom_saved_v1';
const SUBSCRIBERS_STORAGE_KEY = 'pg_visual_newsroom_subscribers_v1';
const THEME_STORAGE_KEY = 'pg_visual_newsroom_theme_v1';

interface HistoryRouteState {
  scrollY?: number;
  openedFromList?: boolean;
  returnHref?: string;
  returnScrollY?: number;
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

function RouteFallback() {
  return (
    <div className="py-16 text-center font-mono text-xs text-[var(--text-muted)]" aria-busy="true">
      Loading…
    </div>
  );
}

function NewsroomApp() {
  const { locale, setLocale, t } = useLocale();
  const [currentUrl, setCurrentUrl] = useState<string>(getCurrentBrowserUrl);
  const [backgroundUrl, setBackgroundUrl] = useState<string>(() => {
    const initial = getCurrentBrowserUrl();
    const parsed = parseRoute(initial, ARTICLES, POSTER_EDITIONS);
    const initialLocale = parsed.langParam ?? (parsed.isChinesePath ? 'zh' : 'en');
    if (parsed.kind === 'article' && parsed.section) {
      return getSectionHref(parsed.section, initialLocale);
    }
    if (parsed.kind === 'poster') {
      return getLocalizedPath('/posters', initialLocale);
    }
    return initial;
  });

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

  // Keep essay filter and canonical locale URLs synced on direct navigation or legacy ?lang= params
  useEffect(() => {
    if (route.essayCategory) {
      setActiveEssayFilter(route.essayCategory);
    }
    const targetLocale = route.langParam ?? (route.isChinesePath ? 'zh' : 'en');
    if (targetLocale !== locale) {
      setLocale(targetLocale);
    }
    if (route.hasExplicitLangQuery) {
      const normalizedUrl = getLocalizedPath(currentUrl, targetLocale);
      if (normalizedUrl !== currentUrl) {
        try {
          window.history.replaceState(window.history.state, '', normalizedUrl);
        } catch {
          // Ignore restricted history APIs.
        }
        setCurrentUrl(normalizedUrl);
      }
    }
  }, [route.essayCategory, route.hasExplicitLangQuery, route.isChinesePath, route.langParam, locale, setLocale, currentUrl]);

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

  const photoEssayPartitions = useMemo<SectionPartitionOption<PhotoEssayFilter>[]>(
    () => [
      {
        id: 'all',
        label: locale === 'zh' ? '全部作品' : 'All',
        deskNote:
          locale === 'zh'
            ? '涵盖大温哥华、西雅图、北京、上海与长沙的城市航拍与自然风光单幅纪实。'
            : 'Urban aerial frames and natural landscapes from Metro Vancouver, Seattle, Beijing, Shanghai and Changsha.',
      },
      {
        id: 'urban',
        label: locale === 'zh' ? '城市与航拍' : 'Urban & Aerial',
        deskNote:
          locale === 'zh'
            ? '聚焦温哥华港湾航拍、狮门大桥、西雅图天际线、北京工体、上海外滩与长沙橘子洲头的城市建筑影像。'
            : 'Aerial frames and street scenes from Vancouver, Burrard Inlet, Seattle, Beijing, Shanghai and Changsha.',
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
    upsertMetaTag('property', 'og:image:alt', seo.ogImageAlt);
    if (seo.ogImageWidth) upsertMetaTag('property', 'og:image:width', String(seo.ogImageWidth));
    if (seo.ogImageHeight) upsertMetaTag('property', 'og:image:height', String(seo.ogImageHeight));
    if (seo.ogImageType) upsertMetaTag('property', 'og:image:type', seo.ogImageType);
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
    upsertMetaTag('name', 'twitter:image:alt', seo.ogImageAlt);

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

  // Central SPA navigator preserving real browser history and accurate modal return targets
  const navigateTo = useCallback(
    (
      href: string,
      event?: React.MouseEvent,
      options?: { replace?: boolean; preserveScroll?: boolean; restoreScrollY?: number },
    ) => {
      if (isModifiedClick(event)) return;
      if (event) {
        event.preventDefault();
      }

      const targetParsed = parseRoute(href, ARTICLES, POSTER_EDITIONS);
      const isTargetModal = targetParsed.kind === 'article' || targetParsed.kind === 'poster';
      const isCurrentModal = route.kind === 'article' || route.kind === 'poster';

      try {
        const prevState = (window.history.state ?? {}) as HistoryRouteState;

        // Save current scroll position on the current history entry before leaving a non-modal page
        if (!isCurrentModal) {
          window.history.replaceState(
            { ...prevState, scrollY: window.scrollY },
            '',
            window.location.pathname + window.location.search,
          );
        }

        let nextState: HistoryRouteState;
        if (isTargetModal) {
          if (isCurrentModal) {
            // Preserve original list origin (if any) without ever fabricating openedFromList on direct deep links
            nextState = {
              openedFromList: Boolean(prevState.openedFromList),
              returnHref: prevState.returnHref,
              returnScrollY: prevState.returnScrollY,
              backgroundUrl: prevState.backgroundUrl ?? backgroundUrl,
              scrollY: prevState.returnScrollY ?? window.scrollY,
            };
          } else {
            nextState = {
              openedFromList: true,
              returnHref: currentUrl,
              returnScrollY: window.scrollY,
              backgroundUrl: currentUrl,
              scrollY: window.scrollY,
            };
          }
        } else {
          nextState = { scrollY: options?.restoreScrollY ?? 0 };
        }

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
        if (typeof options?.restoreScrollY === 'number') {
          const targetY = options.restoreScrollY;
          window.requestAnimationFrame(() => {
            window.scrollTo({ top: targetY, behavior: 'auto' });
          });
        } else if (!options?.preserveScroll) {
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

    const nextUrl = getLocalizedPath(currentUrl, nextLocale);
    const nextBgUrl = getLocalizedPath(backgroundUrl, nextLocale);
    try {
      const prevState = (window.history.state ?? {}) as HistoryRouteState;
      const updatedState: HistoryRouteState = {
        ...prevState,
        ...(prevState.returnHref
          ? { returnHref: getLocalizedPath(prevState.returnHref, nextLocale) }
          : {}),
        ...(prevState.backgroundUrl
          ? { backgroundUrl: getLocalizedPath(prevState.backgroundUrl, nextLocale) }
          : {}),
      };
      window.history.replaceState(updatedState, '', nextUrl);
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
    if (state.openedFromList && state.returnHref) {
      const localizedReturn = getLocalizedPath(state.returnHref, locale);
      navigateTo(localizedReturn, undefined, {
        replace: false,
        restoreScrollY: typeof state.returnScrollY === 'number' ? state.returnScrollY : 0,
      });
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
      params.delete('clip');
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

  const handleArticleClipChange = useCallback(
    (clipIndex: number) => {
      if (!selectedArticle) return;
      const basePath = getArticleCanonicalPath(selectedArticle, locale);
      const params = new URLSearchParams(window.location.search);
      params.delete('article');
      params.delete('frame');
      if (clipIndex > 0) {
        params.set('clip', String(clipIndex + 1));
      } else {
        params.delete('clip');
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
    if (state.openedFromList && state.returnHref) {
      const localizedReturn = getLocalizedPath(state.returnHref, locale);
      navigateTo(localizedReturn, undefined, {
        replace: false,
        restoreScrollY: typeof state.returnScrollY === 'number' ? state.returnScrollY : 0,
      });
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

  const filteredCityscapeArticles = useMemo(() => {
    const cityArticles = localizedArticles.filter((a) => a.channel === 'cityscapes');
    if (activeEssayFilter === 'all') return cityArticles;
    return cityArticles.filter((a) => a.essaySubCategory === activeEssayFilter);
  }, [localizedArticles, activeEssayFilter]);

  const cityscapesLayout = useMemo(
    () => getChannelLayout(filteredCityscapeArticles, 'cityscapes'),
    [filteredCityscapeArticles],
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
      return {
        articles: [] as Article[],
        posters: [] as PosterEdition[],
        totalArticlesCount: 0,
        totalPostersCount: 0,
      };
    }
    return searchNewsroom(articlesEn, articlesZh, postersEn, postersZh, locale, {
      query: backgroundRoute.searchQuery,
      topic: backgroundRoute.topic,
      type: backgroundRoute.searchType ?? 'all',
    });
  }, [backgroundRoute, articlesEn, articlesZh, postersEn, postersZh, locale]);

  const matchingSearchSchools = useMemo(() => {
    if (backgroundRoute.kind !== 'search' || !backgroundRoute.searchQuery?.trim()) {
      return [];
    }
    return findMatchingActiveSchools(backgroundRoute.searchQuery, localizedArticles);
  }, [backgroundRoute.kind, backgroundRoute.searchQuery, localizedArticles]);

  const savedArticles = useMemo(
    () =>
      sortArticlesByDateDesc(
        localizedArticles.filter((article) => savedIds.includes(article.id)),
      ),
    [localizedArticles, savedIds],
  );

  const relatedArticles = useMemo(() => {
    if (!selectedArticle) return [];
    return getSmartRelatedArticles(selectedArticle, localizedArticles, 4);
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
      case 'contribute':
        return 'contribute';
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
            initialClip={backgroundRoute.contactClip}
            onNavigate={navigateTo}
          />
        );

      case 'contribute':
        return <ContributePage onNavigate={navigateTo} />;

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
            isSavedView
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
            totalArticlesCount={searchResults.totalArticlesCount}
            totalPostersCount={searchResults.totalPostersCount}
            matchingSchools={matchingSearchSchools}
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

        if (sec === 'vssaa') {
          if (
            backgroundRoute.vssaaSchoolSlug &&
            !isActiveVssaaSchoolSlug(localizedArticles, backgroundRoute.vssaaSchoolSlug)
          ) {
            return <NotFoundPage attemptedPath={backgroundRoute.pathname} onNavigate={navigateTo} />;
          }
          return (
            <VssaaSectionView
              articles={localizedArticles}
              schoolSlug={backgroundRoute.vssaaSchoolSlug}
              filters={backgroundRoute.vssaaFilters ?? {}}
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

        if (sec === 'campus') {
          if (
            backgroundRoute.schoolLifeSchoolSlug &&
            !isActiveSchoolLifeSchoolSlug(localizedArticles, backgroundRoute.schoolLifeSchoolSlug)
          ) {
            return <NotFoundPage attemptedPath={backgroundRoute.pathname} onNavigate={navigateTo} />;
          }
          return (
            <SchoolLifeSectionView
              articles={localizedArticles}
              schoolSlug={backgroundRoute.schoolLifeSchoolSlug}
              activeCategory={backgroundRoute.schoolLifeCategory ?? 'all'}
              onSelectArticle={handleSelectArticle}
              onNavigate={navigateTo}
            />
          );
        }

        if (sec === 'latest') {
          return (
            <FilteredFeedView
              title={
                navSectionById.get('latest')?.label ??
                (locale === 'zh' ? '最新报道' : 'Latest Coverage')
              }
              subtitle={
                navSectionById.get('latest')?.deskNote ??
                (locale === 'zh'
                  ? '按比赛与拍摄时间倒序排列的全部原创报道。'
                  : 'Chronological index of verified PGPA visual dispatches.')
              }
              articles={allChronologicalArticles}
              enablePagination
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
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] overflow-x-clip">
      {/* Main editorial shell — marked inert when any modal/dialog is open to keep keyboard Tab trapped inside */}
      <div ref={backgroundShellRef}>
        <Header
          sections={localizedNavSections}
          activeSection={headerActiveSection}
          activeProTeamId={backgroundRoute.proTeamId}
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
          <Suspense fallback={<RouteFallback />}>{renderMainView()}</Suspense>
        </main>

        <Footer
          sections={localizedNavSections}
          savedCount={savedIds.length}
          activeSubscriber={activeSubscriber}
          onNavigate={navigateTo}
          onOpenSubscribe={() => setSubscribeOpen(true)}
        />
      </div>

      {selectedArticle && (
        <Suspense fallback={null}>
          <ArticleModal
            article={selectedArticle}
            allArticles={localizedArticles}
            relatedArticles={relatedArticles}
            initialFrameIndex={route.frameIndex ?? 0}
            initialClipIndex={route.clipIndex ?? 0}
            isSaved={savedIds.includes(selectedArticle.id)}
            onToggleSave={handleToggleSave}
            onClose={handleCloseArticle}
            onNavigate={navigateTo}
            onSelectArticle={handleSelectArticle}
            onSelectTopic={handleSelectTopic}
            onFrameChange={handleArticleFrameChange}
            onClipChange={handleArticleClipChange}
            onToggleLocale={handleToggleLocale}
          />
        </Suspense>
      )}

      {selectedPoster && (
        <Suspense fallback={null}>
          <PosterLightboxModal
            poster={selectedPoster}
            currentIndex={selectedPosterIndex ?? 0}
            totalCount={localizedPosters.length}
            onNavigate={handleNavigatePoster}
            onNavigateUrl={navigateTo}
            onToggleLocale={handleToggleLocale}
            onClose={handleClosePoster}
          />
        </Suspense>
      )}

      {subscribeOpen && (
        <Suspense fallback={null}>
          <SubscribeModal
            isOpen={subscribeOpen}
            activeSubscriber={activeSubscriber}
            subscriberCount={subscribers.length}
            onSubscribe={handleRegisterSubscriber}
            onUnsubscribe={handleRemoveSubscriber}
            onClose={() => setSubscribeOpen(false)}
          />
        </Suspense>
      )}

      {assistantOpen && (
        <Suspense fallback={null}>
          <NewsroomAssistantDrawer
            isOpen={assistantOpen}
            initialPrompt={null}
            onOpenSiteSearch={(query) => {
              setAssistantOpen(false);
              navigateTo(buildSearchHref({ q: query }, locale));
            }}
            onClose={() => setAssistantOpen(false)}
          />
        </Suspense>
      )}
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
