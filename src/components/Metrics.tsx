import { useLanguage } from '../i18n/LanguageContext';
import './Metrics.css';

// Banda de indicadores. Las cifras se muestran fijas, sin animar el
// conteo desde 0. "Más de" y "Menos de" van en letra más chica sobre la
// cifra, pero se leen como una sola frase ("Más de 15 000").
const Metrics = () => {
  const { t } = useLanguage();

  return (
    <section className="metrics" aria-label={t.metrics.aria}>
      <div className="container">
        <ul className="metrics-grid">
          {t.metrics.items.map((m) => (
            <li key={m.label} className="metric-item">
              <span className="metric-value">
                {m.prefix && <span className="metric-prefix">{m.prefix} </span>}
                {m.value}
                {m.mark && <span className="metric-mark">{m.mark}</span>}
              </span>
              <span className="metric-label">{m.label}</span>
            </li>
          ))}
        </ul>
        <p className="metrics-footnote">{t.metrics.footnote}</p>
      </div>
    </section>
  );
};

export default Metrics;
