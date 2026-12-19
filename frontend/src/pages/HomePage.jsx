import { Link } from 'react-router-dom';
import { Check, Landmark, ShieldCheck, Receipt, Lock, Building2, Laptop, UserRound, BookOpenCheck, BadgeDollarSign, Timer, LockKeyhole, ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo.jsx';
import { SectionHeading, Photo, LinePattern } from '../components/Primitives.jsx';
import { HeroActions, CtaBand, FaqSection, Timeline, ServiceCard, IndustryTile, Testimonials } from '../components/Sections.jsx';
import { services } from '../data/services.js';
import { industries } from '../data/industries.js';
import { pageMeta } from '../data/seo.js';
import { site } from '../config/site.js';

const ticks = ['Free first consultation', 'Written quote before we start', 'Mainland & free zone'];

const pillars = [
  { icon: Building2, label: 'Setup' },
  { icon: ShieldCheck, label: 'Compliance' },
  { icon: Receipt, label: 'Tax' },
  { icon: Laptop, label: 'IT' },
];

const trust = [
  { icon: Landmark, title: 'UAE mainland & free zones', text: 'Formation, licensing and renewals across jurisdictions.' },
  { icon: ShieldCheck, title: 'AML-CFT & goAML', text: 'Programmes, screening, reporting and MLRO support.' },
  { icon: Receipt, title: 'Corporate tax & VAT', text: 'Registrations, returns and FTA query support.' },
  { icon: Lock, title: 'IT & cybersecurity', text: 'Secure email, devices, networks and backups.' },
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

function HeroVisual() {
  return (
    <div className="fade-in-3 relative mx-auto w-full max-w-[560px] lg:mr-0">
      <div aria-hidden="true" className="absolute -right-3 -top-3 hidden h-32 w-32 rounded-2xl border-2 border-brand/80 sm:block lg:-right-5 lg:-top-5" />
      <Photo src="/images/hero-dubai-skyline.jpg" alt="Dubai business district skyline" eager className="aspect-[4/3] shadow-2xl ring-1 ring-white/10 lg:aspect-[4/5]" />
      <div className="absolute -bottom-8 left-4 right-4 rounded-2xl bg-white p-5 shadow-lift sm:-left-8 sm:right-auto sm:p-6" data-testid="hero-floating-card">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-body">One partner for</p>
        <ul className="mt-4 grid grid-cols-4 gap-3 sm:gap-5">
          {pillars.map((p) => (
            <li key={p.label} className="flex flex-col items-center gap-2 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white"><p.icon className="h-5 w-5" aria-hidden="true" /></span>
              <span className="text-xs font-bold text-navy sm:text-[13px]">{p.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink" data-testid="home-hero">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_85%_10%,#11203A_0%,#192233_55%,#141c2b_100%)]" />
      <LinePattern className="-z-10 text-white/[0.045]" />
      <div className="container-x grid items-center gap-16 pb-32 pt-14 lg:min-h-[calc(100svh-126px)] lg:grid-cols-[1.05fr_1fr] lg:pb-32 lg:pt-16">
        <div>
          <p className="fade-in eyebrow eyebrow-light">{site.tagline}</p>
          <h1 className="fade-in-2 mt-6 text-[clamp(2.5rem,1.4rem+3.6vw,4.4rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white" data-testid="hero-heading">
            Start and run a{' '}
            <span className="relative inline-block">compliant<span aria-hidden="true" className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-brand" /></span>{' '}
            business in the UAE
          </h1>
          <p className="fade-in-3 mt-7 max-w-[56ch] text-base leading-relaxed text-slate-200 md:text-lg">
            Company formation, AML compliance, corporate tax and IT – delivered by one accountable team, so you can launch properly and stay in good standing.
          </p>
          <div className="fade-in-3 mt-10 flex flex-col gap-3 sm:flex-row">
            <HeroActions />
          </div>
          <ul className="fade-in-3 mt-10 flex flex-col gap-3 text-sm text-slate-200 sm:flex-row sm:flex-wrap sm:gap-x-7">
            {ticks.map((t) => (
              <li key={t} className="flex items-center gap-2.5" data-testid="hero-tick">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand"><Check className="h-3 w-3 text-white" strokeWidth={3} aria-hidden="true" /></span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section aria-label="What we specialise in" className="relative z-10 bg-white">
      <div className="container-x">
        <ul className="-mt-14 grid gap-px overflow-hidden rounded-2xl border border-navy/[0.08] bg-navy/[0.08] shadow-lift sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((t) => (
            <li key={t.title} className="flex gap-4 bg-white p-6 lg:p-7" data-testid="trust-item">
              <span className="icon-tile"><t.icon className="h-6 w-6" aria-hidden="true" /></span>
              <div>
                <p className="font-heading text-[15px] font-bold text-navy">{t.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-body">{t.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="section bg-mist">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Photo src="/images/team-meeting.jpg" alt="Advisers meeting with clients in a modern office" className="aspect-[4/3] shadow-card lg:aspect-[4/5]" />
          <div>
            <SectionHeading eyebrow="Why BizWing" title="A single partner for the way UAE business really works" text="Licences, visas, compliance, tax and technology all move at once. We bring them together so you deal with one accountable team." />
            <ul className="mt-10 divide-y divide-navy/10">
              {reasons.map((r) => (
                <li key={r.title} className="flex gap-5 py-5" data-testid="why-item">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-card"><r.icon className="h-5 w-5" aria-hidden="true" /></span>
                  <div>
                    <h3 className="text-base font-bold sm:text-lg">{r.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-body">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="on-dark relative isolate mt-16 overflow-hidden rounded-2xl bg-ink p-8 sm:p-12" data-testid="why-highlight-panel">
          <LinePattern className="-z-10 text-white/[0.05]" />
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-brand" />
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-2xl font-extrabold text-white sm:text-3xl">One partner from licence to launch</h3>
              <p className="mt-3 max-w-[60ch] text-base text-slate-300">From your first trade licence to compliant operations, tax filings and a working office – we coordinate every step.</p>
            </div>
            <Link to="/contact" className="btn-primary shrink-0 px-7 py-3.5" data-testid="why-highlight-cta">Book a free consultation <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Seo page={pageMeta.home} />
      <Hero />
      <TrustStrip />

      <section className="section">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Our services" title="Formation, compliance, tax and technology – handled" text="Four service lines that cover the full life of your UAE company, from the first licence to everyday operations." />
            <Link to="/services" className="btn-outline self-start lg:self-auto" data-testid="home-all-services">All services <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      <WhyUs />

      <section className="section">
        <div className="container-x">
          <SectionHeading center eyebrow="How we work" title="A clear process from first call to ongoing support" />
          <div className="mt-16"><Timeline steps={steps} /></div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Industries" title="Built for regulated and growing businesses" />
            <Link to="/industries" className="btn-outline self-start lg:self-auto" data-testid="home-industries-link">All industries <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {industries.map((i) => <IndustryTile key={i.title} industry={i} showText={false} to="/industries" />)}
          </div>
        </div>
      </section>

      <Testimonials />

      <FaqSection title="Common questions" text="Straight answers about setting up and running a company in the UAE." items={faqs} idPrefix="home-faq" />

      <CtaBand title="Let’s get your business moving" text="Book a free consultation and leave the setup, compliance, tax and IT to us." />
    </>
  );
}
