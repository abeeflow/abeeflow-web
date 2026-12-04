import { useLanguage } from '../i18n/LanguageContext';
import PageIntro from '../components/PageIntro';
import SaasSolutions from '../components/SaasSolutions';
import Contact from '../components/Contact';
import { usePageMeta } from '../hooks/usePageMeta';
import { useHashScroll } from '../hooks/useHashScroll';

const DevPage = () => {
  const { t } = useLanguage();
  const page = t.pages.dev;
  usePageMeta(page.metaTitle, page.metaDescription);
  // Los botones de Servicios llegan a #software o #sitios-web.
  useHashScroll();

  return (
    <>
      <PageIntro kicker={page.kicker} title={page.title} subtitle={page.subtitle} cta={page.cta} />
      <SaasSolutions />
      <Contact />
    </>
  );
};

export default DevPage;
