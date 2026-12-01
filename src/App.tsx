import type { ComponentType } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { useLenis } from './hooks/useLenis';
import { useScrollReveal } from './hooks/useScrollReveal';
import Header from './components/Header';
import HoneycombBackground from './components/HoneycombBackground';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import Home from './pages/Home';
import VetSuitePage from './pages/VetSuitePage';
import DevPage from './pages/DevPage';
import BackupPage from './pages/BackupPage';

// Páginas internas. Cualquier otra ruta muestra el inicio principal (/).
const pages: Record<string, ComponentType> = {
  '/vetsuite': VetSuitePage,
  '/desarrollo-web': DevPage,
  // Respaldo de la versión anterior del inicio, sin borrarla.
  '/backup': BackupPage,
};

const SkipLink = () => {
  const { t } = useLanguage();
  return (
    <a href="#main" className="skip-link">
      {t.nav.skip}
    </a>
  );
};

function App() {
  useLenis();
  // Todas las páginas: el contenido aparece al hacer scroll.
  useScrollReveal();
  const rawPath = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  // Enlaces viejos a /vdraft caen limpio en el nuevo inicio principal (/).
  if (rawPath === '/vdraft') {
    window.history.replaceState(null, '', `/${window.location.search}${window.location.hash}`);
  }
  const path = rawPath === '/vdraft' ? '' : rawPath;
  const Page = pages[path] ?? Home;
  const isMainHome = Page === Home;

  return (
    <LanguageProvider forcedLanguage={isMainHome ? 'es' : undefined}>
      <HoneycombBackground />
      <SkipLink />
      <Header mype={isMainHome} />
      <main id="main" tabIndex={-1}>
        <Page />
      </main>
      <Footer mype={isMainHome} />
      <ChatWidget mype={isMainHome} />
    </LanguageProvider>
  );
}

export default App;
