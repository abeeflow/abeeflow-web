import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { translations } from './i18n/translations';
import { privacy } from './i18n/privacy';

// Genera en el build el HTML de cada página (scripts/prerender.mjs), para
// que buscadores y vistas previas lean el mismo contenido que ve una
// persona, sin depender de JavaScript. En el navegador, React toma ese
// HTML y continúa desde ahí (hydrateRoot en main.tsx).
export const render = (path: string) =>
  renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  );

const es = translations.es;

const HOME = { title: es.simpleHome.metaTitle, description: es.simpleHome.metaDescription };

// Título, descripción e indexación de cada página publicada.
export const pages = [
  { path: '/', ...HOME, index: true },
  { path: '/vetsuite', title: es.pages.vetsuite.metaTitle, description: es.pages.vetsuite.metaDescription, index: true },
  { path: '/desarrollo-web', title: es.pages.dev.metaTitle, description: es.pages.dev.metaDescription, index: true },
  // Respaldo de la versión anterior: se puede abrir, pero no se indexa.
  { path: '/backup', title: 'Abeeflow | Versión anterior del inicio', description: HOME.description, index: false },
  // Se indexa cuando deja de ser borrador (privacy.es.draft = false).
  { path: '/politica-de-privacidad', title: privacy.es.metaTitle, description: privacy.es.metaDescription, index: !privacy.es.draft },
];
