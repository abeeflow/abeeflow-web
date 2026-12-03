import { useLanguage } from '../i18n/LanguageContext';
import PageIntro from '../components/PageIntro';
import SaasSolutions from '../components/SaasSolutions';
import Contact from '../components/Contact';
import { usePageMeta } from '../hooks/usePageMeta';

const DevPage = () => {
  const { t } = useLanguage();
  const page = t.pages.dev;
  usePageMeta(page.metaTitle, page.metaDescription);

  return (
    <>
      <PageIntro title={page.title} subtitle={page.subtitle} cta={page.cta} />
      <SaasSolutions />
      <Contact />
    </>
  );
};

export default DevPage;
