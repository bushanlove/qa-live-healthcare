import { createI18n } from 'vue-i18n';
import zh from './locales/zh.json';
import en from './locales/en.json';
import ru from './locales/ru.json';
import ko from './locales/ko.json';

const STORAGE_KEY = 'locale';
const SUPPORTED_LOCALES = ['zh', 'en', 'ru', 'ko'] as const;
const DEFAULT_LOCALE = 'zh';
const TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

type SupportedLocale = typeof SUPPORTED_LOCALES[number];

function isSupportedLocale(locale: string): locale is SupportedLocale {
  return SUPPORTED_LOCALES.includes(locale as SupportedLocale);
}

/** Safe localStorage wrapper */
const safeStorage = {
  getItem(key: string): string | null {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  setItem(key: string, value: string): void {
    try { localStorage.setItem(key, value); } catch { /* ignore */ }
  },
  removeItem(key: string): void {
    try { localStorage.removeItem(key); } catch { /* ignore */ }
  },
};

/** Read stored locale from localStorage with TTL check */
function getStoredLocale(): string | null {
  const raw = safeStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    if (typeof data !== 'object' || !data.locale || !data.timestamp) {
      safeStorage.removeItem(STORAGE_KEY);
      return null;
    }
    if (Date.now() - data.timestamp > TTL_MS) {
      safeStorage.removeItem(STORAGE_KEY);
      return null;
    }
    if (isSupportedLocale(data.locale)) {
      return data.locale;
    }
    safeStorage.removeItem(STORAGE_KEY);
    return null;
  } catch {
    safeStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

/** Persist locale to localStorage with timestamp */
function setStoredLocale(locale: string): void {
  safeStorage.setItem(STORAGE_KEY, JSON.stringify({
    locale,
    timestamp: Date.now(),
  }));
}

/** Detect browser language and match against supported locales */
function detectBrowserLocale(): string {
  const browserLang = navigator.language || '';
  const primarySubtag = browserLang.split('-')[0].toLowerCase();
  if (isSupportedLocale(primarySubtag)) {
    return primarySubtag;
  }
  return DEFAULT_LOCALE;
}

/** Resolve the initial locale: stored → browser → default */
function resolveInitialLocale(): string {
  return getStoredLocale() || detectBrowserLocale();
}

const i18n = createI18n({
  legacy: false,
  locale: resolveInitialLocale(),
  fallbackLocale: DEFAULT_LOCALE,
  messages: { zh, en, ru, ko },
  numberFormats: {
    zh: {
      decimal: {
        style: 'decimal',
        useGrouping: true,
      },
    },
    en: {
      decimal: {
        style: 'decimal',
        useGrouping: true,
      },
    },
    ru: {
      decimal: {
        style: 'decimal',
        useGrouping: true,
      },
    },
    ko: {
      decimal: {
        style: 'decimal',
        useGrouping: true,
      },
    },
  },
});

/** Change locale and persist the preference */
export function setLocale(locale: string): void {
  if (!isSupportedLocale(locale)) return;
  i18n.global.locale.value = locale;
  setStoredLocale(locale);
  document.documentElement.lang = locale;
}

/** Get current locale */
export function getLocale(): string {
  return i18n.global.locale.value;
}

export { SUPPORTED_LOCALES, DEFAULT_LOCALE, isSupportedLocale };
export default i18n;
