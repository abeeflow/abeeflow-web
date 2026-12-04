import { useLanguage } from '../i18n/LanguageContext';
import { privacy } from '../i18n/privacy';
import { usePageMeta } from '../hooks/usePageMeta';
import '../components/PageIntro.css';
import './PrivacyPage.css';

// Política de privacidad. Mientras sea borrador (privacy.es.draft) muestra
// el aviso arriba y el HTML generado lleva noindex (entry-server.tsx).
const PrivacyPage = () => {
  const { t, language } = useLanguage();
  const p = privacy[language];
  usePageMeta(p.metaTitle, p.metaDescription);

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <a href="/" className="page-intro-back">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            {t.pages.back}
          </a>
          <h1 className="page-intro-title">{p.title}</h1>
          <p className="legal-updated">{p.updated}</p>
        </div>
      </section>
      <section className="container legal" aria-label={p.title}>
        {p.draft && <p className="legal-draft" role="note">{p.draftNotice}</p>}
        <p className="legal-intro">{p.intro}</p>
        {p.sections.map((section) => (
          <div key={section.title} className="legal-section">
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.items && (
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>
    </>
  );
};

export default PrivacyPage;
