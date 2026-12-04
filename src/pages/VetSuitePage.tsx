import { useLanguage } from '../i18n/LanguageContext';
import { VETSUITE_DEMO_URL } from '../lib/links';
import PageIntro from '../components/PageIntro';
import Contact from '../components/Contact';
import { usePageMeta } from '../hooks/usePageMeta';

const VetSuitePage = () => {
  const { t } = useLanguage();
  const page = t.pages.vetsuite;
  const product = t.product;
  usePageMeta(page.metaTitle, page.metaDescription);

  return (
    <>
      <PageIntro title={page.title} subtitle={page.subtitle} cta={page.cta} ctaHref={VETSUITE_DEMO_URL} />
      <section className="container page-block" aria-labelledby="vetsuite-funcionalidades">
        <h2 id="vetsuite-funcionalidades" className="page-block-title">{page.featuresTitle}</h2>
        <div className="feature-grid">
          {page.features.map((feature) => (
            <div key={feature.title} className="feature-grid-item">
              <div className="feature-card">
                <h3 className="feature-card-title">{feature.title}</h3>
                <p className="feature-card-desc">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="container page-block" aria-labelledby="vetsuite-perfiles">
        <h2 id="vetsuite-perfiles" className="page-block-title">{product.profilesTitle}</h2>
        <div className="feature-grid feature-grid--4">
          {product.profiles.map((profile) => (
            <div key={profile.role} className="feature-grid-item">
              <div className="feature-card">
                <h3 className="feature-card-title">{profile.role}</h3>
                <p className="feature-card-desc">{profile.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Contact />
    </>
  );
};

export default VetSuitePage;
