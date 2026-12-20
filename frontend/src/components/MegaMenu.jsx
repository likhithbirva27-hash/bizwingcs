import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ArrowRight, ShieldCheck } from 'lucide-react';
import { compliancePages, compliancePath } from '../data/compliance.js';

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
        className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-2 text-[15px] font-medium transition-colors hover:text-brand ${active ? 'text-brand' : 'text-navy'}`}
      >
        Compliance <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full" data-testid="mega-menu">
          <div className="container-x">
            <div className="fade-in-fast overflow-hidden rounded-b-2xl border border-t-0 border-navy/[0.08] bg-white shadow-lift">
              <div className="grid grid-cols-[1fr_1fr_1fr_0.9fr] gap-2 p-4">
                {compliancePages.map((c) => (
                  <Link key={c.slug} to={compliancePath(c.slug)} className="group flex gap-4 rounded-xl p-4 transition-colors hover:bg-mist" data-testid={`nav-dropdown-${c.slug}`}>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy text-white"><c.icon className="h-5 w-5" aria-hidden="true" /></span>
                    <span>
                      <span className="block font-heading text-[15px] font-bold text-navy group-hover:text-brand">{c.short}</span>
                      <span className="mt-1 block text-[13px] leading-snug text-body">{c.menuLine}</span>
                    </span>
                  </Link>
                ))}
                <Link to="/services/aml-compliance" className="on-dark group col-start-4 row-span-2 row-start-1 flex flex-col justify-between rounded-xl bg-navy p-6 text-white" data-testid="nav-dropdown-hub">
                  <span>
                    <ShieldCheck className="h-7 w-7 text-brand" aria-hidden="true" />
                    <span className="mt-4 block font-heading text-lg font-bold">AML & Compliance overview</span>
                    <span className="mt-2 block text-[13px] leading-relaxed text-slate-300">Your UAE AML/CFT obligations and how we help you meet them.</span>
                  </span>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">Explore compliance <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              </div>
              <div className="flex items-center justify-between gap-6 bg-mist px-9 py-4 text-sm">
                <span className="text-body">Inspection coming up? <Link to="/contact?service=aml-audit" className="font-semibold text-navy underline underline-offset-2 hover:text-brand">Request an AML health check</Link></span>
                <Link to="/services" className="inline-flex items-center gap-1.5 font-semibold text-navy hover:text-brand" data-testid="nav-dropdown-all">All services <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
