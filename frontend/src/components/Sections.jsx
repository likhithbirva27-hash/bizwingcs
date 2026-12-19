import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Plus, Phone, Mail, Check, Quote, MessageSquareText } from 'lucide-react';
import { site, telHref, mailHref, waHref } from '../config/site.js';
import { WhatsAppIcon } from './WhatsApp.jsx';
import { LinePattern, SectionHeading } from './Primitives.jsx';

export function HeroActions({ to = '/contact', label = 'Book a free consultation', secondary }) {
  return (
    <>
      <Link to={to} className="btn-primary px-7 py-3.5" data-testid="hero-primary-cta">{label} <ArrowRight className="h-4 w-4" /></Link>
      {secondary ? (
        <Link to={secondary.to} className="btn-ghost-light px-7 py-3.5" data-testid="hero-secondary-cta">{secondary.label}</Link>
      ) : (
      <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-ghost-light px-7 py-3.5" data-testid="hero-whatsapp-cta">
        <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
      </a>
      )}
    </>
  );
}

export function PageHero({ title, intro, crumbs = [], image, actions }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink">
      {image && <img src={image} alt="" aria-hidden="true" width="1600" height="1067" className="absolute inset-0 -z-20 h-full w-full object-cover" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/[0.93] to-navy/75" />
      <LinePattern className="-z-10 text-white/[0.04]" />
      <div className="container-x py-20 lg:py-28">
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
        <h1 className="fade-in-2 mt-6 max-w-4xl text-[clamp(2.25rem,1.5rem+2.8vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.02em] text-white" data-testid="page-title">{title}</h1>
        <span className="mt-7 block h-1 w-16 rounded-full bg-brand" aria-hidden="true" />
        {intro && <p className="fade-in-3 mt-7 max-w-[62ch] text-base leading-relaxed text-slate-200 md:text-lg">{intro}</p>}
        {actions && <div className="fade-in-3 mt-9 flex flex-col flex-wrap gap-3 sm:flex-row">{actions}</div>}
      </div>
    </section>
  );
}

export function CtaBand({ title = 'Ready to get started?', text = 'Book a free, no-obligation consultation and get a clear plan for your business.', to = '/contact', label = 'Book a free consultation', secondary }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink py-16 lg:py-24" data-testid="cta-band">
      <LinePattern className="-z-10 text-white/[0.04]" />
      <div aria-hidden="true" className="absolute -right-24 top-1/2 -z-10 h-96 w-96 -translate-y-1/2 rounded-full bg-brand/15 blur-3xl" />
      <div className="container-x grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center">
        <div className="border-l-4 border-brand pl-6 sm:pl-8">
          <h2 className="h2 text-white" data-testid="cta-band-title">{title}</h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-slate-300 md:text-lg">{text}</p>
        </div>
        <div className="lg:justify-self-end">
          <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
            <Link to={to} className="btn-primary px-7 py-3.5" data-testid="cta-band-primary">{label} <ArrowRight className="h-4 w-4" /></Link>
            {secondary ? (
              <Link to={secondary.to} className="btn-ghost-light px-7 py-3.5" data-testid="cta-band-secondary">{secondary.label}</Link>
            ) : (
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-ghost-light px-7 py-3.5" data-testid="cta-band-whatsapp"><WhatsAppIcon className="h-4 w-4" /> WhatsApp us</a>
            )}
          </div>
          <div className="mt-6 flex flex-col gap-3 text-sm text-slate-300 sm:flex-row sm:gap-7">
            <a href={telHref} className="inline-flex items-center gap-2 hover:text-white" data-testid="cta-band-phone"><Phone className="h-4 w-4 text-brand" aria-hidden="true" /> {site.phone}</a>
            <a href={mailHref} className="inline-flex items-center gap-2 break-all hover:text-white" data-testid="cta-band-email"><Mail className="h-4 w-4 text-brand" aria-hidden="true" /> {site.email}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Accordion({ items, idPrefix = 'faq' }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-navy/10 self-start rounded-2xl border border-navy/[0.08] bg-white shadow-card">
      {items.map((f, i) => {
        const isOpen = open === i;
        const pid = `${idPrefix}-panel-${i}`;
        return (
          <div key={f.q} data-testid={`${idPrefix}-item-${i}`}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={pid}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-heading text-[15px] font-bold text-navy sm:px-8 sm:text-base"
                data-testid={`${idPrefix}-toggle-${i}`}
              >
                <span>{f.q}</span>
                <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-300 motion-reduce:transition-none ${isOpen ? 'rotate-45 bg-brand text-white' : 'bg-mist text-navy'}`}>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div id={pid} className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className="max-w-[70ch] px-6 pb-6 text-[15px] leading-relaxed text-body sm:px-8">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function FaqSection({ title = 'Frequently asked questions', text = 'Clear answers to the questions we hear most often.', items, idPrefix = 'faq', className = 'bg-white' }) {
  return (
    <section className={`section ${className}`}>
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow="FAQ" title={title} text={text} />
          <div className="mt-10 rounded-2xl border border-navy/10 bg-mist p-7" data-testid="faq-contact-prompt">
            <MessageSquareText className="h-7 w-7 text-brand" aria-hidden="true" />
            <p className="mt-4 font-heading text-lg font-bold text-navy">Still have a question?</p>
            <p className="mt-2 text-[15px] text-body">Speak to our team directly – we reply in plain English.</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href={telHref} className="btn-outline" data-testid="faq-call"><Phone className="h-4 w-4" /> Call us</a>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-outline" data-testid="faq-whatsapp"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
            </div>
          </div>
        </div>
        <Accordion items={items} idPrefix={idPrefix} />
      </div>
    </section>
  );
}

export function Timeline({ steps, ring = 'ring-white' }) {
  return (
    <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8" data-testid="process-timeline">
      <span aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-px bg-navy/15 lg:bottom-auto lg:left-[12.5%] lg:right-[12.5%] lg:h-px lg:w-auto" />
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex gap-6 lg:flex-col lg:items-center lg:text-center">
          <span className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy font-heading text-[15px] font-extrabold text-white ring-8 ${ring}`}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="lg:mt-6">
            <h3 className="text-lg font-bold">{s.title}</h3>
            <p className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-body lg:mx-auto">{s.text}</p>
          </div>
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
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy/[0.07] bg-white p-8 shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-10"
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-white"><Icon className="h-6 w-6" aria-hidden="true" /></span>
      <h3 className="mt-7 text-xl font-bold sm:text-2xl">{service.title}</h3>
      <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-body">{service.summary}</p>
      <ul className="mt-6 flex-1 space-y-2.5 border-t border-navy/10 pt-6">
        {service.subs.slice(0, 3).map((sub) => (
          <li key={sub.title} className="flex items-start gap-2.5 text-sm font-medium text-navy">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" /> {sub.title}
          </li>
        ))}
      </ul>
      <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy group-hover:text-brand">
        Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}

export function IndustryTile({ industry, showText = true, to }) {
  const Icon = industry.icon;
  const body = (
    <>
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/[0.08] text-brand transition-colors duration-300 group-hover:bg-white/10 group-hover:text-white">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-base font-bold transition-colors duration-300 group-hover:text-white">{industry.title}</h3>
      {showText && <p className="mt-2 text-[15px] leading-relaxed text-body transition-colors duration-300 group-hover:text-slate-200">{industry.text}</p>}
    </>
  );
  const cls = 'group block h-full rounded-2xl border border-navy/[0.07] bg-white p-6 shadow-card transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-navy hover:bg-navy';
  return to ? <Link to={to} className={cls} data-testid="industry-tile">{body}</Link> : <div className={cls} data-testid="industry-tile">{body}</div>;
}

export function Testimonials() {
  const items = Array.isArray(site.testimonials) ? site.testimonials.filter((t) => t?.quote) : [];
  if (!items.length) return null;
  return (
    <section className="section bg-white" data-testid="testimonials-section">
      <div className="container-x">
        <SectionHeading eyebrow="Client feedback" title="What our clients say" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t, i) => (
            <figure key={i} className="card flex h-full flex-col p-8">
              <Quote className="h-8 w-8 text-brand" aria-hidden="true" />
              <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-navy">“{t.quote}”</blockquote>
              <figcaption className="mt-6 border-t border-navy/10 pt-5 text-sm">
                <span className="block font-bold text-navy">{t.name}</span>
                {(t.role || t.company) && <span className="text-body">{[t.role, t.company].filter(Boolean).join(', ')}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
