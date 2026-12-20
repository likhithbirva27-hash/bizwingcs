import { Link } from 'react-router-dom';
import { Check, ShieldCheck, UserCheck, Send, ClipboardCheck, Target, ScanSearch, Scale, Users2, FileCheck2, LockKeyhole, Layers, Receipt, BookOpen, Laptop, Building2, ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo.jsx';
import { SectionHeading, Photo, LinePattern } from '../components/Primitives.jsx';
import { HeroActions, CtaBand, FaqSection, Timeline, Testimonials } from '../components/Sections.jsx';
import { ComplianceGrid, ObligationsPanel, WhoMustComply } from '../components/Compliance.jsx';
import { approachSteps } from '../data/compliance.js';
import { pageMeta } from '../data/seo.js';

export const consultCta = { to: '/contact?service=aml-compliance', label: 'Book a free compliance consultation' };
export const healthCheckCta = { to: '/contact?service=aml-audit', label: 'Request an AML health check' };

const ticks = ['Risk-based approach', 'Inspection-ready documentation', 'Practitioner-led support'];

const pillars = [
  { icon: Target, label: 'Risk assessment' },
  { icon: ScanSearch, label: 'Screening' },
  { icon: Send, label: 'goAML reporting' },
  { icon: UserCheck, label: 'MLRO support' },
];

const trust = [
  { icon: ShieldCheck, title: 'AML/CFT programmes', text: 'Risk assessments, policies and controls built for your business.' },
  { icon: UserCheck, title: 'Outsourced MLRO', text: 'Experienced compliance officer support, ongoing or interim.' },
  { icon: Send, title: 'goAML reporting', text: 'Registration, STR/SAR and required report support.' },
  { icon: ClipboardCheck, title: 'Inspection readiness', text: 'Health checks, audits and remediation of findings.' },
];

const reasons = [
  { icon: Scale, title: 'Risk-based and proportionate', text: 'Controls sized to your actual risks, customers and products – not a one-size-fits-all template.' },
  { icon: Users2, title: 'Practitioner-led', text: 'Advice from people who build and run compliance programmes day to day.' },
  { icon: FileCheck2, title: 'Documentation that stands up', text: 'Clear, evidenced records designed to hold up when your supervisor asks for them.' },
  { icon: LockKeyhole, title: 'Discreet and confidential', text: 'Sensitive customer and business information handled with care at every step.' },
  { icon: Layers, title: 'One partner for compliance, tax and IT', text: 'Joined-up support across the areas regulated businesses depend on.' },
];

const supporting = [
  { icon: Receipt, title: 'Tax Advisory', text: 'Corporate tax and VAT registration, returns and FTA support.', to: '/services/tax-advisory' },
  { icon: BookOpen, title: 'Accounting & Bookkeeping', text: 'Monthly books, management accounts and payroll, kept ready for review.', to: '/services/accounting-bookkeeping' },
  { icon: Laptop, title: 'IT & Cybersecurity', text: 'Protect customer data and keep secure, retrievable compliance records.', to: '/services/it-services' },
];

export const homeFaqs = [
  { q: 'How do I know if my business has AML/CFT obligations?', a: 'It depends on your activities. Real estate brokers, dealers in precious metals and stones, accountants, auditors, lawyers, corporate service providers, virtual asset providers and others are commonly in scope. We confirm your position and which supervisor applies.' },
  { q: 'What does a supervisor usually look for during an inspection?', a: 'Typically a documented risk assessment, approved policies and procedures, evidence of due diligence and screening, goAML registration and reporting, training records and signs that the programme is overseen and reviewed.' },
  { q: 'We are a small business. Do we really need all of this?', a: 'Requirements apply regardless of size, but the approach should be proportionate. We design programmes that match your scale so compliance is manageable rather than burdensome.' },
  { q: 'Can you act as our compliance officer?', a: 'We provide outsourced compliance officer and MLRO support, structured to meet your supervisor’s expectations – either directly or by supporting an internal appointee.' },
  { q: 'What is an AML health check?', a: 'A focused review of your current programme that identifies the most important gaps and gives you a prioritised action plan – often the best first step before an inspection.' },
  { q: 'Do you also help with corporate tax and VAT?', a: 'Yes. Alongside compliance, we support corporate tax and VAT registration, returns and FTA queries, so you can work with one firm.' },
];

function HeroVisual() {
  return (
    <div className="fade-in-3 relative mx-auto w-full max-w-[560px] lg:mr-0">
      <div aria-hidden="true" className="absolute -right-3 -top-3 hidden h-32 w-32 rounded-2xl border-2 border-brand/80 sm:block lg:-right-5 lg:-top-5" />
      <Photo src="/images/hero-dubai-skyline.webp" alt="Dubai business district skyline" eager className="aspect-[4/3] shadow-2xl ring-1 ring-white/10 lg:aspect-[4/5]" />
      <div className="absolute -bottom-10 left-4 right-4 rounded-2xl bg-white p-5 shadow-lift sm:-left-8 sm:right-auto sm:p-6" data-testid="hero-floating-card">
        <p className="font-heading text-sm font-bold text-navy">Your compliance, covered</p>
        <ul className="mt-4 grid grid-cols-4 gap-3 sm:gap-4">
          {pillars.map((p) => (
            <li key={p.label} className="flex flex-col items-center gap-2 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white"><p.icon className="h-5 w-5" aria-hidden="true" /></span>
              <span className="max-w-[76px] text-xs font-bold leading-tight text-navy">{p.label}</span>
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
      <div className="container-x grid items-center gap-16 pb-32 pt-14 lg:min-h-[calc(100svh-126px)] lg:grid-cols-[1.2fr_1fr] lg:pb-32 lg:pt-16">
        <div>
          <p className="fade-in eyebrow eyebrow-light" data-testid="hero-eyebrow">AML/CFT compliance consultants · Dubai &amp; UAE</p>
          <h1 className="fade-in-2 mt-6 text-[clamp(2.4rem,1.4rem+3.3vw,4.2rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white" data-testid="hero-heading">
            Close your AML gaps{' '}
            <span className="relative inline-block">before<span aria-hidden="true" className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-brand" /></span>{' '}
            an inspection finds them
          </h1>
          <p className="fade-in-3 mt-7 max-w-[56ch] text-base leading-relaxed text-slate-200 md:text-lg">
            We help regulated UAE businesses build, run and evidence AML/CFT programmes that fit their risks – so you are ready whenever your supervisor asks.
          </p>
          <div className="fade-in-3 mt-10 flex flex-col flex-wrap gap-3 sm:flex-row">
            <HeroActions to={consultCta.to} label={consultCta.label} secondary={healthCheckCta} />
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
    <section className="section">
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Photo src="/images/team-meeting.webp" alt="Compliance advisers meeting with a client" className="aspect-[4/3] shadow-card lg:aspect-[4/5]" />
        <div>
          <SectionHeading eyebrow="Why BizWing" title="Compliance support that holds up under scrutiny" text="We focus on what supervisors expect to see – and on making it workable for your team." />
          <ul className="mt-10 divide-y divide-navy/10">
            {reasons.map((r) => (
              <li key={r.title} className="flex gap-5 py-5" data-testid="why-item">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-brand"><r.icon className="h-5 w-5" aria-hidden="true" /></span>
                <div>
                  <h3 className="text-base font-bold sm:text-lg">{r.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-body">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SupportingServices() {
  return (
    <section className="section bg-mist">
      <div className="container-x">
        <SectionHeading eyebrow="Supporting services" title="Beyond compliance" text="Tax, accounting and technology support that complements your compliance programme." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {supporting.map((s) => (
            <Link key={s.title} to={s.to} className="group flex gap-5 rounded-2xl border border-navy/[0.07] bg-white p-7 shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-lift" data-testid={`supporting-${s.to.split('/').pop()}`}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white"><s.icon className="h-5 w-5" aria-hidden="true" /></span>
              <span>
                <span className="block font-heading text-lg font-bold text-navy group-hover:text-brand">{s.title}</span>
                <span className="mt-1 block text-[15px] text-body">{s.text}</span>
              </span>
            </Link>
          ))}
        </div>
        <Link to="/services/business-setup" className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-navy/10 bg-white/60 px-6 py-4 text-sm text-body hover:text-navy" data-testid="supporting-corporate">
          <span className="flex items-center gap-3"><Building2 className="h-4 w-4 text-navy" aria-hidden="true" /> <span><strong className="text-navy">Corporate support</strong> – business setup, licensing and PRO services, set up compliant from day one.</span></span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default function HomeCompliance() {
  return (
    <>
      <Seo page={pageMeta.home} />
      <Hero />
      <TrustStrip />

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Your obligations" title="Your AML obligations at a glance" text="The core duties a regulated UAE business typically needs to meet – and where we can help." />
          <div className="mt-12"><ObligationsPanel /></div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Compliance services" title="Everything your AML/CFT programme needs" text="From the first risk assessment to independent review – delivered as standalone services or as one programme." />
            <Link to="/services/aml-compliance" className="btn-outline self-start lg:self-auto" data-testid="home-compliance-hub">Compliance overview <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-14"><ComplianceGrid /></div>
        </div>
      </section>

      <WhoMustComply className="bg-white" />

      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading center eyebrow="Our approach" title="Assess. Design. Implement. Monitor." />
          <div className="mt-16"><Timeline steps={approachSteps} ring="ring-mist" /></div>
        </div>
      </section>

      <WhyUs />
      <SupportingServices />
      <Testimonials />

      <FaqSection title="Compliance questions, answered" text="Straight answers about AML/CFT obligations for UAE businesses." items={homeFaqs} idPrefix="home-faq" />

      <CtaBand title="Not sure where your AML gaps are?" text="Start with a health check or a free consultation and get a clear, prioritised view of what to fix." to={healthCheckCta.to} label={healthCheckCta.label} secondary={consultCta} />
    </>
  );
}
