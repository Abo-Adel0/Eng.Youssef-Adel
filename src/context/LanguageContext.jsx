import { createContext, useContext, useEffect, useMemo } from 'react';
import { content } from '../data/content.js';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const language = 'en';

  useEffect(() => {
    localStorage.setItem('portfolio-language', 'en');
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    document.title = 'Youssef Adel | Full Stack Developer';
  }, []);

  const value = useMemo(() => ({
    language,
    setLanguage: () => {},
    t: content.en,
    direction: 'ltr'
  }), []);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
