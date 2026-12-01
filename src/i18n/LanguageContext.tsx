import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { loadSetting, saveSetting } from '../lib/storage';
import { translations, type Language, type Translations } from './translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider = ({
  children,
  forcedLanguage,
}: {
  children: ReactNode;
  forcedLanguage?: Language;
}) => {
  const [language, setLanguageState] = useState<Language>(() =>
    loadSetting('abeeflow-lang') === 'en' ? 'en' : 'es'
  );

  const activeLanguage = forcedLanguage ?? language;

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    saveSetting('abeeflow-lang', lang);
  };

  useEffect(() => {
    document.documentElement.lang = activeLanguage;
  }, [activeLanguage]);

  return (
    <LanguageContext.Provider value={{ language: activeLanguage, setLanguage, t: translations[activeLanguage] }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
