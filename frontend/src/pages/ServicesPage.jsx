import { Link } from 'react-router-dom';
import { ArrowRight, Building2 } from 'lucide-react';
import { Seo } from '../components/Seo.jsx';
import { SectionHeading, Photo } from '../components/Primitives.jsx';
import { PageHero, CtaBand } from '../components/Sections.jsx';
import { ComplianceGrid } from '../components/Compliance.jsx';
import { getService } from '../data/services.js';
import { pageMeta } from '../data/seo.js';

function OtherService({ s }) {
  return (
    <article className="card grid overflow-hidden sm:grid-cols-[0.8fr_1.2fr]" data-testid={`services-overview-${s.slug}`}>
      <div className="p-3"><Photo src={s.image} alt={s.title} className="aspect-[16/10] h-full sm:aspect-auto" /></div>
      <div className="p-7">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white"><s.icon className="h-5 w-5" aria-hidden="true" /></span>
        <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-body">{s.summary}</p>
        <Link to={`/services/${s.slug}`} className="btn-outline mt-6" data-testid={`services-overview-link-${s.slug}`}>View service details <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </article>
  );
}

export default function ServicesPage() {
  const corporate = getService('business-setup');
  return (
    <>
      <Seo page={pageMeta.services} />
      <PageHero
        title="Our services"
        intro="A compliance-led practice: AML/CFT programmes and support for regulated UAE businesses, with tax and IT services that complement them."
        crumbs={[{ label: 'Services' }]}
        image="/images/dubai-towers.webp"
      />

      <section className="section">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Core practice" title="AML & Compliance" text="Six services covering every part of an effective AML/CFT programme." />
            <Link to="/services/aml-compliance" className="btn-primary self-start lg:self-auto" data-testid="services-compliance-hub">Compliance overview <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-14"><ComplianceGrid /></div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Supporting services" title="Tax, accounting and technology" />
          <div className="mt-12 grid gap-6 lg:grid-cols-2 [&>*:last-child]:lg:col-span-2">
            {['tax-advisory', 'accounting-bookkeeping', 'it-services'].map((slug) => <OtherService key={slug} s={getService(slug)} />)}
          </div>
          <Link to="/services/business-setup" className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-navy/10 bg-white px-6 py-4 text-sm text-body shadow-card hover:text-navy" data-testid="services-corporate-support">
            <span className="flex items-center gap-3"><Building2 className="h-4 w-4 shrink-0 text-navy" aria-hidden="true" /> <span><strong className="text-navy">{corporate.title}</strong> – business setup, licensing and PRO services, structured to be compliant from day one.</span></span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CtaBand title="Not sure where to start?" text="Tell us about your business and we’ll recommend the right compliance support." to="/contact?service=aml-compliance" label="Book a free compliance consultation" />
    </>
  );
}
