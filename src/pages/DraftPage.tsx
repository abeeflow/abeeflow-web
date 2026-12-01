import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { WHATSAPP_URL } from '../lib/links';
import { HERO_TICK_MS, useHeroTick } from '../hooks/useHeroTick';
import SectionLink from '../components/SectionLink';
import HeroHoneycomb from '../components/HeroHoneycomb';
import Contact from '../components/Contact';
import '../components/Hero.css';
import '../components/Faq.css';
import './DraftPage.css';

// vDraft: versión del inicio pensada para dueños de negocio que no viven
// metidos en tecnología, para comparar con la actual antes de reemplazarla.
// Solo en español y fuera de buscadores. Cada ejemplo viene de proyectos
// reales del sitio, contado en palabras del día a día.

const arrow = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

const honeycombLabels = {
  nw: 'CUENTAS',
  ne: 'MENSAJES',
  w: 'VENTAS',
  e: 'AGENDA',
  sw: 'PEDIDOS',
  se: 'CLIENTES',
};

const facts = [
  '30 minutos gratis, sin compromiso',
  'Precio y fecha fijos por escrito',
  'Sin frenar tu negocio mientras lo armamos',
];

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

// Lo que le pasa a un dueño de negocio y cómo queda resuelto, sin jerga.
// Mismo orden que painIcons.
const pains = [
  {
    pain: 'Respondes las mismas preguntas por WhatsApp todo el día.',
    fix: 'Un asistente contesta al instante a cualquier hora, pide los datos y te avisa cuando alguien ya quiere comprar.',
  },
  {
    pain: 'Revisar pagos y cuadrar el banco te toma horas cada día.',
    fix: 'Tus movimientos se revisan solos y ves al toque si falta algo. Un negocio pasó de tardar 8 horas al día a tenerlo listo en 30 minutos.',
  },
  {
    pain: 'Copias los mismos datos a mano del WhatsApp o correo al Excel.',
    fix: 'Los datos pasan solos y quedan ordenados en las hojas o programas que ya usas, sin errores de tipeo.',
  },
  {
    pain: 'Armar cada cotización te quita tiempo y el cliente se enfría esperando.',
    fix: 'Con lo que pide el cliente, tu cotización sale lista en minutos con tus precios para enviarla por WhatsApp o correo.',
  },
  {
    pain: 'Buscar una factura, boleta o contrato antiguo te toma horas.',
    fix: 'Dejamos tus documentos ordenados para que encuentres cualquiera en segundos desde tu celular o computadora.',
  },
  {
    pain: 'Anotas citas, pedidos o inventario en cuadernos y hojas sueltas.',
    fix: 'Te hacemos una herramienta simple, solo con lo que tu negocio usa, para llevar el control desde el celular o la compu.',
  },
];

// Los tres pasos del cierre, contados de forma directa y cotidiana.
const steps = [
  {
    number: '01',
    title: 'Conversamos 30 minutos',
    description: 'Gratis, por llamada o videollamada. Nos cuentas qué tareas te quitan más tiempo y vemos juntos cuál te conviene resolver primero.',
  },
  {
    number: '02',
    title: 'Te damos un precio fijo',
    description: 'Te enviamos por escrito qué vamos a hacer, cuánto cuesta y qué día queda listo. Sin letra chica; tú decides con calma si avanzamos.',
  },
  {
    number: '03',
    title: 'Lo dejamos funcionando',
    description: 'Empezamos por lo más urgente para que lo estés usando pronto y sin frenar tu negocio. Te enseñamos a manejarlo y seguimos atentos por WhatsApp.',
  },
];

const results = [
  {
    area: 'Ventas por WhatsApp',
    headline: 'Atención día y noche',
    story: 'Antes los interesados esperaban horas por respuesta. Ahora les contestan al instante, también de noche y domingos, y el vendedor recibe solo a quienes ya quieren comprar.',
  },
  {
    area: 'Cuentas y pagos',
    headline: 'De 8 horas a 30 minutos',
    story: 'Antes revisaban los movimientos del banco a mano todos los días. Ahora las cuentas se cuadran solas cada mañana y sin errores.',
  },
  {
    area: 'Facturas y contratos',
    headline: 'Aparecen en segundos',
    story: 'Antes tenían todo en papel o carpetas sueltas y tardaban horas en hallar un comprobante. Hoy escriben un nombre y sale al instante.',
  },
];

const clientRubros = [
  'Inversiones (SFA Inversiones)',
  'Arquitectura (LOZARQ Estudio)',
  'Educación (Jardín San José)',
  'Clínicas veterinarias (VetSuite)',
  'Selección de personal (HRS Consulting)',
];

const faq = [
  {
    q: '¿Necesito saber de computación o tecnología?',
    a: 'Para nada. Tú nos muestras cómo trabajas hoy (así uses cuaderno, notas de voz, WhatsApp o Excel) y nosotros dejamos todo armado y fácil de usar. Además, te enseñamos paso a paso.',
  },
  {
    q: '¿Es solo para empresas grandes?',
    a: 'No, al contrario. Trabajamos con negocios pequeños, tiendas, clínicas, estudios, talleres y empresas familiares, incluso si llevas el negocio tú solo o con pocas personas.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Depende de qué tarea quieras resolver, pero no necesitas un gran presupuesto: puedes empezar por una sola cosa puntual. En la primera conversación gratis te decimos cuánto cuesta y cuánto tiempo te ahorra, con precio fijo por escrito antes de empezar.',
  },
  {
    q: '¿Cuánto tiempo demora en estar listo?',
    a: 'Depende de lo que necesites resolver, pero siempre empezamos por algo puntual para que lo tengas funcionando rápido y sientas el alivio desde el inicio. Antes de arrancar te dejamos la fecha de entrega por escrito, y mientras tanto tu negocio sigue atendiendo normal.',
  },
  {
    q: '¿Qué pasa si después tengo dudas o algo falla?',
    a: 'Nos escribes directo por WhatsApp y te ayudamos en menos de 24 horas. No te dejamos solo después de entregar.',
  },
  {
    q: '¿Quedo amarrado a pagar alquiler o mensualidades obligatorias?',
    a: 'No. Pagas por lo que armamos para tu negocio y queda para ti, sin licencias ni alquileres por usarlo. Solo si tú quieres que nos encarguemos de cuidarlo y hacerle mejoras mes a mes, tenemos un plan opcional.',
  },
];

// Debajo de este ancho las tarjetas van en una sola columna.
const STACKED_QUERY = '(max-width: 640px)';

const DraftPage = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { tick, animate } = useHeroTick(heroRef);
  const reduceMotion = useReducedMotion() ?? false;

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

  useEffect(() => {
    const query = window.matchMedia(STACKED_QUERY);
    const update = () => setStacked(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (stacked || reduceMotion || !painsInView || hoveredPain !== null) return;
    const id = setInterval(() => setAutoPain((n) => (n + 1) % pains.length), HERO_TICK_MS);
    return () => clearInterval(id);
  }, [stacked, reduceMotion, painsInView, hoveredPain]);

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

  // Un borrador no debe aparecer en Google. index.html ya trae un meta
  // robots en "index": se cambia ese (dos metas que se contradicen
  // confunden) y se restaura al salir.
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
      <section ref={heroRef} className="hero">
        <div className="container">
          <div className="hero-inner">
            <div className="hero-content">
              <h1>
                <span className="draft-h1-lead">Menos Excel y WhatsApp a mano.</span>
                <span className="hero-title-rest">Más tiempo para hacer crecer tu negocio.</span>
              </h1>
              <p>
                Nos encargamos de las tareas repetitivas que hoy te quitan horas: responder mensajes,
                armar cotizaciones, cuadrar pagos del banco y pasar datos de un lado a otro.
                Sin programas complicados ni saber de tecnología.
              </p>
              <div className="hero-buttons">
                <SectionLink href="#contacto" className="btn-primary">
                  Agendar conversación gratis
                  {arrow}
                </SectionLink>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-link-arrow">
                  Escríbenos por WhatsApp
                  {arrow}
                </a>
              </div>
              <ul className="draft-facts">
                {facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </div>
            <div className="hero-visual">
              <HeroHoneycomb tick={tick} animate={animate} labels={honeycombLabels} />
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="draft-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">¿Te suena familiar?</h2>
            <p className="section-subtitle">Tareas del día a día que te quitan horas, y cómo quedan resueltas.</p>
          </div>
          <ul ref={painsRef} className="draft-pains">
            {pains.map((pain, index) => (
              <li
                key={pain.pain}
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
                    <dt>Hoy</dt>
                    {/* En la tarjeta activa, el problema se tacha. */}
                    <dd><span className="draft-pain-text">{pain.pain}</span></dd>
                  </div>
                  <div className="draft-pain-fix">
                    <dt>Con abeeFlow</dt>
                    <dd>{pain.fix}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
          <div className="draft-note">
            <p>¿Hay otra tarea que te quita tiempo? Cuéntanos cómo la haces hoy y te decimos si se puede simplificar.</p>
            <SectionLink href="#contacto" className="btn-link-arrow">
              Contar mi caso
              {arrow}
            </SectionLink>
          </div>
        </div>
      </section>

      <section id="casos" className="draft-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Negocios que ya trabajan así</h2>
            <p className="section-subtitle">Ejemplos reales de lo que antes hacían a mano y cómo funciona ahora.</p>
          </div>
          <ul className="draft-results">
            {results.map((result) => (
              <li key={result.area} className="draft-result">
                <span className="draft-result-area">{result.area}</span>
                <strong className="draft-result-headline">{result.headline}</strong>
                <p className="draft-result-story">{result.story}</p>
              </li>
            ))}
          </ul>
          <p className="draft-clients">
            <span>Rubros que ya confían en nosotros:</span> {clientRubros.join(' · ')}
          </p>
        </div>
      </section>

      <section id="faq" className="faq-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Preguntas frecuentes</h2>
          </div>
          <div className="faq-list">
            {faq.map((item) => (
              <details key={item.q} className="faq-item">
                <summary className="faq-question">{item.q}</summary>
                <p className="faq-answer">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Contact full mype steps={steps} />

      {/* Marca de borrador, compacta para no tapar las tarjetas al bajar. */}
      <a href="/" className="draft-badge" aria-label="vDraft: ver la versión actual del sitio">
        <span className="draft-badge-tag">vDraft</span>
        <span className="draft-badge-text">Ver versión actual</span>
      </a>
    </>
  );
};

export default DraftPage;
