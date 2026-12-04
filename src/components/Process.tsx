import { useLanguage } from '../i18n/LanguageContext';
import SectionLink from './SectionLink';
import './Process.css';

const arrow = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

// Metodología: tres pasos numerados y el botón para empezar.
const Process = () => {
  const { t } = useLanguage();
  const p = t.process;

  return (
    <section id="proceso" className="process-section">
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">{p.kicker}</p>
          <h2 className="section-title">{p.title}</h2>
          <p className="section-subtitle">{p.subtitle}</p>
        </div>
        <ol className="process-steps">
          {p.steps.map((step) => (
            <li key={step.number} className="process-step">
              <span className="process-step-number" aria-hidden="true">{step.number}</span>
              <h3 className="process-step-title">{step.title}</h3>
              <p className="process-step-desc">{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="process-cta">
          <SectionLink href="#contacto" className="btn-primary">
            {p.cta}
            {arrow}
          </SectionLink>
        </div>
      </div>
    </section>
  );
};

export default Process;
