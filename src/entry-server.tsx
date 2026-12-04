import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { translations } from './i18n/translations';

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

const HOME = {
  title: 'Abeeflow | Automatización de procesos, IA y software a medida en Perú',
  description:
    'Optimiza tu negocio con Abeeflow. Automatización de procesos, inteligencia artificial y desarrollo de software a medida en Perú. Solicita una asesoría gratuita.',
};

// Título, descripción e indexación de cada página publicada.
export const pages = [
  { path: '/', ...HOME, index: true },
  { path: '/vetsuite', title: es.pages.vetsuite.metaTitle, description: es.pages.vetsuite.metaDescription, index: true },
  { path: '/desarrollo-web', title: es.pages.dev.metaTitle, description: es.pages.dev.metaDescription, index: true },
  // Respaldo de la versión anterior: se puede abrir, pero no se indexa.
  { path: '/backup', title: 'Abeeflow | Versión anterior del inicio', description: HOME.description, index: false },
];
