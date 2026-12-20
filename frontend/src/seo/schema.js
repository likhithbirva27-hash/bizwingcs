// Structured data (JSON-LD) so Google understands who BizWing is, where it is and what it offers.
import { site } from '../config/site.js';
import { base, urlFor } from './head.js';
import { services } from '../data/services.js';
import { compliancePages } from '../data/compliance.js';
import { pages } from '../data/seo.js';
import { homeFaqs } from '../pages/HomeCompliance.jsx';
import { hubFaqs } from '../pages/ComplianceHub.jsx';

const ORG = `${base}/#organization`;
const SITE = `${base}/#website`;
const areaServed = [
  ...['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain'].map((name) => ({ '@type': 'City', name })),
  { '@type': 'Country', name: 'United Arab Emirates' },
];

function organization() {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG,
    name: site.name,
    legalName: site.legalName,
    alternateName: ['BizWing', 'BizWing CS'],
    description: site.shortDescription,
    slogan: site.tagline,
    url: base + '/',
    logo: { '@type': 'ImageObject', url: base + '/logo.svg' },
    image: base + site.ogImage,
    telephone: site.phone,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address,
      addressLocality: site.city || 'Dubai',
      addressRegion: site.city || 'Dubai',
      addressCountry: 'AE',
    },
    areaServed,
    knowsAbout: [
      'AML/CFT compliance', 'Outsourced MLRO', 'goAML registration and reporting', 'KYC, CDD and sanctions screening',
      'AML audit and health check', 'UAE corporate tax', 'UAE VAT', 'Accounting and bookkeeping', 'IT support and cybersecurity',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: [
        ...services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, url: urlFor(`/services/${s.slug}`) } })),
        ...compliancePages.map((c) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: c.title, url: urlFor(`/compliance/${c.slug}`) } })),
      ],
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

const crumbName = { services: 'Services', industries: 'Who must comply', about: 'About', contact: 'Contact', 'privacy-policy': 'Privacy Policy', terms: 'Terms of Use' };

function breadcrumbs(path) {
  if (path === '/') return null;
  const items = [{ name: 'Home', url: urlFor('/') }];
  const [section, slug] = path.slice(1).split('/');
  if (section === 'services' && slug) {
    items.push({ name: 'Services', url: urlFor('/services') });
    items.push({ name: services.find((s) => s.slug === slug)?.title || slug, url: urlFor(path) });
  } else if (section === 'compliance' && slug) {
    items.push({ name: 'Services', url: urlFor('/services') });
    items.push({ name: 'AML & Compliance', url: urlFor('/services/aml-compliance') });
    items.push({ name: compliancePages.find((c) => c.slug === slug)?.title || slug, url: urlFor(path) });
  } else {
    items.push({ name: crumbName[section] || section, url: urlFor(path) });
  }
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

function serviceFor(path) {
  const [section, slug] = path.slice(1).split('/');
  const item = section === 'services' ? services.find((s) => s.slug === slug) : section === 'compliance' ? compliancePages.find((c) => c.slug === slug) : null;
  if (!item) return { item: null, node: null };
  return {
    item,
    node: {
      '@type': 'Service',
      '@id': urlFor(path) + '#service',
      name: item.title,
      serviceType: item.title,
      description: item.summary,
      url: urlFor(path),
      provider: { '@id': ORG },
      areaServed,
    },
  };
}

function faqPage(faqs) {
  if (!faqs?.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function schemaFor(path) {
  const meta = pages.find((p) => p.path === path);
  const { item, node: service } = serviceFor(path);
  const faqs = path === '/' ? homeFaqs : path === '/services/aml-compliance' ? hubFaqs : item?.faqs;
  const crumbs = breadcrumbs(path);
  const graph = [
    organization(),
    { '@type': 'WebSite', '@id': SITE, url: base + '/', name: site.name, publisher: { '@id': ORG }, inLanguage: 'en-AE' },
    meta && {
      '@type': 'WebPage',
      '@id': urlFor(path) + '#webpage',
      url: urlFor(path),
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': SITE },
      about: { '@id': ORG },
      inLanguage: 'en-AE',
      ...(crumbs ? { breadcrumb: crumbs } : {}),
      ...(service ? { mainEntity: { '@id': service['@id'] } } : {}),
    },
    service,
    faqPage(faqs),
  ].filter(Boolean);
  return { '@context': 'https://schema.org', '@graph': graph };
}
