import { Phone, Mail, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';
import { site, telHref, mailHref } from '../config/site.js';

const socialLinks = [
  { key: 'linkedin', label: 'LinkedIn', Icon: Linkedin },
  { key: 'facebook', label: 'Facebook', Icon: Facebook },
  { key: 'instagram', label: 'Instagram', Icon: Instagram },
  { key: 'x', label: 'X', Icon: Twitter },
];

export function TopBar() {
  return (
    <div className="on-dark hidden bg-ink text-[13px] text-slate-300 lg:block" data-testid="top-bar">
      <div className="container-x flex h-10 items-center justify-between gap-6">
        <div className="flex items-center gap-7">
          <a href={telHref} className="inline-flex items-center gap-2 hover:text-white" data-testid="topbar-phone"><Phone className="h-3.5 w-3.5 text-brand" aria-hidden="true" /> {site.phone}</a>
          <a href={mailHref} className="inline-flex items-center gap-2 hover:text-white" data-testid="topbar-email"><Mail className="h-3.5 w-3.5 text-brand" aria-hidden="true" /> {site.email}</a>
        </div>
        <div className="flex items-center gap-5">
          {socialLinks.filter((x) => site.social[x.key]).map(({ key, label, Icon }) => (
            <a key={key} href={site.social[key]} target="_blank" rel="noopener noreferrer" aria-label={`BizWing on ${label}`} className="hover:text-white" data-testid={`topbar-${key}`}>
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
