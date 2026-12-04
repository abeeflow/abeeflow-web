import { useEffect } from 'react';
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
import PrivacyPage from './pages/PrivacyPage';
import { normalizePath } from './lib/paths';

// Páginas internas. Cualquier otra ruta muestra el inicio principal (/).
const pages: Record<string, ComponentType> = {
  '/vetsuite': VetSuitePage,
  '/desarrollo-web': DevPage,
  // Respaldo de la versión anterior del inicio, sin borrarla.
  '/backup': BackupPage,
  '/politica-de-privacidad': PrivacyPage,
};

const SkipLink = () => {
  const { t } = useLanguage();
  return (
    <a href="#main" className="skip-link">
      {t.nav.skip}
    </a>
  );
};

interface AppProps {
  // Ruta a mostrar. En el navegador sale de la barra de direcciones; al
  // generar el HTML de cada página en el build se pasa a mano.
  path?: string;
}

function App({ path: pathProp }: AppProps) {
  useLenis();
  // Todas las páginas: el contenido aparece al hacer scroll.
  useScrollReveal();
  const rawPath = normalizePath(pathProp ?? window.location.pathname);
  const path = rawPath === '/vdraft' ? '' : rawPath;
  const Page = pages[path] ?? Home;
  const isMainHome = Page === Home;

  // Enlaces viejos a /vdraft caen en el inicio principal (/). En el sitio
  // publicado lo resuelve una redirección 301 (vercel.json); esto cubre
  // el servidor local.
  useEffect(() => {
    if (normalizePath(window.location.pathname) === '/vdraft') {
      window.history.replaceState(null, '', `/${window.location.search}${window.location.hash}`);
    }
  }, []);

  return (
    <LanguageProvider>
      <HoneycombBackground />
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1}>
        <Page />
      </main>
      <Footer mype={isMainHome} />
      <ChatWidget mype={isMainHome} />
    </LanguageProvider>
  );
}

export default App;
