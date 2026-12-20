import {
  Building2, FileCheck, Landmark, Plane, Wallet, Users, ClipboardList, Compass,
  ShieldCheck, Target, FileText, UserCheck, ScanSearch, Search, Send, GraduationCap, ClipboardCheck,
  Receipt, Percent, ArrowLeftRight, Scale, HeartPulse, MessagesSquare,
  Laptop, Wifi, Smartphone, Lock, Cloud, Cctv, Headset, Globe,
  BookOpen, Repeat, BarChart3, FileSpreadsheet, Banknote, Wrench, FolderCheck,
} from 'lucide-react';

export const services = [
  {
    slug: 'business-setup',
    heading: 'Business Setup & Corporate Support Services in the UAE',
    title: 'Corporate Support Services',
    menuLine: 'Business setup, licensing and PRO services',
    subsHeading: 'What our corporate support covers',
    icon: Building2,
    image: '/images/dubai-business-district.webp',
    summary:
      'Business setup, licensing, PRO, visa and governance support – structured so your company starts compliant from day one and stays in good standing.',
    intro:
      'The right structure, licence activities and ownership records make compliance far simpler later. We support formation across mainland, free zone and offshore jurisdictions with your future AML, tax and reporting obligations in mind, then keep renewals, amendments, UBO filings and governance records up to date.',
    subs: [
      { icon: Building2, title: 'Company formation', text: 'Mainland, free zone and offshore company formation, matched to your activities, ownership structure and growth plans.' },
      { icon: FileCheck, title: 'Trade licences', text: 'Trade licence issue, annual renewal and amendments, including changes to activities, shareholders, name or address.' },
      { icon: Landmark, title: 'PRO & government liaison', text: 'Document attestation, approvals and submissions handled with the relevant authorities on your behalf.' },
      { icon: Plane, title: 'Visa processing', text: 'Investor, partner and employee visas, including entry permits, medicals, Emirates ID and renewals.' },
      { icon: Wallet, title: 'Bank account opening support', text: 'Help preparing a complete, well-presented application for a UAE corporate bank account.' },
      { icon: Users, title: 'UBO register filing', text: 'Identification of ultimate beneficial owners and preparation and filing of the UBO register.' },
      { icon: ClipboardList, title: 'Company secretarial & governance', text: 'Board and shareholder resolutions, statutory registers, minutes and ongoing governance support.' },
      { icon: Compass, title: 'Market entry consultancy', text: 'Practical advice on structure, jurisdiction, costs and timelines for entering the UAE market.' },
    ],
    whoFor: [
      'Founders and entrepreneurs launching their first UAE company',
      'International businesses opening a UAE subsidiary or branch',
      'Existing companies changing activities, shareholders or jurisdiction',
      'Business owners who want licences and visas managed for them',
    ],
    process: [
      { title: 'Understand your plans', text: 'We discuss your activities, ownership, visa needs and budget.' },
      { title: 'Recommend the structure', text: 'You receive a clear recommendation on jurisdiction and licence type, with a transparent quote.' },
      { title: 'Prepare and submit', text: 'We prepare documents, coordinate signatures and manage approvals with the authorities.' },
      { title: 'Launch and maintain', text: 'Licence issued, visas processed, and renewals and filings tracked going forward.' },
    ],
    faqs: [
      { q: 'Should I choose mainland or a free zone?', a: 'It depends on where your customers are, the activities you need, office requirements and your visa plans. Mainland companies can trade directly across the UAE market, while free zones offer specific benefits for certain activities. We compare the options for your situation before you commit.' },
      { q: 'What documents do I need to start?', a: 'Typically passport copies of shareholders and managers, proposed company names and a short description of your activities. Depending on the jurisdiction and structure, additional documents such as proof of address or corporate shareholder documents may be required. We give you a precise checklist.' },
      { q: 'Can you renew or amend my existing trade licence?', a: 'Yes. We handle renewals and amendments such as adding activities, changing shareholders, updating the company name or moving address, whether or not we formed the company originally.' },
      { q: 'Do you guarantee a bank account?', a: 'No provider can guarantee a bank account, because the decision rests with the bank. What we do is help you prepare a complete, well-documented application and introduce you to suitable options, which significantly improves the process.' },
    ],
  },
  {
    slug: 'aml-compliance',
    heading: 'AML & Compliance Services in the UAE',
    title: 'AML & Compliance',
    menuLine: 'AML/CFT programmes, MLRO support and audits',
    subsHeading: 'Our AML & compliance services',
    icon: ShieldCheck,
    image: '/images/compliance-review.webp',
    summary:
      'Practical AML/CFT compliance for regulated businesses – from risk assessments and policies to outsourced MLRO support, screening, goAML reporting, training and audits.',
    intro:
      'UAE anti-money laundering and counter-terrorist financing requirements apply to a wide range of businesses, and regulators expect controls that are documented, proportionate and actually working. We design and remediate compliance programmes, provide hands-on support to your compliance function and help you demonstrate compliance when it matters.',
    subs: [
      { icon: ShieldCheck, title: 'AML/CFT programme design', text: 'A complete compliance framework built for your business, or remediation of an existing programme with identified gaps.' },
      { icon: Target, title: 'Business-wide risk assessment', text: 'A documented assessment of the money laundering and terrorist financing risks across your customers, products and channels.' },
      { icon: FileText, title: 'Policies & procedures', text: 'Clear, practical AML policies, procedures and controls that your team can follow day to day.' },
      { icon: UserCheck, title: 'Outsourced compliance officer / MLRO', text: 'Experienced compliance officer and MLRO support, on an ongoing or interim basis.' },
      { icon: ScanSearch, title: 'CDD, KYC & UBO checks', text: 'Customer due diligence, enhanced due diligence and verification of beneficial ownership.' },
      { icon: Search, title: 'Sanctions, PEP & adverse media screening', text: 'Screening of customers and counterparties, with clear escalation and record keeping.' },
      { icon: Send, title: 'goAML registration & STR/SAR support', text: 'goAML registration and support with preparing and submitting suspicious transaction and activity reports.' },
      { icon: GraduationCap, title: 'Staff AML training', text: 'Role-based training that helps staff recognise red flags and understand their obligations.' },
      { icon: ClipboardCheck, title: 'Independent AML audits & health checks', text: 'An objective review of your programme with prioritised, actionable recommendations.' },
    ],
    whoFor: [
      'Designated non-financial businesses and professions (DNFBPs)',
      'Real estate brokers, precious metals dealers and corporate service providers',
      'Fintech, money service and virtual asset businesses',
      'Firms preparing for a regulatory inspection or responding to findings',
    ],
    process: [
      { title: 'Scoping call', text: 'We understand your business model, regulator and current compliance position.' },
      { title: 'Gap analysis', text: 'We review existing controls and documentation against applicable requirements.' },
      { title: 'Build or remediate', text: 'We deliver the risk assessment, policies, procedures and tools you need.' },
      { title: 'Embed and support', text: 'Training, MLRO support and periodic health checks keep the programme effective.' },
    ],
    faqs: [
      { q: 'Does my business need an AML programme?', a: 'Many UAE businesses beyond banks have AML/CFT obligations, including real estate brokers, dealers in precious metals and stones, accountants, auditors, lawyers, corporate service providers and virtual asset businesses. We can confirm whether your activities are in scope and what that means for you.' },
      { q: 'What is goAML and do I need to register?', a: 'goAML is the UAE Financial Intelligence Unit’s platform for registration and for submitting suspicious transaction and activity reports. Businesses that fall within AML/CFT requirements are generally expected to register. We support registration and reporting.' },
      { q: 'Can you act as our compliance officer or MLRO?', a: 'Yes. We provide outsourced compliance officer and MLRO support, either on an ongoing basis or to cover an interim period, working alongside your management team.' },
      { q: 'How often should we review our AML programme?', a: 'Your risk assessment and policies should be reviewed regularly and whenever your business, products or the regulations change. An independent audit or health check is a good way to confirm the programme is working as intended.' },
    ],
  },
  {
    slug: 'tax-advisory',
    heading: 'Corporate Tax & VAT Advisory in the UAE',
    title: 'Tax Advisory',
    menuLine: 'Corporate tax, VAT, transfer pricing and ESR',
    subsHeading: 'Tax advisory services',
    icon: Receipt,
    image: '/images/tax-documents.webp',
    summary:
      'Corporate tax and VAT registration, returns and planning, transfer pricing documentation, economic substance support and assistance with FTA audits and queries.',
    intro:
      'With corporate tax and VAT now part of doing business in the UAE, every company needs to register on time, file accurately and keep the right records. We take care of the compliance work and give clear, practical advice so tax decisions support your business rather than distract from it.',
    subs: [
      { icon: Receipt, title: 'Corporate tax', text: 'Corporate tax registration, return preparation and filing, and planning around your structure and transactions.' },
      { icon: Percent, title: 'VAT services', text: 'VAT registration, periodic returns, ongoing compliance and deregistration when it is no longer required.' },
      { icon: ArrowLeftRight, title: 'Transfer pricing documentation', text: 'Support with related-party transactions, disclosures and transfer pricing documentation.' },
      { icon: Scale, title: 'Economic substance (ESR)', text: 'Assessment and support with economic substance requirements where applicable to your company.' },
      { icon: HeartPulse, title: 'Tax health checks & structuring', text: 'A review of your tax position with practical structuring advice and recommendations.' },
      { icon: MessagesSquare, title: 'FTA audit & query support', text: 'Help responding to Federal Tax Authority queries, reviews and audits.' },
    ],
    whoFor: [
      'New companies that need corporate tax and VAT registration',
      'SMEs that want returns prepared and filed accurately',
      'Groups with related-party transactions or multiple entities',
      'Businesses that have received a query or audit notice from the FTA',
    ],
    process: [
      { title: 'Review your position', text: 'We look at your activities, turnover, structure and existing registrations.' },
      { title: 'Register and set up', text: 'We complete the required registrations and agree a compliance calendar.' },
      { title: 'Prepare and file', text: 'Returns are prepared from your records, reviewed with you and filed on time.' },
      { title: 'Advise and support', text: 'Ongoing advice, health checks and support with any FTA correspondence.' },
    ],
    faqs: [
      { q: 'Does every UAE company need to register for corporate tax?', a: 'Corporate tax registration applies broadly to UAE companies, including many free zone entities, regardless of whether tax is ultimately payable. Deadlines depend on your circumstances, so we recommend checking your position early.' },
      { q: 'When do I need to register for VAT?', a: 'VAT registration is mandatory once taxable supplies and imports exceed AED 375,000 over the previous 12 months or are expected to in the next 30 days. Voluntary registration is possible from AED 187,500. We assess your figures and handle the registration.' },
      { q: 'Do free zone companies pay corporate tax?', a: 'Free zone companies are within the corporate tax regime. Some may benefit from a preferential rate on qualifying income if they meet specific conditions, which need careful assessment and ongoing compliance.' },
      { q: 'Can you help if the FTA has contacted us?', a: 'Yes. We review the request, help you gather the right information and prepare a clear, accurate response, and can support you through an audit.' },
    ],
  },
  {
    slug: 'accounting-bookkeeping',
    heading: 'Accounting & Bookkeeping Services in the UAE',
    title: 'Accounting & Bookkeeping',
    menuLine: 'Bookkeeping, management accounts and payroll',
    subsHeading: 'Accounting and bookkeeping services',
    icon: BookOpen,
    image: '/images/accounting-bookkeeping.webp',
    summary:
      'Accurate monthly bookkeeping, reconciliations, management accounts, year-end support and payroll – books that stand up to VAT, corporate tax and AML review.',
    intro:
      'Clean, up-to-date books are the base for everything else a regulated business has to show: correct VAT and corporate tax returns, reliable figures for management, and transaction records that support your AML obligations. We keep your accounts current every month, so filings and reviews are straightforward rather than a scramble.',
    subs: [
      { icon: BookOpen, title: 'Monthly bookkeeping', text: 'Recording sales, purchases, expenses and other transactions accurately and on time, every month.' },
      { icon: Repeat, title: 'Bank, card & supplier reconciliations', text: 'Regular reconciliations so your records match your bank, card and supplier statements.' },
      { icon: Banknote, title: 'Payables & receivables', text: 'Tracking what you owe and what you are owed, with clear ageing reports and follow-up support.' },
      { icon: BarChart3, title: 'Management accounts', text: 'Monthly or quarterly profit and loss, balance sheet and cash flow reports in plain English.' },
      { icon: FileSpreadsheet, title: 'Year-end accounts & audit support', text: 'Year-end financial statements and organised records ready for your external auditor.' },
      { icon: Users, title: 'Payroll & WPS support', text: 'Monthly payroll processing, payslips and support with Wage Protection System salary transfers.' },
      { icon: Wrench, title: 'System setup & backlog clean-up', text: 'Accounting system setup, and catch-up work to bring overdue or untidy books up to date.' },
      { icon: FolderCheck, title: 'Records ready for review', text: 'Books and supporting documents kept ready for VAT, corporate tax and AML record-keeping reviews.' },
    ],
    whoFor: [
      'SMEs without an in-house accountant',
      'Regulated businesses that need reliable records for tax and AML reviews',
      'Companies with backlog or untidy books to bring up to date',
      'Growing teams that want monthly figures to make decisions',
    ],
    process: [
      { title: 'Review your records', text: 'We look at your current books, systems, bank accounts and reporting needs.' },
      { title: 'Set up the routine', text: 'We agree a monthly calendar, document flow and the reports you will receive.' },
      { title: 'Keep the books', text: 'Transactions recorded, accounts reconciled and payroll processed each month.' },
      { title: 'Report and support', text: 'Management accounts delivered and records kept ready for tax filings and audits.' },
    ],
    faqs: [
      { q: 'Which accounting software do you work with?', a: 'We work with the cloud accounting system you already use, or recommend one that suits your size and reporting needs and set it up for you.' },
      { q: 'Can you clean up books that are months behind?', a: 'Yes. We bring backlog accounts up to date, reconcile them properly and then keep them current on a monthly routine.' },
      { q: 'How does bookkeeping connect with tax and AML?', a: 'Accurate books feed directly into correct VAT and corporate tax returns, and well-kept transaction records support your AML record-keeping and any supervisory review.' },
      { q: 'Do you prepare accounts for our external audit?', a: 'We prepare year-end financial statements and organise the supporting records your external auditor needs. The audit itself is carried out by an independent registered auditor.' },
    ],
  },
  {
    slug: 'it-services',
    heading: 'IT Support & Cybersecurity for UAE Businesses',
    title: 'IT & Cybersecurity',
    menuLine: 'Secure systems, data protection and managed support',
    subsHeading: 'What our IT team delivers',
    extra: {
      id: 'data-protection',
      title: 'Data protection and secure record keeping for compliance',
      text: 'Regulated businesses must keep customer due diligence, screening and reporting records secure, confidential and retrievable when a supervisor asks. We help you put the technology behind those obligations in place.',
      points: [
        'Access controls so only authorised staff can view sensitive customer files',
        'Encrypted storage and secure sharing of KYC documents',
        'Reliable backups and retention settings aligned with your record-keeping policy',
        'Audit trails and device security that support confidentiality',
      ],
    },
    icon: Laptop,
    image: '/images/it-infrastructure.webp',
    summary:
      'Secure IT that protects customer data and supports your compliance – secure record keeping, business email, devices, networks, backups, cloud and managed support.',
    intro:
      'Regulated businesses hold sensitive customer and transaction data, and supervisors expect it to be protected and retrievable. Whether you are opening a new office or tightening systems that have grown over time, we set up and look after your IT so your team works securely, with a single point of contact when anything needs attention.',
    subs: [
      { icon: Globe, title: 'IT setup for new companies', text: 'Domain registration, business email on Microsoft 365 or Google Workspace, and laptops ready to use.' },
      { icon: Wifi, title: 'Network, Wi-Fi & firewall', text: 'Secure, reliable office networks with properly configured Wi-Fi and firewalls.' },
      { icon: Smartphone, title: 'Device management (MDM)', text: 'Central management of Mac, Windows and mobile devices, including security policies and app deployment.' },
      { icon: Lock, title: 'Cybersecurity, backups & data protection', text: 'Endpoint protection, email security, backups and practical measures to protect your data.' },
      { icon: Cloud, title: 'Cloud services', text: 'Setup and management of AWS and Azure cloud services, from file storage to hosted applications.' },
      { icon: Cctv, title: 'CCTV, access control & attendance', text: 'Supply and installation of CCTV, door access control and staff attendance systems.' },
      { icon: Headset, title: 'Managed IT support & AMC', text: 'Ongoing helpdesk and on-site support under an annual maintenance contract tailored to your team.' },
      { icon: Laptop, title: 'Business websites', text: 'Clean, fast and mobile-friendly websites that present your business professionally.' },
    ],
    whoFor: [
      'Newly formed companies setting up their first office',
      'Growing SMEs without an in-house IT team',
      'Regulated firms that need stronger security and data protection',
      'Businesses moving offices or consolidating systems',
    ],
    process: [
      { title: 'Assess your needs', text: 'We review your team size, existing systems, security needs and budget.' },
      { title: 'Propose a solution', text: 'A clear proposal covering equipment, licences, services and costs.' },
      { title: 'Install and configure', text: 'We set everything up, migrate data where needed and brief your team.' },
      { title: 'Support and maintain', text: 'Ongoing support, monitoring and maintenance under a plan that suits you.' },
    ],
    faqs: [
      { q: 'Can you set up email for a brand-new company?', a: 'Yes. We register or connect your domain, set up business email on Microsoft 365 or Google Workspace, configure security settings and get every user up and running.' },
      { q: 'Do you support both Mac and Windows?', a: 'Yes. We support Mac, Windows and mobile devices, and can manage them centrally through a device management (MDM) platform.' },
      { q: 'What does an annual maintenance contract cover?', a: 'An AMC is tailored to your business and typically covers helpdesk support, preventive maintenance, updates and on-site visits as agreed. We define the scope and response times clearly up front.' },
      { q: 'Can you work with our existing IT setup?', a: 'Absolutely. We start by reviewing what you already have, keep what works and recommend improvements only where they add value or reduce risk.' },
    ],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);
export const subId = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
