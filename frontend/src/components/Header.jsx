import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Phone } from 'lucide-react';
import { services } from '../data/services.js';
import { site, telHref } from '../config/site.js';

const navLinkClass = ({ isActive }) =>
  `relative py-2 text-[15px] font-medium transition-colors hover:text-brand ${isActive ? 'text-brand' : 'text-navy'}`;

function ServicesDropdown({ active }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        data-testid="nav-services-dropdown"
        className={`inline-flex items-center gap-1 py-2 text-[15px] font-medium transition-colors hover:text-brand ${active ? 'text-brand' : 'text-navy'}`}
      >
        Services <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-3">
          <div className="card p-2" role="menu">
            {services.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                role="menuitem"
                data-testid={`nav-dropdown-${s.slug}`}
                className="flex items-start gap-3 rounded-[10px] p-3 transition-colors hover:bg-mist"
              >
                <s.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-semibold text-navy">{s.title}</span>
                  <span className="block text-xs text-body">{s.menuLine}</span>
                </span>
              </Link>
            ))}
            <Link to="/services" role="menuitem" data-testid="nav-dropdown-all" className="mt-1 block rounded-[10px] border-t border-navy/10 p-3 text-sm font-semibold text-navy hover:text-brand">
              View all services →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function MobileMenu({ onClose }) {
  return (
    <div className="border-t border-navy/10 bg-white lg:hidden" data-testid="mobile-menu">
      <nav className="container-x flex flex-col py-4" aria-label="Mobile">
        <NavLink to="/" end onClick={onClose} className="py-3 font-medium text-navy" data-testid="mobile-nav-home">Home</NavLink>
        <NavLink to="/services" end onClick={onClose} className="py-3 font-medium text-navy" data-testid="mobile-nav-services">Services</NavLink>
        <div className="mb-2 ml-3 flex flex-col border-l-2 border-brand/30 pl-4">
          {services.map((s) => (
            <NavLink key={s.slug} to={`/services/${s.slug}`} onClick={onClose} className="py-2 text-sm text-body" data-testid={`mobile-nav-${s.slug}`}>
              {s.title}
            </NavLink>
          ))}
        </div>
        <NavLink to="/industries" onClick={onClose} className="py-3 font-medium text-navy" data-testid="mobile-nav-industries">Industries</NavLink>
        <NavLink to="/about" onClick={onClose} className="py-3 font-medium text-navy" data-testid="mobile-nav-about">About</NavLink>
        <NavLink to="/contact" onClick={onClose} className="py-3 font-medium text-navy" data-testid="mobile-nav-contact">Contact</NavLink>
        <div className="mt-4 flex flex-col gap-3">
          <Link to="/contact" onClick={onClose} className="btn-primary" data-testid="mobile-book-consultation">Book a consultation</Link>
          <a href={telHref} className="btn-outline" data-testid="mobile-call-link"><Phone className="h-4 w-4" /> {site.phone}</a>
        </div>
      </nav>
    </div>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${scrolled ? 'shadow-[0_6px_24px_-12px_rgba(17,32,58,0.25)]' : 'border-b border-navy/[0.06]'}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link to="/" aria-label="BizWing Corporate Services – Home" data-testid="header-logo-link" className="shrink-0">
          <img src="/logo.svg" alt="BizWing Corporate Services" width="158" height="55" className="h-10 w-auto sm:h-11" />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          <NavLink to="/" end className={navLinkClass} data-testid="nav-home">Home</NavLink>
          <ServicesDropdown active={pathname.startsWith('/services')} />
          <NavLink to="/industries" className={navLinkClass} data-testid="nav-industries">Industries</NavLink>
          <NavLink to="/about" className={navLinkClass} data-testid="nav-about">About</NavLink>
          <NavLink to="/contact" className={navLinkClass} data-testid="nav-contact">Contact</NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn-primary hidden px-5 py-2.5 sm:inline-flex" data-testid="header-book-consultation">
            Book a consultation
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy hover:bg-mist lg:hidden"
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
