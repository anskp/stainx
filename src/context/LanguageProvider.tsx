import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { translate, type Language } from '../data/translations';
import { LanguageContext } from './LanguageContext';

const STORAGE_KEY = 'stainxLang';

function readInitialLang(): Language {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'ar' ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(readInitialLang);
  const channelRef = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang]);

  useEffect(() => {
    const sync = (value: string | null) => {
      if (value === 'ar' || value === 'en') {
        setLang((prev) => (prev === value ? prev : value));
      }
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        sync(e.newValue);
      }
    };

    const onFocus = () => {
      try {
        sync(window.localStorage.getItem(STORAGE_KEY));
      } catch {
        // Ignore storage access errors
      }
    };

    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', onFocus);

    try {
      if ('BroadcastChannel' in window) {
        const ch = new BroadcastChannel(STORAGE_KEY);
        ch.onmessage = (e) => sync(typeof e.data === 'string' ? e.data : null);
        channelRef.current = ch;
      }
    } catch {
      // Ignore BroadcastChannel errors
    }

    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', onFocus);
      channelRef.current?.close();
      channelRef.current = null;
    };
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next: Language = prev === 'ar' ? 'en' : 'ar';
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors
      }
      try {
        channelRef.current?.postMessage(next);
      } catch {
        // Ignore BroadcastChannel errors
      }
      return next;
    });
  }, []);

  const t = useCallback((text: string) => translate(text, lang), [lang]);

  const value = useMemo(
    () => ({
      lang,
      isRtl: lang === 'ar',
      dir: (lang === 'ar' ? 'rtl' : 'ltr') as 'ltr' | 'rtl',
      toggleLang,
      t,
    }),
    [lang, toggleLang, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
