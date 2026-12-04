import { useEffect } from 'react';
import { scrollToSection } from '../lib/motion';

// Al llegar desde otra página con un ancla ('/#contacto',
// '/desarrollo-web#software'), baja a esa sección sin que el menú fijo
// la tape.
export const useHashScroll = () => {
  useEffect(() => {
    const { hash } = window.location;
    if (!hash || hash.length < 2) return;
    const timer = setTimeout(() => scrollToSection(hash), 150);
    return () => clearTimeout(timer);
  }, []);
};
