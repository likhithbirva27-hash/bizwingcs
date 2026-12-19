import { ShieldCheck, Lightbulb, LockKeyhole, Zap, Target, Telescope, Users2, Landmark, FileText, LifeBuoy } from 'lucide-react';
import { Seo } from '../components/Seo.jsx';
import { SectionHeading, Photo, LinePattern } from '../components/Primitives.jsx';
import { PageHero, CtaBand } from '../components/Sections.jsx';
import { pageMeta } from '../data/seo.js';
import { site } from '../config/site.js';

const values = [
  { icon: ShieldCheck, title: 'Integrity', text: 'We give honest advice, even when it is not what you hoped to hear, and we do what we say.' },
  { icon: Lightbulb, title: 'Clarity', text: 'Plain-English explanations, clear quotes and no surprises along the way.' },
  { icon: LockKeyhole, title: 'Confidentiality', text: 'Your information is handled discreetly and shared only where required to deliver our work.' },
  { icon: Zap, title: 'Responsiveness', text: 'Prompt replies and proactive updates, so you always know where things stand.' },
];

const reasons = [
  { icon: Users2, title: 'One coordinated team', text: 'Setup, compliance, tax and IT delivered together, not by separate vendors.' },
  { icon: Landmark, title: 'Grounded in UAE practice', text: 'Advice shaped by how UAE authorities and regulators actually operate.' },
  { icon: FileText, title: 'Written quotes up front', text: 'Transparent pricing agreed before any work begins.' },
  { icon: LifeBuoy, title: 'Support after launch', text: 'We stay with you long after your licence is issued.' },
];

export default function AboutPage() {
  return (
    <>
      <Seo page={pageMeta.about} />
      <PageHero title="About BizWing" intro={`${site.tagline} A UAE corporate services firm helping founders and businesses set up, stay compliant and run smoothly.`} crumbs={[{ label: 'About' }]} image="/images/team-meeting.jpg" />

      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <SectionHeading eyebrow="Who we are" title="A UAE corporate services firm built around your business" />
            <div className="mt-6 max-w-[65ch] space-y-4 text-base leading-relaxed text-body md:text-lg">
              <p>BizWing Corporate Services is a UAE-based firm helping founders and businesses set up, stay compliant and run smoothly. We bring business setup, AML compliance, tax advisory and IT services together under one roof, so our clients have a single, accountable partner for the essentials of operating in the UAE.</p>
              <p>Whether you are forming your first company, preparing for a regulatory inspection or putting the right technology in place for a growing team, we focus on getting it right, explaining it clearly and keeping you moving.</p>
            </div>
          </div>
          <Photo src="/images/dubai-towers.jpg" alt="Modern Dubai business towers" className="aspect-[4/3] shadow-card" />
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl bg-white p-8 shadow-card sm:p-12" data-testid="about-mission">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand" />
            <span className="icon-tile"><Target className="h-6 w-6" aria-hidden="true" /></span>
            <div className="mt-6"><p className="eyebrow">Our mission</p></div>
            <p className="mt-4 font-heading text-2xl font-bold leading-snug text-navy">To make starting, running and protecting a business in the UAE simpler, more transparent and more secure for every client we serve.</p>
          </div>
          <div className="on-dark relative isolate overflow-hidden rounded-2xl bg-navy p-8 shadow-card sm:p-12" data-testid="about-vision">
            <LinePattern className="-z-10 text-white/[0.05]" />
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] bg-white/10 text-white"><Telescope className="h-6 w-6" aria-hidden="true" /></span>
            <div className="mt-6"><p className="eyebrow eyebrow-light">Our vision</p></div>
            <p className="mt-4 font-heading text-2xl font-bold leading-snug text-white">To be the partner UAE businesses rely on for clear, compliant and dependable corporate services at every stage of growth.</p>
          </div>
        </div>
      </section>

      <section className="section on-dark relative isolate overflow-hidden bg-ink">
        <LinePattern className="-z-10 text-white/[0.04]" />
        <div className="container-x">
          <SectionHeading light eyebrow="Why clients choose us" title="Joined-up support, not a list of separate vendors" />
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

      <CtaBand title="Let’s talk about your plans" />
    </>
  );
}
