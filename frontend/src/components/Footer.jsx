import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Linkedin, Instagram, Facebook, Twitter, ArrowUp } from 'lucide-react';
import { site, telHref, mailHref, waHref } from '../config/site.js';
import { compliancePages, compliancePath } from '../data/compliance.js';
import { WhatsAppIcon } from './WhatsApp.jsx';

const socialIcons = { linkedin: Linkedin, instagram: Instagram, facebook: Facebook, x: Twitter };

const quickLinks = [
  ['Home', '/'],
  ['Services', '/services'],
  ['Industries', '/industries'],
  ['About', '/about'],
  ['Contact', '/contact'],
];

function FooterHeading({ children }) {
  return <h2 className="mb-5 font-heading text-sm font-bold uppercase tracking-[0.14em] text-white">{children}</h2>;
}

export default function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => url);
  const linkCls = 'text-sm text-slate-300 transition-colors hover:text-white';

  return (
    <footer className="on-dark bg-ink text-slate-300" data-testid="site-footer">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.1fr_1fr_0.8fr_1.3fr] lg:gap-10 lg:py-20">
        <div>
          <img src="/logo-white.svg" alt="BizWing Corporate Services" width="180" height="63" className="h-12 w-auto" loading="lazy" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-slate-300">{site.shortDescription}</p>
          <p className="mt-4 font-heading text-sm font-bold text-white">{site.tagline}</p>
          {socials.length > 0 && (
            <div className="mt-6 flex gap-3">
              {socials.map(([key, url]) => {
                const Icon = socialIcons[key];
                return (
                  <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={key} data-testid={`footer-social-${key}`} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 hover:border-white hover:text-white">
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <FooterHeading>Compliance</FooterHeading>
          <ul className="space-y-3">
            {compliancePages.map((c) => (
              <li key={c.slug}><Link to={compliancePath(c.slug)} className={linkCls} data-testid={`footer-compliance-${c.slug}`}>{c.short}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>Other services</FooterHeading>
          <ul className="space-y-3">
            {[['tax-advisory', 'Tax Advisory'], ['accounting-bookkeeping', 'Accounting & Bookkeeping'], ['it-services', 'IT & Cybersecurity'], ['business-setup', 'Corporate support']].map(([slug, label]) => (
              <li key={slug}><Link to={`/services/${slug}`} className={linkCls} data-testid={`footer-service-${slug}`}>{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>Quick links</FooterHeading>
          <ul className="space-y-3">
            {quickLinks.map(([label, to]) => (
              <li key={to}><Link to={to} className={linkCls} data-testid={`footer-link-${label.toLowerCase()}`}>{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>Contact</FooterHeading>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" /><a href={telHref} className={linkCls} data-testid="footer-phone">{site.phone}</a></li>
            <li className="flex gap-3"><WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" /><a href={waHref} target="_blank" rel="noopener noreferrer" className={linkCls} data-testid="footer-whatsapp">WhatsApp: {site.whatsapp}</a></li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" /><a href={mailHref} className={`${linkCls} break-all`} data-testid="footer-email">{site.email}</a></li>
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" /><span>{site.address}</span></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" /><span>{site.workingHours}</span></li>
          </ul>
        </div>
      </div>

      <div className="container-x"><div className="h-px bg-gradient-to-r from-brand via-brand/50 to-white/10" aria-hidden="true" /></div>
      <div>
        <div className="container-x flex flex-col gap-4 pb-24 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p data-testid="footer-copyright">
            © {new Date().getFullYear()} {site.legalName.replace(/\.$/, '')}. All rights reserved. · Trade Licence No. {site.tradeLicence}
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white" data-testid="footer-privacy-link">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white" data-testid="footer-terms-link">Terms of Use</Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-brand hover:bg-brand"
              data-testid="footer-back-to-top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
