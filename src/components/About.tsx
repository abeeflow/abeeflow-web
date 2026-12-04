import { useLanguage } from '../i18n/LanguageContext';
import './About.css';

const teamImages = ['/maria.jpg', '/chris.jpg', '/esau.jpg'];

// Sobre nosotros y el equipo, con los nombres y fotos de siempre.
const About = () => {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <section id="nosotros" className="about-section">
      <div className="container">
        <div className="about-grid">
          <div>
            <h2 className="section-title about-title">{a.title}</h2>
          </div>
          <div className="about-text">
            {a.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div id="equipo" className="about-team">
          <h3 className="about-team-title">{a.teamTitle}</h3>
          <p className="about-team-subtitle">{a.teamSubtitle}</p>
          <ul className="about-team-list">
            {a.team.map((member, index) => (
              <li key={member.name} className="team-member">
                <img
                  className="team-avatar"
                  src={teamImages[index]}
                  alt={t.about.photoAlt.replace('{name}', member.name)}
                  loading="lazy"
                  width="64"
                  height="64"
                />
                <div>
                  <p className="team-name">{member.name}</p>
                  <p className="team-role">{member.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
