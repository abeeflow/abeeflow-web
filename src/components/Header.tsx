import { useState, useEffect } from 'react';
import type { MouseEvent } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../hooks/useTheme';
import { scrollToTop } from '../lib/motion';
import BeeLogo from './BeeLogo';
import SectionLink from './SectionLink';
import ThemeToggle from './ThemeToggle';
import './Header.css';

// Secciones del inicio, en el orden de la página. "Inicio" lo cubre el
// logo y "Contacto" el botón amarillo; en el menú del celular van todas.
const sections = ['servicios', 'soluciones', 'casos', 'nosotros', 'faq'] as const;

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Escape cierra el menú del celular.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const toggleLang = () => setLanguage(language === 'es' ? 'en' : 'es');
  const langAria = language === 'es' ? 'Switch to English' : 'Cambiar a español';

  const goHome = (e: MouseEvent) => {
    closeMobileMenu();
    // En las páginas internas el enlace lleva al inicio.
    if (window.location.pathname !== '/') return;
    e.preventDefault();
    scrollToTop();
  };

  const sectionItems = sections.map((id) => (
    <li key={id}>
      <SectionLink href={`/#${id}`} onNavigate={closeMobileMenu}>{t.nav[id]}</SectionLink>
    </li>
  ));

  const langLabels = (
    <>
      <span className={language === 'es' ? 'lang-active' : ''}>ES</span>
      <span className="lang-sep" aria-hidden="true">|</span>
      <span className={language === 'en' ? 'lang-active' : ''}>EN</span>
    </>
  );

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <a href="/" className="logo" aria-label={t.nav.home} onClick={goHome}>
          <BeeLogo size={36} className="logo-icon" />
          <span className="logo-text" aria-hidden="true">abeeFlow</span>
        </a>

        <nav className="nav-desktop" aria-label={t.nav.aria}>
          <ul className="nav-links">{sectionItems}</ul>
        </nav>

        <div className="header-toggles">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button className="lang-toggle" onClick={toggleLang} aria-label={langAria}>
            {langLabels}
          </button>
          <SectionLink href="/#contacto" className="btn-primary nav-cta">
            {t.nav.cta}
          </SectionLink>
        </div>

        <button
          className="mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <span className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      <nav id="mobile-menu" className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`} aria-label={t.nav.mobileAria}>
        <ul className="mobile-nav-links">
          <li>
            <a href="/" onClick={goHome}>{t.nav.inicio}</a>
          </li>
          {sectionItems}
          <li>
            <SectionLink href="/#contacto" onNavigate={closeMobileMenu}>{t.nav.contacto}</SectionLink>
          </li>
          <li className="mobile-cta">
            <SectionLink href="/#contacto" className="btn-primary" onNavigate={closeMobileMenu}>
              {t.nav.cta}
            </SectionLink>
          </li>
          <li className="mobile-toggles">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <button className="lang-toggle-mobile" onClick={toggleLang} aria-label={langAria}>
              {langLabels}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
