import { Seo } from '../components/Seo.jsx';
import { PageHero, CtaBand, IndustryTile } from '../components/Sections.jsx';
import { industries } from '../data/industries.js';
import { pageMeta } from '../data/seo.js';

export default function Industries() {
  return (
    <>
      <Seo page={pageMeta.industries} />
      <PageHero
        title="Industries we serve"
        intro="We work with regulated professions and growing companies across the UAE, adapting our setup, compliance, tax and IT support to the realities of each sector."
        crumbs={[{ label: 'Industries' }]}
        image="/images/dubai-business-district.jpg"
      />
      <section className="section bg-mist">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {industries.map((i) => <IndustryTile key={i.title} industry={i} />)}
        </div>
      </section>
      <CtaBand title="Don’t see your industry?" text="We support many other sectors too. Tell us about your business and we’ll explain how we can help." />
    </>
  );
}
