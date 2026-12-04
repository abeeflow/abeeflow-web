import { useSyncExternalStore } from 'react';
import { saveSetting } from '../lib/storage';

export type Theme = 'light' | 'dark';

// El tema vive en <html data-theme>: index.html lo aplica antes de que
// cargue React, para que no parpadee. Aquí solo se lee y se cambia.
const readTheme = (): Theme =>
  document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
};

export const useTheme = () => {
  // En el HTML generado en el build se asume oscuro, el tema por defecto.
  const theme = useSyncExternalStore(subscribe, readTheme, (): Theme => 'dark');

  const toggleTheme = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    saveSetting('abeeflow-theme', next);
  };

  return { theme, toggleTheme };
};
