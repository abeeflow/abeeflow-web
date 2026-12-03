import { useEffect } from 'react';

// Título y descripción propios de una página interna (/vetsuite,
// /desarrollo-web). El sitio es una sola aplicación: sin esto, todas
// las páginas mostrarían en Google el título y la descripción del inicio.
// Al salir de la página se restauran los del inicio.
export const usePageMeta = (title: string, description: string) => {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousTitle = document.title;
    const previousDescription = meta?.content ?? '';
    document.title = title;
    if (meta) meta.content = description;
    return () => {
      document.title = previousTitle;
      if (meta) meta.content = previousDescription;
    };
  }, [title, description]);
};
