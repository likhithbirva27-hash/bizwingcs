// Page titles and meta descriptions. Also used at build time to generate per-page HTML and sitemap.xml.
export const pages = [
  {
    key: 'home',
    path: '/',
    title: 'AML Compliance, Tax & Accounting Consultants UAE | BizWing',
    description:
      'AML/CFT compliance consultants for UAE businesses: outsourced MLRO, goAML, KYC screening and AML audits, plus corporate tax, VAT, accounting and IT support.',
  },
  {
    key: 'services',
    path: '/services',
    title: 'Compliance, Tax, Accounting & IT Services in the UAE | BizWing',
    description:
      'One firm for AML/CFT compliance, corporate tax and VAT, accounting and bookkeeping, IT and cybersecurity, and business setup support across Dubai and the UAE.',
  },
  {
    key: 'business-setup',
    path: '/services/business-setup',
    title: 'Business Setup, PRO & Corporate Services in the UAE | BizWing',
    description:
      'Company formation, trade licences, PRO, visas, UBO filing and governance support in Dubai and across the UAE – set up so your company is compliant from day one.',
  },
  {
    key: 'aml-compliance',
    path: '/services/aml-compliance',
    title: 'AML Compliance Services in Dubai & UAE | BizWing',
    description:
      'AML/CFT compliance for UAE regulated businesses and DNFBPs: risk assessment, policies, outsourced MLRO, KYC screening, goAML reporting, training and AML audits.',
  },
  {
    key: 'tax-advisory',
    path: '/services/tax-advisory',
    title: 'Corporate Tax & VAT Consultants in Dubai & UAE | BizWing',
    description:
      'UAE corporate tax and VAT registration, returns and planning, transfer pricing, economic substance and FTA audit support for businesses in Dubai and the UAE.',
  },
  {
    key: 'accounting-bookkeeping',
    path: '/services/accounting-bookkeeping',
    title: 'Accounting & Bookkeeping Services in Dubai & UAE | BizWing',
    description:
      'Outsourced accounting and bookkeeping for UAE businesses: monthly books, reconciliations, management accounts, payroll and year-end support, ready for VAT and corporate tax.',
  },
  {
    key: 'it-services',
    path: '/services/it-services',
    title: 'IT Support & Cybersecurity Services in Dubai & UAE | BizWing',
    description:
      'Managed IT support and cybersecurity for UAE businesses: business email, firewalls, networks, device management, backups, cloud and secure record keeping.',
  },
  {
    key: 'outsourced-mlro',
    path: '/compliance/outsourced-mlro',
    title: 'Outsourced MLRO & Compliance Officer Services in the UAE | BizWing',
    description:
      'Outsourced MLRO and AML compliance officer support for UAE regulated businesses, ongoing or interim: escalations, STR decisions, reporting and supervisor liaison.',
  },
  {
    key: 'risk-assessment-policies',
    path: '/compliance/risk-assessment-policies',
    title: 'AML Risk Assessment, Policies & Procedures in the UAE | BizWing',
    description:
      'Enterprise-wide AML/CFT risk assessment, customer risk rating and AML policies and procedures written for your UAE business and supervisor.',
  },
  {
    key: 'kyc-cdd-screening',
    path: '/compliance/kyc-cdd-screening',
    title: 'KYC, CDD, Sanctions & PEP Screening in the UAE | BizWing',
    description:
      'KYC and customer due diligence, UBO verification, sanctions, PEP and adverse media screening and ongoing monitoring for UAE regulated businesses.',
  },
  {
    key: 'goaml',
    path: '/compliance/goaml',
    title: 'goAML Registration & STR/SAR Reporting in the UAE | BizWing',
    description:
      'goAML registration on the UAE FIU portal, plus help preparing and filing STRs, SARs and other required reports for regulated UAE businesses.',
  },
  {
    key: 'aml-training',
    path: '/compliance/aml-training',
    title: 'AML/CFT Training for Staff & Boards in the UAE | BizWing',
    description:
      'Role-based, sector-specific AML/CFT training for staff, management and boards in the UAE, with assessments and training records for your supervisor.',
  },
  {
    key: 'aml-audit',
    path: '/compliance/aml-audit',
    title: 'Independent AML Audit & Health Check in the UAE | BizWing',
    description:
      'Independent AML audit, AML health check and inspection readiness for UAE regulated businesses, with a prioritised plan to fix findings.',
  },
  {
    key: 'industries',
    path: '/industries',
    title: 'Who Must Comply with UAE AML Rules? DNFBPs | BizWing',
    description:
      'Which UAE businesses must comply with AML/CFT rules: real estate brokers, gold dealers, accountants, lawyers, corporate service providers, VASPs and other DNFBPs.',
  },
  {
    key: 'about',
    path: '/about',
    title: 'About BizWing Corporate Services | UAE Compliance Consultants',
    description:
      'BizWing Corporate Services is a compliance-led advisory firm in the UAE helping regulated businesses meet AML/CFT obligations, with tax, accounting and IT support.',
  },
  {
    key: 'contact',
    path: '/contact',
    title: 'Contact BizWing | AML, Tax & Accounting Advice UAE',
    description:
      'Speak to BizWing about AML/CFT compliance, an AML health check, corporate tax, VAT, accounting or IT support in the UAE. Call, WhatsApp, email or send an enquiry.',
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
