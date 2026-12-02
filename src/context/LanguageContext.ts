import { createContext, useContext } from 'react';
import type { Language } from '../data/translations';

export interface LanguageContextValue {
  lang: Language;
  isRtl: boolean;
  dir: 'ltr' | 'rtl';
  toggleLang: () => void;
  t: (text: string) => string;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
