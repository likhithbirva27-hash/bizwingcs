import { Seo } from '../components/Seo.jsx';
import { PageHero, CtaBand } from '../components/ui.jsx';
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
      <section className="section">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <article key={i.title} className="card flex gap-5 p-6" data-testid="industry-card">
              <span className="icon-tile"><i.icon className="h-6 w-6" aria-hidden="true" /></span>
              <div>
                <h2 className="text-lg font-bold">{i.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-body">{i.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Don’t see your industry?" text="We support many other sectors too. Tell us about your business and we’ll explain how we can help." />
    </>
  );
}
