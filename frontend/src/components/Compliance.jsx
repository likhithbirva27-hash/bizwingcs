import { Link } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle2, Info } from 'lucide-react';
import { compliancePages, obligations, compliancePath } from '../data/compliance.js';
import { industries } from '../data/industries.js';
import { SectionHeading } from './Primitives.jsx';
import { IndustryTile } from './Sections.jsx';

export function ComplianceCard({ page, compact = false }) {
  const Icon = page.icon;
  return (
    <Link
      to={compliancePath(page.slug)}
      data-testid={`compliance-card-${page.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy/[0.07] bg-white p-8 shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-white"><Icon className="h-6 w-6" aria-hidden="true" /></span>
      <h3 className="mt-7 text-xl font-bold">{page.title}</h3>
      <p className={`mt-3 line-clamp-2 text-[15px] leading-relaxed text-body ${compact ? 'flex-1' : ''}`}>{page.summary}</p>
      {!compact && (
        <ul className="mt-6 flex-1 space-y-2.5 border-t border-navy/10 pt-6">
          {page.includes.slice(0, 3).map((i) => (
            <li key={i.title} className="flex items-start gap-2.5 text-sm font-medium text-navy">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" /> {i.title}
            </li>
          ))}
        </ul>
      )}
      <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy group-hover:text-brand">
        Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}

export function ComplianceGrid({ exclude, compact }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {compliancePages.filter((c) => c.slug !== exclude).map((c) => <ComplianceCard key={c.slug} page={c} compact={compact} />)}
    </div>
  );
}

export function ObligationsPanel() {
  return (
    <div className="overflow-hidden rounded-2xl border border-navy/[0.08] bg-white shadow-lift" data-testid="obligations-panel">
      <ul className="grid md:grid-cols-3">
        {obligations.map((o, i) => (
          <li key={o.title} className={`flex flex-col justify-between gap-4 border-navy/10 p-6 ${i < 8 ? 'border-b' : ''} ${i >= 6 ? 'md:border-b-0' : ''} ${i % 3 !== 2 ? 'md:border-r' : ''}`} data-testid="obligation-item">
            <span className="flex items-start gap-3 font-heading text-[15px] font-bold text-navy">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" /> {o.title}
            </span>
            <Link to={o.to} className="inline-flex items-center gap-1.5 pl-8 text-sm font-semibold text-body hover:text-brand">
              We help with this <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="flex items-start gap-3 bg-mist px-6 py-4 text-sm text-body">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
        Obligations depend on your business activities and your supervisory authority. We confirm exactly what applies to you during the consultation.
      </p>
    </div>
  );
}

export function WhoMustComply({ className = 'bg-mist', withLink = true }) {
  return (
    <section className={`section ${className}`}>
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Who must comply" title="Regulated sectors we support" text="Many UAE businesses outside banking have AML/CFT obligations. These are the sectors we work with most." />
          {withLink && <Link to="/industries" className="btn-outline self-start lg:self-auto" data-testid="who-must-comply-link">See how we help each sector <ArrowRight className="h-4 w-4" /></Link>}
        </div>
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {industries.map((i) => <IndustryTile key={i.title} industry={i} showText={false} to="/industries" />)}
        </div>
      </div>
    </section>
  );
}
