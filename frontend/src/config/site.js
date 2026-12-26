// ============================================================
// BizWing website – ALL business details live in this one file.
// Replace every [PLACEHOLDER] below, then run `npm run build`.
// ============================================================

export const site = {
  name: 'BizWing Corporate Services',
  legalName: 'BizWing Corporate Services FZC LLC',
  tagline: 'Formation. Compliance. Confidence.',
  shortDescription:
    'A UAE compliance-led advisory practice helping regulated businesses build, run and evidence AML/CFT programmes – with supporting tax, IT and corporate services.',

  // Live website address, no trailing slash. Used for sitemap.xml, robots.txt, canonical and Open Graph tags.
  domain: 'https://bizwingcs.com',

  // Contact details (shown exactly as typed)
  phone: '+971 50 781 3620',
  // WhatsApp: digits only incl. country code, e.g. 971501234567
  whatsapp: '971507813620',
  whatsappMessage: 'Hello BizWing, I would like to book a consultation.',
  email: 'info@bizwingcs.com',
  address: '26th Floor, Amber Gem Tower, Ajman, UAE',
  // Emirate/city used in search-engine business data
  city: 'Ajman',

  // Google Maps > Share > Embed a map > copy only the src="..." URL. Leave empty to show a placeholder.
  mapEmbedUrl: 'https://maps.google.com/maps?q=Amber%20Gem%20Tower%2C%20Ajman%2C%20UAE&z=16&output=embed',

  // Social profile URLs. Leave a value empty to hide that icon.
  social: {
    linkedin: 'https://www.linkedin.com/company/bizwing-corporate-services-fzc-llc/',
    instagram: 'https://www.instagram.com/bizwingcs/',
    facebook: 'https://www.facebook.com/profile.php?id=61597743826521',
    x: 'https://x.com/bizwingcs',
  },

  // Search engine ownership checks (optional). Easiest is the DNS TXT record method in Google Search Console,
  // which needs nothing here. If you choose the "HTML tag" method instead, paste only the content="..." value.
  googleSiteVerification: '',
  bingSiteVerification: '',
  twitterHandle: '@bizwingcs',

  // Web3Forms access key (free at https://web3forms.com). Enquiries are emailed to the address you register there.
  web3formsAccessKey: '6f2e4b50-45c1-4164-ac8c-285abb39cdd7',

  // Client testimonials (only real ones, with permission). The section stays hidden while this list is empty.
  // Format of each item: { quote: '', name: '', role: '', company: '' }
  testimonials: [],

  // Image used when pages are shared on social media / WhatsApp
  ogImage: '/images/hero-dubai-skyline.jpg',
};

export const telHref = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
export const mailHref = `mailto:${site.email}`;
export const waHref = `https://wa.me/${site.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(site.whatsappMessage)}`;
