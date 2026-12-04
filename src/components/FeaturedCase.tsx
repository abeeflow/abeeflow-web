import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import './FeaturedCase.css';

// Caso destacado: el resultado con más impacto, en su propia sección.
const FeaturedCase = () => {
  const { t } = useLanguage();
  // La barra de "automatizado" empieza llena, igual que la del proceso
  // manual, y se encoge una sola vez al verse: muestra el paso de 8 horas
  // a 30 minutos.
  const compareRef = useRef<HTMLDivElement>(null);
  const seen = useInView(compareRef, { once: true, amount: 0.6 });

  return (
    <section id="resultados" className="featured-section">
      <div className="container">
        <article className="featured-case-box">
          <div>
            <p className="section-kicker">{t.featured.kicker}</p>
            <h2 className="featured-case-title">{t.featured.title}</h2>
            <p className="featured-case-desc">{t.featured.desc}</p>
          </div>

          <div ref={compareRef} className={`featured-case-compare ${seen ? '' : 'is-pending'}`}>
            <div className="featured-case-row featured-case-before">
              <span className="featured-case-label">{t.featured.before.label}</span>
              <span className="featured-case-track" aria-hidden="true">
                <span className="featured-case-fill"></span>
              </span>
              <span className="featured-case-value">{t.featured.before.value}</span>
            </div>
            <div className="featured-case-row featured-case-after">
              <span className="featured-case-label">{t.featured.after.label}</span>
              <span className="featured-case-track" aria-hidden="true">
                <span className="featured-case-fill"></span>
              </span>
              <span className="featured-case-value">{t.featured.after.value}</span>
            </div>
          </div>

          <dl className="featured-case-stats">
            {t.featured.stats.map((stat) => (
              <div key={stat.value} className="featured-case-stat">
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>
    </section>
  );
};

export default FeaturedCase;
