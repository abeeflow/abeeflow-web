import { useState } from 'react';
import type { CSSProperties, ReactElement } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import SectionLink from './SectionLink';
import './Cases.css';

// Un icono por caso, en el mismo orden que t.cases.items.
const caseIcons: ReactElement[] = [
  // Gestión del talento
  <svg key="talent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>,
  // Marketing
  <svg key="marketing" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"/></svg>,
  // Datos
  <svg key="data" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/></svg>,
  // Ventas
  <svg key="sales" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>,
  // Contenidos
  <svg key="content" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>,
  // Experiencia del cliente
  <svg key="care" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>,
  // Documentos
  <svg key="docs" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>,
  // Modernización
  <svg key="modern" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
];

const arrow = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

// Se ven cuatro casos; el resto aparece al expandir. Los ocultos siguen
// en la página (con el atributo hidden), así los buscadores leen los
// ocho y quien usa un lector de pantalla no los escucha hasta abrirlos.
const VISIBLE_COUNT = 4;

const Cases = () => {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="casos" className="cases">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t.cases.title}</h2>
          <p className="section-subtitle">{t.cases.subtitle}</p>
        </div>

        <ul id="casos-lista" className="cases-grid">
          {t.cases.items.map((caseItem, index) => {
            const extra = index >= VISIBLE_COUNT;
            return (
              <li
                key={caseItem.name}
                className={extra ? 'case-new' : undefined}
                style={extra ? ({ '--i': index - VISIBLE_COUNT } as CSSProperties) : undefined}
                hidden={extra && !showAll}
              >
                <article className={`case-card ${index % 2 === 0 ? 'case-card-warm' : 'case-card-blue'}`}>
                  <div className="case-company">
                    <div className="case-company-logo" aria-hidden="true">{caseIcons[index]}</div>
                    <div>
                      <p className="case-category">{caseItem.category}</p>
                      <p className="case-name">{caseItem.name}</p>
                    </div>
                  </div>
                  <h3 className="case-title">{caseItem.title}</h3>
                  <p className="case-desc">{caseItem.desc}</p>
                  <p className="case-benefits-label">{t.cases.benefitsLabel}</p>
                  <ul className="case-benefits">
                    {caseItem.benefits.map((benefit) => (
                      <li key={benefit}>{benefit}</li>
                    ))}
                  </ul>
                  {caseItem.who && <p className="case-who">{caseItem.who}</p>}
                </article>
              </li>
            );
          })}
        </ul>

        <div className="cases-more">
          <button
            type="button"
            className="btn-link-arrow"
            onClick={() => setShowAll(!showAll)}
            aria-expanded={showAll}
            aria-controls="casos-lista"
          >
            {showAll ? t.cases.showLess : t.cases.showAll}
            <svg className={showAll ? 'cases-more-up' : undefined} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
        </div>

        <div className="cases-closing">
          <div>
            <h3 className="cases-closing-title">{t.cases.closing.title}</h3>
            <p className="cases-closing-desc">{t.cases.closing.desc}</p>
          </div>
          <SectionLink href="#contacto" className="btn-primary">
            {t.cases.closing.cta}
            {arrow}
          </SectionLink>
        </div>
      </div>
    </section>
  );
};

export default Cases;
