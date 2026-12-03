import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { VETSUITE_DEMO_URL } from '../lib/links';
import { scrollToSection } from '../lib/motion';
import { HERO_TICK_MS, useHeroTick } from '../hooks/useHeroTick';
import SectionLink from '../components/SectionLink';
import HeroHoneycomb from '../components/HeroHoneycomb';
import Contact from '../components/Contact';
import '../components/Hero.css';
import '../components/Faq.css';
import './DraftPage.css';

// Página principal: pensada para dueños de negocio que quieren ahorrar
// horas sin enredos técnicos (disponible en español e inglés).
// La versión corporativa anterior queda en /backup.

const arrow = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

// Iconos de trazo, del mismo estilo que los del panal (24x24).
const painIcons: ReactNode[] = [
  // Mensajes
  <path key="chat" d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
  // Banco
  <g key="bank"><path d="M3 22h18" /><path d="M6 18v-7" /><path d="M10 18v-7" /><path d="M14 18v-7" /><path d="M18 18v-7" /><polygon points="12 2 20 7 4 7" /></g>,
  // Datos de un lado a otro
  <g key="transfer"><path d="m16 3 4 4-4 4" /><path d="M20 7H4" /><path d="m8 21-4-4 4-4" /><path d="M4 17h16" /></g>,
  // Cotizaciones
  <g key="quotes"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" /><path d="M8 10h8" /><path d="M8 14h5" /></g>,
  // Documentos
  <g key="docs"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><circle cx="11.5" cy="14.5" r="2.5" /><path d="M13.3 16.3 15 18" /></g>,
  // Agenda
  <g key="agenda"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /></g>,
];

// Debajo de este ancho las tarjetas van en una sola columna.
const STACKED_QUERY = '(max-width: 640px)';

const Home = () => {
  const { t } = useLanguage();
  const h = t.simpleHome;

  const heroRef = useRef<HTMLElement>(null);
  const { tick, animate } = useHeroTick(heroRef);
  const reduceMotion = useReducedMotion() ?? false;

  // Al llegar desde otra página con '/#contacto', baja a esa sección.
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return;
    const timer = setTimeout(() => scrollToSection(hash), 150);
    return () => clearTimeout(timer);
  }, []);

  // Tarjeta activa de "¿Te suena familiar?": el problema se tacha y la
  // solución se ilumina, solo, como el panal del hero. En pantallas con
  // columnas pasa a la siguiente cada 2,8 s (se pausa con el mouse
  // encima); en el celular se activa la que cruza el centro de la
  // pantalla. Con "reducir movimiento" solo responde al mouse.
  const painsRef = useRef<HTMLUListElement>(null);
  const painsInView = useInView(painsRef, { amount: 0.3 });
  const [autoPain, setAutoPain] = useState(0);
  const [hoveredPain, setHoveredPain] = useState<number | null>(null);
  const [stacked, setStacked] = useState(() => window.matchMedia(STACKED_QUERY).matches);
  const painCount = h.pains.items.length;

  useEffect(() => {
    const query = window.matchMedia(STACKED_QUERY);
    const update = () => setStacked(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (stacked || reduceMotion || !painsInView || hoveredPain !== null) return;
    const id = setInterval(() => setAutoPain((n) => (n + 1) % painCount), HERO_TICK_MS);
    return () => clearInterval(id);
  }, [stacked, reduceMotion, painsInView, hoveredPain, painCount]);

  useEffect(() => {
    const listEl = painsRef.current;
    if (!stacked || reduceMotion || !listEl) return;
    const cards = [...listEl.children];
    // Una franja fina en el medio de la pantalla: la tarjeta que la cruza.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setAutoPain(cards.indexOf(entry.target));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [stacked, reduceMotion]);

  const activePain = hoveredPain ?? (reduceMotion ? null : autoPain);

  return (
    <>
      <section ref={heroRef} className="hero">
        <div className="container">
          <div className="hero-inner">
            <div className="hero-content">
              {/* Orden de lectura: a quién va, qué hacemos, cómo te ayuda,
                  qué nos diferencia y qué hacer ahora. */}
              <p className="draft-kicker">{h.hero.kicker}</p>
              <h1>
                <span className="draft-h1-lead">{h.hero.lead}</span>
                <span className="hero-title-rest">{h.hero.rest}</span>
              </h1>
              <p>{h.hero.description}</p>
              <p className="draft-complement">{h.hero.complement}</p>
              <div className="hero-buttons">
                <SectionLink href="#contacto" className="btn-primary">
                  {h.hero.cta}
                  {arrow}
                </SectionLink>
                <SectionLink href="#servicios" className="btn-link-arrow">
                  {h.hero.secondary}
                  {arrow}
                </SectionLink>
              </div>
            </div>
            <div className="hero-visual">
              <HeroHoneycomb tick={tick} animate={animate} labels={h.hero.cells} />
            </div>
          </div>
        </div>
      </section>

      <section id="problemas" className="draft-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{h.pains.title}</h2>
            <p className="section-subtitle">{h.pains.subtitle}</p>
          </div>
          <ul ref={painsRef} className="draft-pains">
            {h.pains.items.map((pain, index) => (
              <li
                key={index}
                className={activePain === index ? 'draft-pain is-active' : 'draft-pain'}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') setHoveredPain(index);
                }}
                onPointerLeave={() => {
                  // El ciclo sigue desde la tarjeta que se dejó.
                  if (hoveredPain !== null) setAutoPain(hoveredPain);
                  setHoveredPain(null);
                }}
              >
                <span className="draft-pain-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {painIcons[index]}
                  </svg>
                </span>
                {/* Hoy / Con abeeFlow: el problema real arriba y cómo queda abajo. */}
                <dl className="draft-pain-compare">
                  <div className="draft-pain-now">
                    <dt>{h.pains.now}</dt>
                    {/* En la tarjeta activa, el problema se tacha. */}
                    <dd><span className="draft-pain-text">{pain.pain}</span></dd>
                  </div>
                  <div className="draft-pain-fix">
                    <dt>{h.pains.fix}</dt>
                    <dd>{pain.fix}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
          <div className="draft-note">
            <p>{h.pains.note}</p>
            <SectionLink href="#contacto" className="btn-link-arrow">
              {h.pains.noteCta}
              {arrow}
            </SectionLink>
          </div>
        </div>
      </section>

      {/* Soluciones: todo lo que hacemos, del proceso más simple al
          sistema completo, con enlaces a portafolio y VetSuite. */}
      <section id="servicios" className="draft-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{h.solutions.title}</h2>
            <p className="section-subtitle">{h.solutions.subtitle}</p>
          </div>
          <ul className="draft-solutions">
            {h.solutions.items.map((item) => (
              <li key={item.title} className="draft-solution">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </li>
            ))}
          </ul>
          <div className="draft-product">
            <div>
              <h3 className="draft-product-title">{h.solutions.product.title}</h3>
              <p>{h.solutions.product.desc}</p>
            </div>
            <div className="draft-product-actions">
              <a href={VETSUITE_DEMO_URL} target="_blank" rel="noopener noreferrer" className="btn-link-arrow">
                {h.solutions.product.demo}
                {arrow}
              </a>
              <a href="/vetsuite" className="btn-link-arrow">
                {h.solutions.product.more}
                {arrow}
              </a>
            </div>
          </div>
          <div className="draft-note">
            <a href="/desarrollo-web" className="btn-link-arrow">
              {h.solutions.portfolio}
              {arrow}
            </a>
          </div>
        </div>
      </section>

      <section id="casos" className="draft-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{h.results.title}</h2>
            <p className="section-subtitle">{h.results.subtitle}</p>
          </div>
          <ul className="draft-results">
            {h.results.items.map((result, index) => (
              <li key={index} className="draft-result">
                <span className="draft-result-area">{result.area}</span>
                <strong className="draft-result-headline">{result.headline}</strong>
                <p className="draft-result-story">{result.story}</p>
              </li>
            ))}
          </ul>
          <p className="draft-clients">
            <span>{h.results.clientsLabel}</span> {h.results.clients.join(' · ')}
          </p>
        </div>
      </section>

      <section id="faq" className="faq-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{h.faq.title}</h2>
          </div>
          <div className="faq-list">
            {h.faq.items.map((item, index) => (
              <details key={index} className="faq-item">
                <summary className="faq-question">{item.q}</summary>
                <p className="faq-answer">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Contact full mype steps={h.steps} />
    </>
  );
};

export default Home;
