import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { compliancePages, compliancePath } from '../data/compliance.js';
import { site, telHref } from '../config/site.js';
import { MegaMenu } from './MegaMenu.jsx';
import { ServiceMenu } from './ServiceMenu.jsx';
import { getService, subId } from '../data/services.js';

const navLinkClass = ({ isActive }) => `py-2 text-[15px] font-medium transition-colors hover:text-brand ${isActive ? 'text-brand' : 'text-navy'}`;

function MobileMenu({ onClose }) {
  const item = 'py-3 font-medium text-navy';
  return (
    <div className="max-h-[calc(100svh-72px)] overflow-y-auto border-t border-navy/10 bg-white xl:hidden" data-testid="mobile-menu">
      <nav className="container-x flex flex-col py-4" aria-label="Mobile">
        <NavLink to="/" end onClick={onClose} className={item} data-testid="mobile-nav-home">Home</NavLink>
        <NavLink to="/services/aml-compliance" end onClick={onClose} className={item} data-testid="mobile-nav-compliance">Compliance</NavLink>
        <div className="mb-2 ml-3 flex flex-col border-l-2 border-brand/30 pl-4">
          {compliancePages.map((c) => (
            <NavLink key={c.slug} to={compliancePath(c.slug)} onClick={onClose} className="py-2 text-sm text-body" data-testid={`mobile-nav-${c.slug}`}>{c.short}</NavLink>
          ))}
        </div>
        <NavLink to="/services/tax-advisory" end onClick={onClose} className={item} data-testid="mobile-nav-tax">Tax</NavLink>
        <div className="mb-2 ml-3 flex flex-col border-l-2 border-brand/30 pl-4">
          {getService('tax-advisory').subs.map((x) => (
            <NavLink key={x.title} to={`/services/tax-advisory#${subId(x.title)}`} onClick={onClose} className="py-2 text-sm text-body">{x.title}</NavLink>
          ))}
        </div>
        <NavLink to="/services/accounting-bookkeeping" end onClick={onClose} className={item} data-testid="mobile-nav-accounting">Accounting</NavLink>
        <div className="mb-2 ml-3 flex flex-col border-l-2 border-brand/30 pl-4">
          {getService('accounting-bookkeeping').subs.map((x) => (
            <NavLink key={x.title} to={`/services/accounting-bookkeeping#${subId(x.title)}`} onClick={onClose} className="py-2 text-sm text-body">{x.title}</NavLink>
          ))}
        </div>
        <NavLink to="/services/it-services" end onClick={onClose} className={item} data-testid="mobile-nav-it">IT & Cybersecurity</NavLink>
        <div className="mb-2 ml-3 flex flex-col border-l-2 border-brand/30 pl-4">
          {getService('it-services').subs.map((x) => (
            <NavLink key={x.title} to={`/services/it-services#${subId(x.title)}`} onClick={onClose} className="py-2 text-sm text-body">{x.title}</NavLink>
          ))}
        </div>
        <NavLink to="/industries" onClick={onClose} className={item} data-testid="mobile-nav-industries">Industries</NavLink>
        <NavLink to="/about" onClick={onClose} className={item} data-testid="mobile-nav-about">About</NavLink>
        <NavLink to="/contact" onClick={onClose} className={item} data-testid="mobile-nav-contact">Contact</NavLink>
        <div className="mt-4 flex flex-col gap-3">
          <Link to="/contact?service=aml-compliance" onClick={onClose} className="btn-primary" data-testid="mobile-book-consultation">Book a compliance consultation</Link>
          <a href={telHref} className="btn-outline" data-testid="mobile-call-link"><Phone className="h-4 w-4" /> {site.phone}</a>
        </div>
      </nav>
    </div>
  );
}

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${scrolled || mobileOpen ? 'bg-white shadow-[0_10px_30px_-18px_rgba(17,32,58,0.35)]' : 'border-b border-navy/[0.06] bg-white/[0.97]'}`}
      data-testid="site-header"
    >
      <div className={`container-x flex items-center justify-between gap-6 transition-[height] duration-300 ${scrolled ? 'h-[72px]' : 'h-[72px] lg:h-[86px]'}`}>
        <Link to="/" aria-label="BizWing Corporate Services – Home" data-testid="header-logo-link" className="shrink-0">
          <img src="/logo.svg" alt="BizWing Corporate Services" width="144" height="50" className="h-10 w-auto lg:h-[50px]" />
        </Link>

        <nav className="hidden items-center gap-5 xl:flex 2xl:gap-7" aria-label="Main">
          <NavLink to="/" end className={navLinkClass} data-testid="nav-home">Home</NavLink>
          <MegaMenu active={pathname.startsWith('/compliance') || pathname === '/services/aml-compliance'} />
          <ServiceMenu slug="tax-advisory" label="Tax" />
          <ServiceMenu slug="accounting-bookkeeping" label="Accounting" />
          <ServiceMenu slug="it-services" label="IT & Cybersecurity" />
          <NavLink to="/industries" className={navLinkClass} data-testid="nav-industries">Industries</NavLink>
          <NavLink to="/about" className={navLinkClass} data-testid="nav-about">About</NavLink>
          <NavLink to="/contact" className={navLinkClass} data-testid="nav-contact">Contact</NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/contact?service=aml-compliance" className="btn-primary hidden px-6 py-3 sm:inline-flex" data-testid="header-book-consultation">Book a <span className="hidden 2xl:inline">compliance&nbsp;</span>consultation</Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy hover:bg-mist xl:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            data-testid="mobile-menu-toggle"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
    </header>
  );
}
