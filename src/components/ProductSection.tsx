import { useLanguage } from '../i18n/LanguageContext';
import { VETSUITE_DEMO_URL } from '../lib/links';
import './ProductSection.css';

const arrow = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

// Iconos de trazo para los cuatro perfiles, en el mismo orden.
const profileIcons = [
  // Administrador: gráfico
  <g key="admin"><path d="M3 3v18h18" /><path d="M7 15l4-4 3 3 5-6" /></g>,
  // Veterinario: estetoscopio
  <g key="vet"><path d="M5 3v6a4 4 0 0 0 8 0V3" /><path d="M9 13v2a5 5 0 0 0 10 0v-1" /><circle cx="19" cy="12" r="2" /></g>,
  // Recepción: calendario
  <g key="desk"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /></g>,
  // Almacén: caja
  <g key="store"><path d="M21 8 12 3 3 8v8l9 5 9-5Z" /><path d="M3 8l9 5 9-5" /><path d="M12 13v8" /></g>,
];

// Producto propio: VetSuite, con su demostración y los perfiles que
// ya existen en el sistema.
const ProductSection = () => {
  const { t } = useLanguage();
  const p = t.product;

  return (
    <section id="soluciones" className="product-section">
      <div className="container">
        <div className="product-box">
          <div className="product-intro">
            <p className="section-kicker">{p.kicker}</p>
            <h2 className="product-title">{p.title}</h2>
            <p className="product-subtitle">{p.subtitle}</p>
            <p className="product-desc">{p.desc}</p>
            <p className="product-desc">{p.demoNote}</p>
            <div className="product-actions">
              <a href={VETSUITE_DEMO_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                {p.demo}
                {arrow}
                <span className="sr-only"> {t.contact.newTab}</span>
              </a>
              <a href="/vetsuite" className="btn-outline">
                {p.more}
                {arrow}
              </a>
            </div>
          </div>

          <div className="product-profiles">
            <h3 className="product-profiles-title">{p.profilesTitle}</h3>
            <ul className="product-profiles-list">
              {p.profiles.map((profile, index) => (
                <li key={profile.role} className="product-profile">
                  <span className="product-profile-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {profileIcons[index]}
                    </svg>
                  </span>
                  <div>
                    <h4 className="product-profile-role">{profile.role}</h4>
                    <p className="product-profile-desc">{profile.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
