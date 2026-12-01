import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { scrollToSection } from '../lib/motion';
import Hero from '../components/Hero';
import Metrics from '../components/Metrics';
import Benefits from '../components/Benefits';
import Cases from '../components/Cases';
import Faq from '../components/Faq';
import Contact from '../components/Contact';
import './DraftPage.css';

// Respaldo de la versión anterior del inicio (/backup), conservada íntegra
// y marcada fuera de buscadores para no duplicar la página principal.
const BackupPage = () => {
  const { t } = useLanguage();
  const badge = t.simpleHome.backupBadge;
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return;
    const timer = setTimeout(() => scrollToSection(hash), 150);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const created = !meta;
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
    }
    const previous = meta.content;
    meta.content = 'noindex, nofollow';
    return () => {
      if (created) meta.remove();
      else meta.content = previous;
    };
  }, []);

  return (
    <>
      <Hero />
      <Metrics />
      <Benefits />
      <Cases />
      <Faq />
      <Contact full />

      <a href="/" className="draft-badge" aria-label={badge.aria}>
        <span className="draft-badge-tag">Backup</span>
        <span className="draft-badge-text">{badge.text}</span>
      </a>
    </>
  );
};

export default BackupPage;
