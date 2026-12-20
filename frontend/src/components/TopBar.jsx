import { Phone, Mail, Linkedin, Twitter } from 'lucide-react';
import { site, telHref, mailHref } from '../config/site.js';

export function TopBar() {
  return (
    <div className="on-dark hidden bg-ink text-[13px] text-slate-300 lg:block" data-testid="top-bar">
      <div className="container-x flex h-10 items-center justify-between gap-6">
        <div className="flex items-center gap-7">
          <a href={telHref} className="inline-flex items-center gap-2 hover:text-white" data-testid="topbar-phone"><Phone className="h-3.5 w-3.5 text-brand" aria-hidden="true" /> {site.phone}</a>
          <a href={mailHref} className="inline-flex items-center gap-2 hover:text-white" data-testid="topbar-email"><Mail className="h-3.5 w-3.5 text-brand" aria-hidden="true" /> {site.email}</a>
        </div>
        <div className="flex items-center gap-5">
          {site.social.linkedin && (
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="BizWing on LinkedIn" className="hover:text-white" data-testid="topbar-linkedin">
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {site.social.x && (
            <a href={site.social.x} target="_blank" rel="noopener noreferrer" aria-label="BizWing on X" className="hover:text-white" data-testid="topbar-x">
              <Twitter className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
