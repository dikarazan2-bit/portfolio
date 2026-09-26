import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext({
  language: 'id',
  setLanguage: () => {},
  t: translations.id,
  toggleLanguage: () => {}
});

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_lang');
      return saved === 'en' ? 'en' : 'id';
    } catch (e) {
      return 'id';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('portfolio_lang', language);
    } catch (e) {}
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'id' ? 'en' : 'id'));
  };

  const t = translations[language] || translations.id;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
