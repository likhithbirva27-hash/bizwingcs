import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Seo } from '../components/Seo.jsx';
import { PageHero, CtaBand } from '../components/ui.jsx';
import { services } from '../data/services.js';
import { pageMeta } from '../data/seo.js';

export default function Services() {
  return (
    <>
      <Seo page={pageMeta.services} />
      <PageHero
        title="Our services"
        intro="Four connected service lines covering everything your UAE company needs – set up correctly, stay compliant, file on time and run on reliable technology."
        crumbs={[{ label: 'Services' }]}
        image="/images/dubai-towers.jpg"
      />
      <section className="section">
        <div className="container-x space-y-10">
          {services.map((s, idx) => (
            <article key={s.slug} className="card grid overflow-hidden lg:grid-cols-[0.9fr_1.4fr]" data-testid={`services-overview-${s.slug}`}>
              <div className={`relative min-h-[220px] ${idx % 2 ? 'lg:order-2' : ''}`}>
                <img src={s.image} alt={s.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="p-7 sm:p-10">
                <span className="icon-tile"><s.icon className="h-6 w-6" aria-hidden="true" /></span>
                <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">{s.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-body">{s.summary}</p>
                <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {s.subs.map((sub) => (
                    <li key={sub.title} className="flex gap-2.5 text-sm text-navy"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" /> {sub.title}</li>
                  ))}
                </ul>
                <Link to={`/services/${s.slug}`} className="btn-outline mt-8" data-testid={`services-overview-link-${s.slug}`}>
                  Explore {s.title} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Not sure where to start?" text="Tell us what you’re planning and we’ll recommend the right combination of services." />
    </>
  );
}
