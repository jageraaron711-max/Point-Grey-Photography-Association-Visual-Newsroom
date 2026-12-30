import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Locale } from '../types/editorial';
import { stripLocalePrefix } from '../utils/router';
import { getNextLocale, UI_STRINGS, type UIStrings } from './translations';

const LOCALE_STORAGE_KEY = 'pg_visual_newsroom_locale_v1';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: UIStrings;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'en',
  setLocale: () => {},
  toggleLocale: () => {},
  t: UI_STRINGS.en,
});

export function resolveLocaleFromUrl(pathname: string, search: string = ''): Locale {
  try {
    const params = new URLSearchParams(search);
    const urlLang = params.get('lang');
    if (urlLang === 'en' || urlLang === 'zh') {
      return urlLang;
    }
  } catch {
    // Ignore malformed query strings.
  }
  return stripLocalePrefix(pathname).isChinesePath ? 'zh' : 'en';
}

function loadLocaleFromStorage(): Locale {
  if (typeof window === 'undefined') return 'en';
  return resolveLocaleFromUrl(window.location.pathname, window.location.search);
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(loadLocaleFromStorage);

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage errors.
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => getNextLocale(prev));
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t: UI_STRINGS[locale],
    }),
    [locale, setLocale, toggleLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
