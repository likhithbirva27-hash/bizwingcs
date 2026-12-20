import { Seo } from '../components/Seo.jsx';
import { SectionHeading, Photo } from '../components/Primitives.jsx';
import { PageHero, HeroActions, CtaBand, FaqSection, Timeline } from '../components/Sections.jsx';
import { ComplianceGrid, ObligationsPanel, WhoMustComply } from '../components/Compliance.jsx';
import { approachSteps } from '../data/compliance.js';
import { pageMeta } from '../data/seo.js';
import { consultCta, healthCheckCta } from './HomeCompliance.jsx';

export const hubFaqs = [
  { q: 'Which UAE businesses must comply with AML/CFT requirements?', a: 'Financial institutions and designated non-financial businesses and professions (DNFBPs), including real estate brokers, dealers in precious metals and stones, accountants, auditors, lawyers, corporate service providers, and virtual asset service providers, among others. Coverage depends on your activities.' },
  { q: 'Who supervises my business for AML purposes?', a: 'That depends on your licence and activity. Supervisors can include federal authorities, free zone authorities and financial regulators. We help you identify yours and understand its expectations.' },
  { q: 'What is the first step if we have nothing in place?', a: 'Usually a documented risk assessment, followed by policies and procedures, goAML registration and the appointment of a compliance officer. We help you prioritise based on your situation.' },
  { q: 'We already have policies. Are we compliant?', a: 'Not necessarily. Supervisors look at whether controls are applied in practice and evidenced. A health check shows whether your programme works as written.' },
  { q: 'Can you support us on an ongoing basis?', a: 'Yes. Many clients combine outsourced MLRO support, periodic screening reviews and annual training into an ongoing arrangement.' },
  { q: 'How are your fees structured?', a: 'Fees depend on scope. After a free consultation we provide a written quote, either per project or as an ongoing arrangement.' },
];

export default function ComplianceHub() {
  return (
    <>
      <Seo page={pageMeta['aml-compliance']} />
      <PageHero
        title="AML & Compliance Services in the UAE"
        intro="Practical AML/CFT compliance for regulated UAE businesses – from risk assessment and policies to outsourced MLRO support, screening, goAML reporting, training and independent review."
        crumbs={[{ label: 'Services', to: '/services' }, { label: 'AML & Compliance' }]}
        image="/images/compliance-review.webp"
        actions={<HeroActions to={consultCta.to} label={consultCta.label} secondary={healthCheckCta} />}
      />

      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <SectionHeading eyebrow="Overview" title="UAE AML/CFT obligations for regulated businesses" />
            <div className="mt-6 max-w-[65ch] space-y-4 text-base leading-relaxed text-body md:text-lg" data-testid="hub-overview">
              <p>UAE anti-money laundering and counter-terrorist financing requirements reach well beyond banks. Many professional firms, dealers, brokers and service providers are expected to understand their risks, know their customers, report suspicion and show that their controls work.</p>
              <p>Supervisors increasingly look for evidence, not just documents. We help you build a programme that is proportionate to your business, run it consistently and keep the records that demonstrate it.</p>
            </div>
          </div>
          <Photo src="/images/screening-review.webp" alt="Compliance analyst reviewing customer files" className="aspect-[4/3] shadow-card" />
        </div>
        <div className="container-x mt-16"><ObligationsPanel /></div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Compliance services" title="Our compliance services" text="Each service can stand alone or form part of a complete AML/CFT programme." />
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

      <FaqSection title="AML compliance FAQs" text="What regulated businesses most often ask us." items={hubFaqs} idPrefix="hub-faq" />

      <CtaBand title="Not sure where your AML gaps are?" text="Start with a health check or a free consultation and get a clear, prioritised view of what to fix." to={healthCheckCta.to} label={healthCheckCta.label} secondary={consultCta} />
    </>
  );
}
