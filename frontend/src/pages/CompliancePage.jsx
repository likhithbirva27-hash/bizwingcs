import { BadgeCheck, FileCheck2 } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Seo } from '../components/Seo.jsx';
import { SectionHeading, Photo } from '../components/Primitives.jsx';
import { PageHero, HeroActions, CtaBand, FaqSection, Timeline } from '../components/Sections.jsx';
import { ComplianceGrid } from '../components/Compliance.jsx';
import { HelpBox } from './ServiceDetail.jsx';
import { getCompliancePage } from '../data/compliance.js';
import { pageMeta } from '../data/seo.js';
import NotFound from './NotFound.jsx';

export default function CompliancePage() {
  const { slug } = useParams();
  const c = getCompliancePage(slug);
  if (!c) return <NotFound />;

  return (
    <>
      <Seo page={pageMeta[c.slug]} />
      <PageHero
        title={c.title}
        intro={c.summary}
        crumbs={[{ label: 'AML & Compliance', to: '/services/aml-compliance' }, { label: c.short }]}
        image={c.image}
        actions={<HeroActions to={`/contact?service=${c.slug}`} label="Send an enquiry" />}
      />

      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <div>
            <p className="eyebrow">Overview</p>
            <p className="mt-5 max-w-[70ch] text-lg leading-relaxed text-navy md:text-xl" data-testid="service-intro">{c.intro}</p>
            <Photo src={c.image} alt={c.title} className="mt-10 aspect-[16/9] shadow-card" />

            <h2 className="h2 mt-20" data-testid="service-subs-heading">What’s included</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {c.includes.map((i) => (
                <div key={i.title} className="card p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-lift" data-testid="sub-service-card">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white"><i.icon className="h-5 w-5" aria-hidden="true" /></span>
                  <h3 className="mt-5 text-lg font-bold">{i.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-body">{i.text}</p>
                </div>
              ))}
            </div>

            <div className="on-dark mt-20 rounded-2xl bg-ink p-8 sm:p-10" data-testid="deliverables-panel">
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">What you receive</h2>
              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {c.deliverables.map((d) => (
                  <li key={d} className="flex gap-3 text-[15px] text-slate-200"><FileCheck2 className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" /> {d}</li>
                ))}
              </ul>
            </div>

            <h2 className="h2 mt-20">Who it’s for</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2" data-testid="who-for-list">
              {c.whoFor.map((w) => (
                <li key={w} className="flex gap-4 rounded-2xl border border-navy/10 bg-mist p-5 text-[15px] font-medium text-navy">
                  <BadgeCheck className="h-6 w-6 shrink-0 text-brand" aria-hidden="true" /> {w}
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <HelpBox s={c} />
          </aside>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading center eyebrow="Our process" title="How it works" />
          <div className="mt-16"><Timeline steps={c.process} ring="ring-mist" /></div>
        </div>
      </section>

      <FaqSection title="Your questions answered" text={`Common questions about ${c.short}.`} items={c.faqs} idPrefix="service-faq" />

      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Related compliance services" title="Strengthen the rest of your programme" />
          <div className="mt-12"><ComplianceGrid exclude={c.slug} compact /></div>
        </div>
      </section>

      <CtaBand title={`Talk to us about ${c.short}`} text="Send us a quick enquiry and we’ll come back to you with clear next steps." to={`/contact?service=${c.slug}`} label="Send an enquiry" />
    </>
  );
}
