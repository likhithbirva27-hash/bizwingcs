import { ShieldCheck, Lightbulb, LockKeyhole, Zap, Target, Telescope, Users2, Landmark, FileText, LifeBuoy } from 'lucide-react';
import { Seo } from '../components/Seo.jsx';
import { SectionHeading, Photo, LinePattern } from '../components/Primitives.jsx';
import { PageHero, CtaBand } from '../components/Sections.jsx';
import { pageMeta } from '../data/seo.js';

const values = [
  { icon: ShieldCheck, title: 'Integrity', text: 'Honest assessments of your compliance position, even when the findings are uncomfortable.' },
  { icon: Lightbulb, title: 'Clarity', text: 'Obligations explained in plain English, with clear priorities and written quotes.' },
  { icon: LockKeyhole, title: 'Confidentiality', text: 'Customer data, reports and findings handled with strict discretion.' },
  { icon: Zap, title: 'Responsiveness', text: 'Prompt support when an escalation, deadline or inspection request lands.' },
];

const reasons = [
  { icon: Users2, title: 'Practitioner-led', text: 'Advice from people who build and run AML/CFT programmes in practice.' },
  { icon: Landmark, title: 'Risk-based and proportionate', text: 'Controls sized to your business, not copied from a generic template.' },
  { icon: FileText, title: 'Inspection-ready evidence', text: 'Documentation and records designed to hold up when your supervisor asks.' },
  { icon: LifeBuoy, title: 'One partner beyond compliance', text: 'Tax, IT and corporate support from the same team when you need it.' },
];

export default function AboutPage() {
  return (
    <>
      <Seo page={pageMeta.about} />
      <PageHero title="About BizWing" intro="A compliance-led advisory practice helping regulated UAE businesses meet their AML/CFT obligations – with supporting tax and IT services." crumbs={[{ label: 'About' }]} image="/images/team-meeting.webp" />

      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <SectionHeading eyebrow="Who we are" title="A compliance-led advisory practice" />
            <div className="mt-6 max-w-[65ch] space-y-4 text-base leading-relaxed text-body md:text-lg">
              <p>BizWing Corporate Services is a UAE-based advisory practice focused on AML/CFT compliance. We help regulated businesses understand their obligations, build risk-based programmes and keep the evidence that shows those programmes work.</p>
              <p>Because compliance touches everything from data security to tax filings, we also support clients with tax advisory, IT and cybersecurity, and corporate support – so a regulated business can rely on one partner for the essentials.</p>
            </div>
          </div>
          <Photo src="/images/screening-review.webp" alt="Compliance adviser reviewing reports" className="aspect-[4/3] shadow-card" />
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl bg-white p-8 shadow-card sm:p-12" data-testid="about-mission">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand" />
            <span className="icon-tile"><Target className="h-6 w-6" aria-hidden="true" /></span>
            <div className="mt-6"><p className="eyebrow">Our mission</p></div>
            <p className="mt-4 font-heading text-2xl font-bold leading-snug text-navy">To help regulated UAE businesses meet their AML/CFT obligations with programmes that are proportionate, practical and ready for scrutiny.</p>
          </div>
          <div className="on-dark relative isolate overflow-hidden rounded-2xl bg-navy p-8 shadow-card sm:p-12" data-testid="about-vision">
            <LinePattern className="-z-10 text-white/[0.05]" />
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] bg-white/10 text-white"><Telescope className="h-6 w-6" aria-hidden="true" /></span>
            <div className="mt-6"><p className="eyebrow eyebrow-light">Our vision</p></div>
            <p className="mt-4 font-heading text-2xl font-bold leading-snug text-white">To be the compliance partner regulated UAE businesses trust to keep them inspection-ready as rules and risks evolve.</p>
          </div>
        </div>
      </section>

      <section className="section on-dark relative isolate overflow-hidden bg-ink">
        <LinePattern className="-z-10 text-white/[0.04]" />
        <div className="container-x">
          <SectionHeading light eyebrow="Why clients choose us" title="Compliance support that stands up to scrutiny" />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <li key={r.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6" data-testid="about-reason">
                <r.icon className="h-7 w-7 text-brand" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-bold text-white">{r.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading center eyebrow="Our values" title="What guides our work" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="group card p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift" data-testid="value-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white"><v.icon className="h-6 w-6" aria-hidden="true" /></span>
                <h3 className="mt-6 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-body">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Let’s review your compliance position" to="/contact?service=aml-compliance" label="Book a free compliance consultation" text="A short, confidential conversation about your obligations and where to start." />
    </>
  );
}
