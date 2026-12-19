import { ShieldCheck, Lightbulb, LockKeyhole, Zap, Check } from 'lucide-react';
import { Seo } from '../components/Seo.jsx';
import { PageHero, CtaBand, SectionHeading } from '../components/ui.jsx';
import { pageMeta } from '../data/seo.js';
import { site } from '../config/site.js';

const values = [
  { icon: ShieldCheck, title: 'Integrity', text: 'We give honest advice, even when it is not what you hoped to hear, and we do what we say.' },
  { icon: Lightbulb, title: 'Clarity', text: 'Plain-English explanations, clear quotes and no surprises along the way.' },
  { icon: LockKeyhole, title: 'Confidentiality', text: 'Your information is handled discreetly and shared only where required to deliver our work.' },
  { icon: Zap, title: 'Responsiveness', text: 'Prompt replies and proactive updates, so you always know where things stand.' },
];

const different = [
  'Setup, compliance, tax and IT delivered by one coordinated team',
  'Advice grounded in how UAE authorities and regulators actually operate',
  'Transparent, written quotes agreed before any work begins',
  'Support that continues long after your licence is issued',
];

export default function About() {
  return (
    <>
      <Seo page={pageMeta.about} />
      <PageHero title="About BizWing" intro={site.tagline} crumbs={[{ label: 'About' }]} image="/images/team-meeting.jpg" />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Who we are" title="A UAE corporate services firm built around your business" />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-body md:text-lg">
              <p>BizWing Corporate Services is a UAE-based firm helping founders and businesses set up, stay compliant and run smoothly. We bring business setup, AML compliance, tax advisory and IT services together under one roof, so our clients have a single, accountable partner for the essentials of operating in the UAE.</p>
              <p>Whether you are forming your first company, preparing for a regulatory inspection or putting the right technology in place for a growing team, we focus on getting it right, explaining it clearly and keeping you moving.</p>
            </div>
          </div>
          <img src="/images/dubai-towers.jpg" alt="Modern Dubai business towers" loading="lazy" className="aspect-[4/3] w-full rounded-card object-cover shadow-card" />
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <div className="card mx-auto max-w-4xl border-l-4 border-l-brand p-8 sm:p-12">
            <p className="eyebrow">Our mission</p>
            <p className="mt-5 font-heading text-2xl font-bold leading-snug text-navy sm:text-3xl" data-testid="about-mission">
              To make starting, running and protecting a business in the UAE simpler, more transparent and more secure for every client we serve.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Our values" title="What guides our work" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="card p-6" data-testid="value-card">
                <span className="icon-tile"><v.icon className="h-6 w-6" aria-hidden="true" /></span>
                <h3 className="mt-5 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-body">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section on-dark bg-ink">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHeading light eyebrow="What makes us different" title="Joined-up support, not a list of separate vendors" />
          <ul className="grid gap-4">
            {different.map((d) => (
              <li key={d} className="flex gap-4 rounded-card border border-white/10 bg-white/[0.03] p-5 text-[15px] text-slate-200">
                <Check className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" /> {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Let’s talk about your plans" />
    </>
  );
}
