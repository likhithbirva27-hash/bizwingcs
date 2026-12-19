import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, ArrowRight } from 'lucide-react';
import { services, subId } from '../data/services.js';

export function MegaMenu({ active }) {
  const [open, setOpen] = useState(false);
  const timer = useRef(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      clearTimeout(timer.current);
    };
  }, []);

  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div onMouseEnter={show} onMouseLeave={hide} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) hide(); }}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        data-testid="nav-services-dropdown"
        className={`inline-flex items-center gap-1 py-2 text-[15px] font-medium transition-colors hover:text-brand ${active ? 'text-brand' : 'text-navy'}`}
      >
        Services <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full" data-testid="mega-menu">
          <div className="container-x">
            <div className="fade-in-fast overflow-hidden rounded-b-2xl border border-t-0 border-navy/[0.08] bg-white shadow-lift">
              <div className="grid grid-cols-4 gap-2 p-4">
                {services.map((s) => (
                  <div key={s.slug} className="rounded-xl p-5 transition-colors hover:bg-mist">
                    <Link to={`/services/${s.slug}`} className="group block" data-testid={`nav-dropdown-${s.slug}`}>
                      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-white"><s.icon className="h-5 w-5" aria-hidden="true" /></span>
                      <span className="mt-4 block font-heading text-[15px] font-bold text-navy group-hover:text-brand">{s.title}</span>
                      <span className="mt-1 block text-[13px] leading-snug text-body">{s.menuLine}</span>
                    </Link>
                    <ul className="mt-4 space-y-2 border-t border-navy/10 pt-4">
                      {s.subs.slice(0, 3).map((sub) => (
                        <li key={sub.title}>
                          <Link to={`/services/${s.slug}#${subId(sub.title)}`} className="flex items-start gap-1.5 text-[13px] text-navy hover:text-brand">
                            <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" /> {sub.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between gap-6 bg-mist px-9 py-4 text-sm">
                <span className="text-body">Not sure which service you need? <Link to="/contact" className="font-semibold text-navy underline underline-offset-2 hover:text-brand">Book a free consultation</Link></span>
                <Link to="/services" className="inline-flex items-center gap-1.5 font-semibold text-navy hover:text-brand" data-testid="nav-dropdown-all">View all services <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
