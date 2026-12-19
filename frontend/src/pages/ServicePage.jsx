import { useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Seo } from '../components/Seo.jsx';
import { PageHero, CtaBand, Faq, Steps, SectionHeading } from '../components/ui.jsx';
import { getService } from '../data/services.js';
import { pageMeta } from '../data/seo.js';
import NotFound from './NotFound.jsx';

export default function ServicePage() {
  const { slug } = useParams();
  const s = getService(slug);
  if (!s) return <NotFound />;

  return (
    <>
      <Seo page={pageMeta[s.slug]} />
      <PageHero title={s.title} intro={s.summary} crumbs={[{ label: 'Services', to: '/services' }, { label: s.title }]} image={s.image} />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">Overview</p>
            <p className="mt-5 text-lg leading-relaxed text-navy md:text-xl" data-testid="service-intro">{s.intro}</p>
          </div>
          <img src={s.image} alt={s.title} loading="lazy" className="aspect-[4/3] w-full rounded-card object-cover shadow-card" />
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="What we do" title={`${s.title} services`} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.subs.map((sub) => (
              <div key={sub.title} className="card p-6" data-testid="sub-service-card">
                <span className="icon-tile"><sub.icon className="h-6 w-6" aria-hidden="true" /></span>
                <h3 className="mt-5 text-lg font-bold">{sub.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-body">{sub.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="Who it’s for" title="Is this right for you?" text="This service is a good fit if you recognise your business in any of these." />
          <ul className="grid gap-4">
            {s.whoFor.map((w) => (
              <li key={w} className="flex gap-4 rounded-card border border-navy/10 p-5 text-[15px] font-medium text-navy">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" /> {w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Our process" title="How it works" />
          <div className="mt-12"><Steps steps={s.process} /></div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="FAQ" title={`${s.title}: frequently asked questions`} />
          <Faq items={s.faqs} idPrefix="service-faq" />
        </div>
      </section>

      <CtaBand
        title={`Talk to us about ${s.title.toLowerCase()}`}
        text="Send us a quick enquiry and we’ll come back to you with clear next steps."
        to={`/contact?service=${s.slug}`}
        label="Send an enquiry"
      />
    </>
  );
}
