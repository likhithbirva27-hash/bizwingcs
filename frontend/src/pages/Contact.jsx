import { Phone, Mail, MapPin, Clock, MapPinned } from 'lucide-react';
import { Seo } from '../components/Seo.jsx';
import { PageHero } from '../components/Sections.jsx';
import { ContactForm } from '../components/ContactForm.jsx';
import { WhatsAppIcon } from '../components/WhatsApp.jsx';
import { pageMeta } from '../data/seo.js';
import { site, telHref, mailHref, waHref } from '../config/site.js';

const cards = [
  { icon: Phone, label: 'Phone', value: site.phone, href: telHref, id: 'phone' },
  { icon: WhatsAppIcon, label: 'WhatsApp', value: site.whatsapp, href: waHref, external: true, id: 'whatsapp' },
  { icon: Mail, label: 'Email', value: site.email, href: mailHref, id: 'email' },
  { icon: MapPin, label: 'Office', value: site.address, id: 'address' },
  { icon: Clock, label: 'Working hours', value: site.workingHours, id: 'hours' },
];

function ContactCard({ c }) {
  const inner = (
    <>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white"><c.icon className="h-5 w-5" aria-hidden="true" /></span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold uppercase tracking-wider text-body">{c.label}</span>
        <span className="mt-0.5 block break-words font-semibold text-navy">{c.value}</span>
      </span>
    </>
  );
  const cls = 'card flex items-center gap-4 p-5';
  return c.href ? (
    <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`${cls} transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-lift`} data-testid={`contact-card-${c.id}`}>{inner}</a>
  ) : (
    <div className={cls} data-testid={`contact-card-${c.id}`}>{inner}</div>
  );
}

export default function Contact() {
  return (
    <>
      <Seo page={pageMeta.contact} />
      <PageHero
        title="Book a consultation"
        intro="Tell us a little about your business and what you need. We’ll get back to you with clear next steps – or reach us directly by phone, WhatsApp or email."
        crumbs={[{ label: 'Contact' }]}
        image="/images/dubai-towers.jpg"
      />
      <section className="section bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
          <ContactForm />
          <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Reach us directly</p>
            {cards.map((c) => <ContactCard key={c.id} c={c} />)}
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-x">
          <h2 className="h2 mb-8">Find our office</h2>
          {site.mapEmbedUrl ? (
            <iframe
              title="BizWing office location"
              src={site.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[420px] w-full rounded-2xl border-0 shadow-card"
              data-testid="contact-map"
            />
          ) : (
            <div className="relative flex h-[340px] flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-navy/10 bg-mist p-6 text-center" data-testid="contact-map-placeholder">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white shadow-lift"><MapPinned className="h-6 w-6" aria-hidden="true" /></span>
              <p className="font-semibold text-navy">{site.address}</p>
              <p className="max-w-md text-sm text-body">[MAP PLACEHOLDER] Add your Google Maps embed URL to <code>mapEmbedUrl</code> in src/config/site.js to show the map here.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
