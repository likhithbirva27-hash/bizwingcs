import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Plus } from 'lucide-react';
import { waHref } from '../config/site.js';
import { WhatsAppIcon } from './WhatsApp.jsx';

export function SectionHeading({ eyebrow, title, text, light = false, center = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</p>}
      <h2 className={`h2 mt-4 ${light ? 'text-white' : ''}`}>{title}</h2>
      {text && <p className={`mt-4 text-base leading-relaxed md:text-lg ${light ? 'text-slate-300' : 'text-body'}`}>{text}</p>}
    </div>
  );
}

export function PageHero({ title, intro, crumbs = [], image }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink">
      {image && <img src={image} alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
      <div className="container-x py-16 sm:py-20">
        <nav aria-label="Breadcrumb" className="fade-in">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-300">
            <li><Link to="/" className="hover:text-white" data-testid="breadcrumb-home">Home</Link></li>
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                {c.to && i < crumbs.length - 1 ? (
                  <Link to={c.to} className="hover:text-white">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="text-white">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="fade-in-2 mt-6 max-w-3xl text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl" data-testid="page-title">{title}</h1>
        <span className="mt-6 block h-1 w-16 rounded-full bg-brand" aria-hidden="true" />
        {intro && <p className="fade-in-3 mt-6 max-w-2xl text-base leading-relaxed text-slate-200 md:text-lg">{intro}</p>}
      </div>
    </section>
  );
}

export function CtaBand({ title = 'Ready to get started?', text = 'Book a free, no-obligation consultation and get a clear plan for your business.', to = '/contact', label = 'Book a consultation' }) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-x">
        <div className="on-dark relative overflow-hidden rounded-card bg-navy px-6 py-12 sm:px-12 sm:py-14">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[28px] border-white/[0.04]" aria-hidden="true" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">{title}</h2>
              <p className="mt-3 text-base text-slate-300">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to={to} className="btn-primary" data-testid="cta-band-primary">{label} <ArrowRight className="h-4 w-4" /></Link>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-ghost-light" data-testid="cta-band-whatsapp"><WhatsAppIcon className="h-4 w-4" /> WhatsApp us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq({ items, idPrefix = 'faq' }) {
  return (
    <div className="divide-y divide-navy/10 rounded-card border border-navy/[0.08] bg-white shadow-card">
      {items.map((f, i) => (
        <details key={f.q} className="group" data-testid={`${idPrefix}-item-${i}`}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-5 font-semibold text-navy sm:px-7">
            <span>{f.q}</span>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist text-navy transition-transform group-open:rotate-45 group-open:bg-brand group-open:text-white">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <p className="px-5 pb-6 text-[15px] leading-relaxed text-body sm:px-7">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Steps({ steps }) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="card relative p-6">
          <span className="font-heading text-4xl font-extrabold text-navy/10">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-body">{s.text}</p>
          <span className="absolute left-6 top-0 h-1 w-10 rounded-b bg-brand" aria-hidden="true" />
        </li>
      ))}
    </ol>
  );
}

export function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <Link
      to={`/services/${service.slug}`}
      data-testid={`service-card-${service.slug}`}
      className="card group flex h-full flex-col p-7 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lift"
    >
      <span className="icon-tile"><Icon className="h-6 w-6" aria-hidden="true" /></span>
      <h3 className="mt-6 text-xl font-bold">{service.title}</h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-body">{service.summary}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy group-hover:text-brand">
        Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
