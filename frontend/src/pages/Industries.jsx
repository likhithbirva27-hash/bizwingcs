import { Seo } from '../components/Seo.jsx';
import { PageHero, CtaBand, IndustryTile } from '../components/Sections.jsx';
import { industries } from '../data/industries.js';
import { pageMeta } from '../data/seo.js';

export default function Industries() {
  return (
    <>
      <Seo page={pageMeta.industries} />
      <PageHero
        title="Who must comply"
        intro="AML/CFT obligations in the UAE reach many sectors beyond banking. We help regulated businesses in each of these sectors understand what applies to them and put the right controls in place."
        crumbs={[{ label: 'Industries' }]}
        image="/images/dubai-business-district.webp"
      />
      <section className="section bg-mist">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {industries.map((i) => <IndustryTile key={i.title} industry={i} />)}
        </div>
      </section>
      <CtaBand title="Not sure if your business is in scope?" text="Tell us about your activities and we’ll confirm your AML/CFT obligations and supervisor." to="/contact?service=aml-compliance" label="Book a free compliance consultation" />
    </>
  );
}
