# BizWing Corporate Services – PRD

## Original problem statement
Build a professional, mobile-first marketing website for BizWing Corporate Services, a UAE corporate services firm (business setup, AML compliance, tax, management services and IT services). English only. Frontend-only static site: React + Vite + Tailwind, no backend/DB/admin. React Router clean URLs with .htaccess, _redirects and vercel.json fallbacks. Web3Forms contact form (key placeholder in src/config/site.js) with honeypot, validation, success/error states, consent checkbox. All business details in one config file with placeholders. README. Brand colours navy #11203A / #192233, red #E41E2F, Montserrat + Inter, tagline "Formation. Compliance. Confidence.", supplied SVG logo (navy + white variant, BW favicon). Pages: Home, Services, 4 service pages, Industries, About, Contact, Privacy, Terms, 404. Floating WhatsApp, SEO (per-page title/meta, OG, sitemap, robots, JSON-LD), accessibility.

## Architecture
- /app/frontend = Vite 5 + React 18 + React Router 6 + Tailwind 3 + lucide-react. `npm run build` → dist/.
- src/config/site.js: all business details + Web3Forms key.
- src/data/seo.js: per-page title/description; vite.config.js plugin generates per-route HTML, 404.html, sitemap.xml, robots.txt and JSON-LD at build.
- src/data/services.js, industries.js: content.

## Implemented (2026-12-19)
- All 11 routes + 404, sticky header with services dropdown and mobile menu, footer, floating WhatsApp
- Contact form (validation, honeypot, Web3Forms POST, not-configured/error/success states, ?service= preselect)
- SEO build plugin, SPA fallbacks, README

## Visual upgrade (2026-12-19)
- Top bar, white sticky header with scroll shadow, larger logo, services mega-menu with sub-service deep links
- Split home hero with layered photo + floating card, overlapping trust strip, larger service cards, Why BizWing + highlight panel, timeline process, industry tiles, config-driven testimonials (hidden when empty), two-column FAQ with smooth accordion, deep-navy CTA band
- Service pages: hero CTAs, sticky help box, proper sub-service headings, related services; About mission/vision + why band; Contact redesign + success state; footer red divider + back-to-top; WhatsApp "Chat with us" label

## Compliance-first repositioning (2026-12-19)
- Home retitled "AML & Compliance Consultants in the UAE"; compliance-first hero, trust strip, obligations checklist, 6 compliance cards, who must comply, Assess/Design/Implement/Monitor, supporting services, compliance FAQ, health-check CTA
- Nav: Home · Compliance (mega-menu of 6 pages + hub) · Tax · IT & Cybersecurity · Industries · About · Contact
- /services/aml-compliance hub + 6 /compliance/* pages (data in src/data/compliance.js), all in sitemap
- Business setup retitled Corporate Support Services (footer + Services page only); IT renamed IT & Cybersecurity with data-protection section; About/Industries/footer/contact dropdown reworked

## Backlog
- P1: Real contact details, Web3Forms key, map URL, domain (client)
- P2: Legal review of Privacy/Terms; analytics (needs privacy update); Arabic version
