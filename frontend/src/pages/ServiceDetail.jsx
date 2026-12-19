import { Link, useParams } from 'react-router-dom';
import { BadgeCheck, Phone, Send, ArrowRight, Clock } from 'lucide-react';
import { Seo } from '../components/Seo.jsx';
import { SectionHeading, Photo } from '../components/Primitives.jsx';
import { PageHero, HeroActions, CtaBand, FaqSection, Timeline } from '../components/Sections.jsx';
import { WhatsAppIcon } from '../components/WhatsApp.jsx';
import { getService, services, subId } from '../data/services.js';
import { pageMeta } from '../data/seo.js';
import { site, telHref, waHref } from '../config/site.js';
import NotFound from './NotFound.jsx';

export function HelpBox({ s }) {
  return (
    <div className="on-dark relative overflow-hidden rounded-2xl bg-navy p-7 text-white shadow-lift" data-testid="service-help-box">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand" />
      <p className="font-heading text-xl font-bold text-white">Need help with {s.title}?</p>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-300">Speak to our team for practical advice and a clear, written quote.</p>
      <div className="mt-6 flex flex-col gap-3">
        <a href={telHref} className="btn bg-white text-navy hover:bg-mist" data-testid="help-box-call"><Phone className="h-4 w-4" /> Call {site.phone}</a>
        <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-ghost-light" data-testid="help-box-whatsapp"><WhatsAppIcon className="h-4 w-4" /> WhatsApp us</a>
        <Link to={`/contact?service=${s.slug}`} className="btn-primary" data-testid="help-box-enquiry"><Send className="h-4 w-4" /> Send an enquiry</Link>
      </div>
      <p className="mt-6 flex items-start gap-2 border-t border-white/10 pt-5 text-sm text-slate-300"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" /> {site.workingHours}</p>
    </div>
  );
}

function RelatedServices({ current }) {
  return (
    <section className="section bg-mist">
      <div className="container-x">
        <SectionHeading eyebrow="Related services" title="Explore our other services" />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {services.filter((x) => x.slug !== current).map((x) => (
            <Link key={x.slug} to={`/services/${x.slug}`} className="group flex items-center gap-5 rounded-2xl border border-navy/[0.07] bg-white p-6 shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift" data-testid={`related-${x.slug}`}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white"><x.icon className="h-5 w-5" aria-hidden="true" /></span>
              <span className="flex-1">
                <span className="block font-heading font-bold text-navy group-hover:text-brand">{x.title}</span>
                <span className="mt-0.5 block text-sm text-body">{x.menuLine}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-navy transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = getService(slug);
  if (!s) return <NotFound />;

  return (
    <>
      <Seo page={pageMeta[s.slug]} />
      <PageHero
        title={s.title}
        intro={s.summary}
        crumbs={[{ label: 'Services', to: '/services' }, { label: s.title }]}
        image={s.image}
        actions={<HeroActions to={`/contact?service=${s.slug}`} label="Send an enquiry" />}
      />

      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <div>
            <p className="eyebrow">Overview</p>
            <p className="mt-5 max-w-[70ch] text-lg leading-relaxed text-navy md:text-xl" data-testid="service-intro">{s.intro}</p>
            <Photo src={s.image} alt={s.title} className="mt-10 aspect-[16/9] shadow-card" />

            <h2 className="h2 mt-20" data-testid="service-subs-heading">{s.subsHeading}</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {s.subs.map((sub) => (
                <div key={sub.title} id={subId(sub.title)} className="card scroll-mt-28 p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-lift" data-testid="sub-service-card">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white"><sub.icon className="h-5 w-5" aria-hidden="true" /></span>
                  <h3 className="mt-5 text-lg font-bold">{sub.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-body">{sub.text}</p>
                </div>
              ))}
            </div>

            {s.extra && (
              <div id={s.extra.id} className="scroll-mt-28 mt-20 rounded-2xl border border-navy/10 bg-mist p-8 sm:p-10" data-testid="service-extra">
                <p className="eyebrow">Supporting compliance</p>
                <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">{s.extra.title}</h2>
                <p className="mt-4 max-w-[70ch] text-[15px] leading-relaxed text-body md:text-base">{s.extra.text}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {s.extra.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[15px] text-navy"><BadgeCheck className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" /> {pt}</li>
                  ))}
                </ul>
              </div>
            )}

            <h2 className="h2 mt-20">Who it’s for</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2" data-testid="who-for-list">
              {s.whoFor.map((w) => (
                <li key={w} className="flex gap-4 rounded-2xl border border-navy/10 bg-mist p-5 text-[15px] font-medium text-navy">
                  <BadgeCheck className="h-6 w-6 shrink-0 text-brand" aria-hidden="true" /> {w}
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <HelpBox s={s} />
          </aside>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading center eyebrow="Our process" title="How it works" />
          <div className="mt-16"><Timeline steps={s.process} ring="ring-mist" /></div>
        </div>
      </section>

      <FaqSection title="Your questions answered" text={`Common questions about our ${s.title} work.`} items={s.faqs} idPrefix="service-faq" />

      <RelatedServices current={s.slug} />

      <CtaBand
        title={`Talk to us about ${s.title}`}
        text="Send us a quick enquiry and we’ll come back to you with clear next steps."
        to={`/contact?service=${s.slug}`}
        label="Send an enquiry"
      />
    </>
  );
}
