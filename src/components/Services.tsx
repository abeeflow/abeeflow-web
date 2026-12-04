import { useLanguage } from '../i18n/LanguageContext';
import SectionLink from './SectionLink';
import './Services.css';

// Un icono por cada bloque del servicio principal, en el mismo orden.
const benefitIcons = [
  'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
  'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
  'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
];

// Ancla y destino del botón de cada servicio complementario, en el mismo
// orden que t.services.items. El footer enlaza a estas anclas.
const serviceLinks = [
  { id: 'software', href: '/desarrollo-web#software' },
  { id: 'datos', href: '#contacto' },
  { id: 'consultoria', href: '#contacto' },
  { id: 'web', href: '/desarrollo-web#sitios-web' },
];

const arrow = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

const check = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5"/>
  </svg>
);

// Servicios: la automatización primero, con sus tres bloques. Después,
// los servicios que la complementan, cada uno con qué resuelve, qué
// incluye y su botón.
const Services = () => {
  const { t } = useLanguage();
  const s = t.services;

  return (
    <section id="servicios" className="services-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{s.title}</h2>
          <p className="section-subtitle">{s.subtitle}</p>
        </div>

        <article id="automatizacion" className="service-main">
          <div className="service-main-head">
            <p className="section-kicker">{s.main.tag}</p>
            <h3 className="service-main-title">{s.main.title}</h3>
            <p className="service-main-desc">{s.main.desc}</p>
          </div>
          <ul className="service-main-benefits">
            {s.main.benefits.map((benefit, index) => (
              <li key={benefit.title} className="service-main-benefit">
                <div className="service-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={benefitIcons[index]}/>
                  </svg>
                </div>
                <h4 className="service-main-benefit-title">{benefit.title}</h4>
                <p className="service-main-benefit-desc">{benefit.desc}</p>
              </li>
            ))}
          </ul>
          <SectionLink href="#contacto" className="btn-primary service-main-cta">
            {s.main.cta}
            {arrow}
          </SectionLink>
        </article>

        <div className="services-also">
          <h3 className="services-also-title">{s.alsoTitle}</h3>
          <ul className="services-grid">
            {s.items.map((service, index) => {
              const link = serviceLinks[index];
              return (
                <li key={service.title} id={link.id} className="service-card">
                  <h4 className="service-card-title">{service.title}</h4>
                  <p className="service-card-desc">{service.desc}</p>
                  <ul className="service-card-features">
                    {service.features.map((feature) => (
                      <li key={feature}>
                        {check}
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  {service.note && <p className="service-card-note">{service.note}</p>}
                  {link.href.startsWith('#') ? (
                    <SectionLink href={link.href} className="btn-link-arrow service-card-cta">
                      {service.cta}
                      {arrow}
                    </SectionLink>
                  ) : (
                    <a href={link.href} className="btn-link-arrow service-card-cta">
                      {service.cta}
                      {arrow}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="services-portfolio">
            <a href="/desarrollo-web" className="btn-outline">
              {s.portfolio}
              {arrow}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
