import { useLanguage } from '../i18n/LanguageContext';
import SectionLink from './SectionLink';
import './SaasSolutions.css';

type Group = 'software' | 'web';

// Icono, fondo, enlace y grupo de cada proyecto, en el mismo orden que
// t.projects.items.
const projectMeta: { icon: string; bgClass: string; link?: string; group: Group }[] = [
  { icon: 'M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10m10 0H3m10 0h2m0 0a1 1 0 011-1V9h3l3 4v4a1 1 0 01-1 1h-1', bgClass: 'project-card-cream', group: 'software' },
  { icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4', bgClass: 'project-card-deep', link: 'https://lozarqestudio.com', group: 'web' },
  { icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.677 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253', bgClass: 'project-card-muted', link: 'https://guarderiajardinsanjose.com', group: 'web' }
];

const VETSUITE_ICON = 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z';

const arrow = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

const external = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
  </svg>
);

const Icon = ({ d }: { d: string }) => (
  <div className="project-card-icon">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d}/>
    </svg>
  </div>
);

// Portafolio (/desarrollo-web): software a medida, sitios web y, al final,
// el enlace a los casos de automatización e IA del inicio. Cada bloque
// tiene su ancla para que los botones de Servicios lleguen directo.
const SaasSolutions = () => {
  const { t } = useLanguage();
  const g = t.pages.dev.groups;
  const items = t.projects.items.map((project, index) => ({ project, meta: projectMeta[index] }));

  const cards = (group: Group) =>
    items
      .filter(({ meta }) => meta.group === group)
      .map(({ project, meta }) => (
        <div key={project.name} className="projects-grid-item">
          <div className={`project-card ${meta.bgClass}`}>
            <Icon d={meta.icon} />
            <div className="project-card-category">{project.category}</div>
            <h3 className="project-card-name">{project.name}</h3>
            <div className="project-card-desc">{project.description}</div>
            {meta.link && (
              <a href={meta.link} target="_blank" rel="noopener noreferrer" className="project-card-link">
                {t.projects.visitSite}
                {external}
                <span className="sr-only"> {project.name} {t.contact.newTab}</span>
              </a>
            )}
          </div>
        </div>
      ));

  return (
    <>
      <section id="software" className="projects-section" aria-labelledby="portafolio-software">
        <div className="container">
          <h2 id="portafolio-software" className="page-block-title">{g.software.title}</h2>
          <p className="projects-group-desc">{g.software.desc}</p>
          <div className="projects-grid">
            {cards('software')}
            <div className="projects-grid-item">
              <div className="project-card project-card-deep">
                <Icon d={VETSUITE_ICON} />
                <div className="project-card-category">{g.software.productCategory}</div>
                <h3 className="project-card-name">VetSuite</h3>
                <div className="project-card-desc">{g.software.productDesc}</div>
                <a href="/vetsuite" className="project-card-link">
                  {g.software.productLink}
                  {arrow}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="sitios-web" className="projects-section" aria-labelledby="portafolio-web">
        <div className="container">
          <h2 id="portafolio-web" className="page-block-title">{g.web.title}</h2>
          <p className="projects-group-desc">{g.web.desc}</p>
          <div className="projects-grid">{cards('web')}</div>
        </div>
      </section>

      <section id="automatizacion-ia" className="projects-section" aria-labelledby="portafolio-ia">
        <div className="container">
          <h2 id="portafolio-ia" className="page-block-title">{g.automation.title}</h2>
          <p className="projects-group-desc">{g.automation.desc}</p>
          <SectionLink href="/#casos" className="btn-outline">
            {g.automation.link}
            {arrow}
          </SectionLink>
        </div>
      </section>
    </>
  );
};

export default SaasSolutions;
