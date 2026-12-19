import { Link } from 'react-router-dom';
import { ArrowRight, Building2, ShieldCheck, Receipt, Laptop, UserRound, BookOpenCheck, BadgeDollarSign, Timer, LockKeyhole, Check } from 'lucide-react';
import { Seo } from '../components/Seo.jsx';
import { SectionHeading, CtaBand, Faq, Steps, ServiceCard } from '../components/ui.jsx';
import { WhatsAppIcon } from '../components/WhatsApp.jsx';
import { services } from '../data/services.js';
import { industries } from '../data/industries.js';
import { pageMeta } from '../data/seo.js';
import { site, waHref } from '../config/site.js';

const trust = [
  { icon: Building2, label: 'Mainland & free zone setup' },
  { icon: ShieldCheck, label: 'AML/CFT specialists' },
  { icon: Receipt, label: 'Tax & VAT' },
  { icon: Laptop, label: 'IT for growing companies' },
];

const reasons = [
  { icon: UserRound, title: 'One point of contact', text: 'Setup, compliance, tax and IT handled by one team, so nothing falls between providers.' },
  { icon: BookOpenCheck, title: 'UAE regulatory know-how', text: 'Practical understanding of how UAE authorities, free zones and regulators work.' },
  { icon: BadgeDollarSign, title: 'Transparent pricing', text: 'Clear quotes agreed before we start, with no hidden extras along the way.' },
  { icon: Timer, title: 'Fast turnaround', text: 'Organised processes and prompt follow-up keep your applications moving.' },
  { icon: LockKeyhole, title: 'Confidentiality', text: 'Your business, personal and financial information is handled with discretion.' },
];

const steps = [
  { title: 'Free consultation', text: 'Tell us about your business and goals. We listen, ask the right questions and explain your options.' },
  { title: 'Tailored plan', text: 'You receive a clear plan with scope, timelines and a transparent quote.' },
  { title: 'We handle the paperwork', text: 'We prepare documents, liaise with authorities and keep you updated at every stage.' },
  { title: 'Ongoing support', text: 'Renewals, filings, compliance and IT support continue as your business grows.' },
];

const faqs = [
  { q: 'How long does it take to set up a company in the UAE?', a: 'Timelines vary by jurisdiction, activity and the approvals required. Some free zone setups move quickly, while activities that need external approvals take longer. We give you a realistic timeline during your consultation.' },
  { q: 'Can I own 100% of my company?', a: 'For many activities, foreign investors can now hold full ownership of both mainland and free zone companies. Certain activities have specific requirements, which we confirm for your case.' },
  { q: 'Do you only work with new companies?', a: 'No. We support existing businesses too, from licence renewals and amendments to AML programmes, tax filings and IT support.' },
  { q: 'Can you help us prepare for an AML inspection?', a: 'Yes. We review your current controls, close gaps in documentation and processes, and help your team understand what to expect.' },
  { q: 'How much do your services cost?', a: 'Fees depend on the scope of work. After a free consultation we provide a clear, written quote so you know exactly what is included before you commit.' },
];

function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink">
      <img src="/images/hero-dubai-skyline.jpg" alt="Dubai business district skyline" className="absolute inset-0 -z-10 h-full w-full object-cover" fetchpriority="high" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <div className="container-x py-20 sm:py-28 lg:py-36">
        <div className="max-w-3xl">
          <p className="fade-in eyebrow eyebrow-light">{site.tagline}</p>
          <h1 className="fade-in-2 mt-6 text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl" data-testid="hero-heading">
            Start and run a <span className="relative whitespace-nowrap">compliant<span className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-brand" aria-hidden="true" /></span> business in the UAE
          </h1>
          <p className="fade-in-3 mt-7 max-w-2xl text-base leading-relaxed text-slate-200 md:text-lg">
            From company formation and trade licences to AML compliance, corporate tax and IT, BizWing gives founders and growing businesses one trusted partner for everything it takes to operate with confidence.
          </p>
          <div className="fade-in-3 mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn-primary px-7 py-3.5" data-testid="hero-book-consultation">Book a consultation <ArrowRight className="h-4 w-4" /></Link>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-ghost-light px-7 py-3.5" data-testid="hero-whatsapp">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section aria-label="What we specialise in" className="border-b border-navy/[0.06] bg-white">
      <ul className="container-x grid grid-cols-2 gap-x-4 gap-y-6 py-8 lg:grid-cols-4">
        {trust.map((t) => (
          <li key={t.label} className="flex items-center gap-3" data-testid="trust-item">
            <t.icon className="h-6 w-6 shrink-0 text-brand" aria-hidden="true" />
            <span className="text-sm font-semibold text-navy sm:text-[15px]">{t.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="section bg-mist">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading eyebrow="Why BizWing" title="A single partner for the way UAE business really works" text="Running a company here means licences, visas, compliance, tax and technology all moving at once. We bring them together so you deal with one accountable team." />
          <img src="/images/team-meeting.jpg" alt="Advisers meeting with clients in a modern office" loading="lazy" className="mt-10 aspect-[16/10] w-full rounded-card object-cover shadow-card" />
        </div>
        <ul className="grid gap-4">
          {reasons.map((r) => (
            <li key={r.title} className="card flex gap-5 p-6" data-testid="why-item">
              <span className="icon-tile"><r.icon className="h-6 w-6" aria-hidden="true" /></span>
              <div>
                <h3 className="text-lg font-bold">{r.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-body">{r.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function IndustriesPreview() {
  return (
    <section className="section bg-mist">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Industries" title="Built for regulated and growing businesses" />
          <Link to="/industries" className="btn-outline self-start" data-testid="home-industries-link">All industries <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <ul className="mt-12 flex flex-wrap gap-3">
          {industries.map((i) => (
            <li key={i.title} className="inline-flex items-center gap-2.5 rounded-full border border-navy/10 bg-white px-5 py-3 text-sm font-semibold text-navy shadow-card">
              <i.icon className="h-4 w-4 text-brand" aria-hidden="true" /> {i.title}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo page={pageMeta.home} />
      <Hero />
      <TrustStrip />

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Our services" title="Formation, compliance, tax and technology – handled" text="Four service lines that cover the full life of your UAE company, from the first licence to everyday operations." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      <WhyUs />

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title="A clear process from first call to ongoing support" />
          <div className="mt-12"><Steps steps={steps} /></div>
        </div>
      </section>

      <IndustriesPreview />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title="Common questions" text="Can’t find what you’re looking for? Ask us directly – we’re happy to help." />
            <ul className="mt-8 space-y-3 text-[15px]">
              {['Free initial consultation', 'Written quote before we start', 'Replies in plain English'].map((t) => (
                <li key={t} className="flex items-center gap-3 text-navy"><Check className="h-5 w-5 text-brand" aria-hidden="true" /> {t}</li>
              ))}
            </ul>
          </div>
          <Faq items={faqs} idPrefix="home-faq" />
        </div>
      </section>

      <CtaBand title="Let’s get your business moving" text="Book a free consultation and leave the setup, compliance, tax and IT to us." />
    </>
  );
}
