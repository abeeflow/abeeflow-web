import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react';
import { loadSetting, saveSetting } from '../lib/storage';
import { translations, type Language, type Translations } from './translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

// El idioma elegido se guarda en el navegador. El HTML generado en el
// build está en español; si la persona eligió inglés, React cambia los
// textos al cargar, sin errores de hidratación.
const STORAGE_KEY = 'abeeflow-lang';
const listeners = new Set<() => void>();
// Si el navegador bloquea el almacenamiento (modo privado), el cambio de
// idioma igual funciona mientras dure la visita.
let chosen: Language | null = null;

const readLanguage = (): Language => chosen ?? (loadSetting(STORAGE_KEY) === 'en' ? 'en' : 'es');

const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
};

const setStoredLanguage = (lang: Language) => {
  chosen = lang;
  saveSetting(STORAGE_KEY, lang);
  listeners.forEach((listener) => listener());
};

export const LanguageProvider = ({
  children,
  forcedLanguage,
}: {
  children: ReactNode;
  forcedLanguage?: Language;
}) => {
  const language = useSyncExternalStore(subscribe, readLanguage, (): Language => 'es');
  const activeLanguage = forcedLanguage ?? language;

  useEffect(() => {
    document.documentElement.lang = activeLanguage;
  }, [activeLanguage]);

  return (
    <LanguageContext.Provider value={{ language: activeLanguage, setLanguage: setStoredLanguage, t: translations[activeLanguage] }}>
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
