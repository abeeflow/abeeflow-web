import type { ReactNode } from 'react';
import { scrollToSection } from '../lib/motion';

interface SectionLinkProps {
  // '#contacto' para una sección de esta misma página, o '/#servicios'
  // para una sección del inicio (menú y footer, presentes en todas).
  href: string;
  className?: string;
  onNavigate?: () => void;
  children: ReactNode;
}

// Enlace a una sección con scroll suave. Si la sección está en la página
// actual baja hasta ella; si no, abre el inicio en esa sección. El href
// queda como un enlace real para buscadores y para abrir en otra pestaña.
const SectionLink = ({ href, className, onNavigate, children }: SectionLinkProps) => (
  <a
    href={href}
    className={className}
    onClick={(e) => {
      const hash = href.slice(href.indexOf('#'));
      e.preventDefault();
      if (!scrollToSection(hash)) window.location.href = `/${hash}`;
      onNavigate?.();
    }}
  >
    {children}
  </a>
);

export default SectionLink;
