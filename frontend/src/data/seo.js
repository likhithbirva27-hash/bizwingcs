// Page titles and meta descriptions. Also used at build time to generate per-page HTML and sitemap.xml.
export const pages = [
  {
    key: 'home',
    path: '/',
    title: 'BizWing Corporate Services | AML & Compliance Consultants in the UAE',
    description:
      'AML/CFT compliance consultants for regulated UAE businesses: risk assessments and policies, outsourced MLRO, KYC and screening, goAML reporting, training and audit readiness – with tax, accounting and IT support.',
  },
  {
    key: 'services',
    path: '/services',
    title: 'Our Services | BizWing Corporate Services UAE',
    description:
      'AML/CFT compliance services for regulated UAE businesses, supported by tax advisory, accounting and bookkeeping, IT and cybersecurity, and corporate support services.',
  },
  {
    key: 'business-setup',
    path: '/services/business-setup',
    title: 'Corporate Support Services in the UAE | BizWing',
    description:
      'Business setup, licensing, PRO, visa, UBO filing and governance support in the UAE – structured so your company is compliant from day one.',
  },
  {
    key: 'aml-compliance',
    path: '/services/aml-compliance',
    title: 'AML & Compliance Services in the UAE | BizWing',
    description:
      'UAE AML/CFT obligations explained and covered: risk assessments, policies, outsourced MLRO, KYC and screening, goAML reporting, staff training and independent AML audits.',
  },
  {
    key: 'tax-advisory',
    path: '/services/tax-advisory',
    title: 'Corporate Tax & VAT Advisory in the UAE | BizWing',
    description:
      'UAE corporate tax and VAT registration, returns and planning, transfer pricing documentation, economic substance support and FTA audit assistance.',
  },
  {
    key: 'accounting-bookkeeping',
    path: '/services/accounting-bookkeeping',
    title: 'Accounting & Bookkeeping Services in the UAE | BizWing',
    description:
      'Monthly bookkeeping, reconciliations, management accounts, year-end and audit support, and payroll for UAE businesses – records kept ready for VAT, corporate tax and AML review.',
  },
  {
    key: 'it-services',
    path: '/services/it-services',
    title: 'IT & Cybersecurity for UAE Businesses | BizWing',
    description:
      'Secure IT for regulated UAE businesses: data protection and secure record keeping, business email, networks and firewalls, device management, backups, cloud and managed support.',
  },
  {
    key: 'outsourced-mlro',
    path: '/compliance/outsourced-mlro',
    title: 'Outsourced Compliance Officer & MLRO in the UAE | BizWing',
    description: 'Experienced outsourced compliance officer and MLRO support for regulated UAE businesses, on an ongoing or interim basis.',
  },
  {
    key: 'risk-assessment-policies',
    path: '/compliance/risk-assessment-policies',
    title: 'AML Risk Assessment, Policies & Procedures | BizWing',
    description: 'Enterprise-wide AML/CFT risk assessments, customer risk rating and tailored AML policies and procedures for UAE businesses.',
  },
  {
    key: 'kyc-cdd-screening',
    path: '/compliance/kyc-cdd-screening',
    title: 'KYC, CDD, Sanctions & PEP Screening in the UAE | BizWing',
    description: 'Customer due diligence, KYC and UBO verification, sanctions, PEP and adverse media screening and ongoing monitoring for UAE regulated businesses.',
  },
  {
    key: 'goaml',
    path: '/compliance/goaml',
    title: 'goAML Registration & STR/SAR Reporting Support | BizWing',
    description: 'goAML registration support, STR and SAR preparation and help with other required reports for UAE regulated businesses.',
  },
  {
    key: 'aml-training',
    path: '/compliance/aml-training',
    title: 'AML/CFT Training for Staff & Boards in the UAE | BizWing',
    description: 'Role-based, sector-specific AML/CFT training for staff, management and board members, with assessment and training records.',
  },
  {
    key: 'aml-audit',
    path: '/compliance/aml-audit',
    title: 'Independent AML Audit, Health Check & Inspection Readiness | BizWing',
    description: 'Independent AML audits, health checks, inspection readiness and remediation of findings for regulated UAE businesses.',
  },
  {
    key: 'industries',
    path: '/industries',
    title: 'Who Must Comply: AML/CFT Regulated Sectors in the UAE | BizWing',
    description:
      'Who must comply with UAE AML/CFT rules: real estate brokers, dealers in precious metals and stones, accountants, lawyers, corporate service providers, MSBs, virtual asset providers, insurance and other DNFBPs.',
  },
  {
    key: 'about',
    path: '/about',
    title: 'About Us | BizWing Corporate Services',
    description:
      'BizWing is a compliance-led advisory practice helping regulated UAE businesses meet AML/CFT obligations, with supporting tax and IT services.',
  },
  {
    key: 'contact',
    path: '/contact',
    title: 'Contact Us | Book a Consultation with BizWing',
    description:
      'Speak to BizWing about AML/CFT compliance, an AML health check, tax or IT support in the UAE. Call, WhatsApp, email or send an enquiry.',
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
