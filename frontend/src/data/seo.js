// Page titles and meta descriptions. Also used at build time to generate per-page HTML and sitemap.xml.
export const pages = [
  {
    key: 'home',
    path: '/',
    title: 'BizWing Corporate Services | Business Setup, AML, Tax & IT in the UAE',
    description:
      'Set up, stay compliant and run smoothly in the UAE. BizWing handles mainland and free zone company formation, AML/CFT compliance, corporate tax and VAT, and IT services.',
  },
  {
    key: 'services',
    path: '/services',
    title: 'Our Services | BizWing Corporate Services UAE',
    description:
      'Business setup and management, AML and compliance, tax advisory and IT services for UAE companies – one point of contact for everything your business needs.',
  },
  {
    key: 'business-setup',
    path: '/services/business-setup',
    title: 'Business Setup & Management Services in the UAE | BizWing',
    description:
      'Mainland, free zone and offshore company formation, trade licences, PRO services, visas, bank account support, UBO filing and company secretarial services in the UAE.',
  },
  {
    key: 'aml-compliance',
    path: '/services/aml-compliance',
    title: 'AML & Compliance Services in the UAE | BizWing',
    description:
      'AML/CFT programme design, risk assessments, outsourced MLRO support, KYC and screening, goAML registration and reporting, staff training and independent AML audits.',
  },
  {
    key: 'tax-advisory',
    path: '/services/tax-advisory',
    title: 'Corporate Tax & VAT Advisory in the UAE | BizWing',
    description:
      'UAE corporate tax and VAT registration, returns and planning, transfer pricing documentation, economic substance support and FTA audit assistance.',
  },
  {
    key: 'it-services',
    path: '/services/it-services',
    title: 'IT Services for UAE Businesses | BizWing',
    description:
      'IT setup for new companies, business email, networks and firewalls, device management, cybersecurity and backups, cloud, CCTV and access control, managed IT support and websites.',
  },
  {
    key: 'industries',
    path: '/industries',
    title: 'Industries We Serve | BizWing Corporate Services',
    description:
      'Compliance, setup, tax and IT support for real estate brokers, precious metals dealers, accountants, legal professionals, MSBs, fintech and VASPs, insurance, free zone companies and SMEs.',
  },
  {
    key: 'about',
    path: '/about',
    title: 'About Us | BizWing Corporate Services',
    description:
      'BizWing is a UAE-based corporate services firm helping founders and businesses set up, stay compliant and run smoothly. Learn about our mission and values.',
  },
  {
    key: 'contact',
    path: '/contact',
    title: 'Contact Us | Book a Consultation with BizWing',
    description:
      'Speak to BizWing about business setup, AML compliance, tax or IT services in the UAE. Call, WhatsApp, email or send an enquiry and we will get back to you.',
  },
  {
    key: 'privacy',
    path: '/privacy-policy',
    title: 'Privacy Policy | BizWing Corporate Services',
    description: 'How BizWing Corporate Services collects, uses and protects the personal information you share with us.',
  },
  {
    key: 'terms',
    path: '/terms',
    title: 'Terms of Use | BizWing Corporate Services',
    description: 'The terms that apply when you use the BizWing Corporate Services website.',
  },
];

export const notFoundPage = {
  key: '404',
  path: '/404',
  title: 'Page Not Found | BizWing Corporate Services',
  description: 'The page you are looking for could not be found.',
};

export const pageMeta = Object.fromEntries([...pages, notFoundPage].map((p) => [p.key, p]));
