// Single source of truth for business facts used in SEO markup and generated pages.
// The React components still hard-code these for display; keep both in sync.
export const business = {
  name: 'JP Pro Supply',
  legalName: 'JP Pro Supply',
  alternateNames: ['jpprosupply', 'JPProSupply', 'JP Pro Supply Gurgaon'],
  siteUrl: 'https://www.jpprosupply.com',
  logo: 'https://www.jpprosupply.com/brands/jp-logo.png',
  ogImage: 'https://www.jpprosupply.com/og-image.png',
  phoneDisplay: '+91 93107 65871',
  phoneE164: '+919310765871',
  whatsappNumber: '919310765871',
  email: 'contact@jpprosupply.com',
  gstin: '06CJAPS4363K1ZX',
  // Lead tracking (public/static/track.js). Leave an ID empty to keep that tool switched off.
  // ga4Id looks like 'G-XXXXXXXXXX' (Google Analytics 4); clarityId is the short Microsoft Clarity project ID.
  analytics: { ga4Id: 'G-JYFCJ15VR8', clarityId: 'zpcxypkvu4' },
  // Google Apps Script web app that saves /project-quote/ leads to a Google Sheet (scripts/lead-sheet.gs).
  // Deployed 2026-12-22 from the sheet "JP Pro Supply - Ads landing page leads" (Apps Script project "JP Pro Supply lead sheet", runs as the owner).
  leadSheetUrl: 'https://script.google.com/macros/s/AKfycbyt2c-suiO2ZBk7uFmtLIfgzQxok9-45D9_ElexL2bmLw2o5o6gTyDlM8FeotOqcLYu/exec',
  address: {
    streetAddress: 'Sector 52',
    addressLocality: 'Gurugram',
    addressRegion: 'Haryana',
    postalCode: '122003',
    addressCountry: 'IN',
  },
  geo: { latitude: 28.4425, longitude: 77.0745 },
  hours: 'Mon-Sat, 9:30am-7:30pm',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:30',
      closes: '19:30',
    },
  ],
  description:
    'JP Pro Supply is a one-stop electrical, plumbing and home automation material supplier based in Sector 52, Gurugram, supplying flat owners, interior designers, architects, contractors, MEP teams, builders and businesses, delivering across India. We supply genuine brands with a GST invoice at competitive market prices. Customers send one BOQ or material list and get one brand-wise quote and one delivery to site, instead of collecting quotes from separate electrical and sanitary shops.',
  shortDescription:
    'Your whole electrical, plumbing and home automation list from one place: one quote, one delivery, one GST bill. Based in Gurugram, delivering across India.',
  usp:
    'Everything for a flat, office or site from one supplier: electrical, plumbing and sanitary, and home automation on a single quote, a single delivery and a single GST invoice. We supply genuine brands with a GST invoice at competitive prices. Customers come to us because they no longer have to visit or chase an electrical shop, a sanitary shop and an automation vendor separately.',
  // Sourcing wording (owner request 2026-12-19): 'genuine brands with a GST invoice' replaces the 2026-12-09
  // 'network of authorised top-level distributors'. Never word it as JP Pro Supply being a brand's authorised dealer.
  sourcing:
    'We supply genuine Polycab, Havells, Legrand, Schneider Electric, Jaquar, Parryware, Hindware and the other major brands with a GST invoice, so every item carries the brand warranty and comes at a competitive market price.',
  areaServed: [
    'Gurugram',
    'Gurgaon',
    'New Gurugram',
    'Manesar',
    'Sohna',
    'Delhi',
    'South Delhi',
    'Dwarka',
    'Noida',
    'Greater Noida',
    'Faridabad',
    'Ghaziabad',
    'Delhi NCR',
  ],
  brands: [
    'Polycab', 'Havells', 'Finolex', 'Legrand', 'Schneider Electric', 'Anchor by Panasonic',
    'GM Modular', 'Wipro', 'Jaquar', 'Astral', 'Supreme', 'Ashirvad', 'Hindware', 'Parryware', 'Cera',
    'Kohler', 'Grohe',
  ],
  sameAs: [
    'https://www.linkedin.com/company/jp-pro-supply',
    'https://www.facebook.com/jpprosupply',
    'https://www.instagram.com/jpprosupply/',
    'https://jpprosupply.medium.com/',
    // Google Business Profile, as its Knowledge Graph entity URL (what social.google redirects to).
    'https://www.google.com/search?kgmid=/g/11p2rpj1yb',
  ],
  // LinkedIn must stay the named URL: the numeric /company/144014607 form sends logged-out visitors and crawlers to a login page.
  // google is the share link Google gives the owner for the Business Profile; it is the one shown to visitors.
  social: {
    linkedin: 'https://www.linkedin.com/company/jp-pro-supply',
    facebook: 'https://www.facebook.com/jpprosupply',
    instagram: 'https://www.instagram.com/jpprosupply/',
    medium: 'https://jpprosupply.medium.com/',
    google: 'https://share.google/wSZoDKyqGNLn5m9LR',
  },
};

export const faqs = [
  {
    q: 'Is there a minimum order size?',
    a: 'Yes, orders start from ₹50,000. Above that, we supply anything from a single flat to a full project, quoted against your actual material list.',
  },
  {
    q: 'Can you supply across multiple towers or phases under one account?',
    a: 'Yes. Most builder accounts run as a single standing account across phases, with scheduled dispatch and one consolidated billing cycle instead of requoting for every order.',
  },
  {
    q: 'How is pricing decided without a fixed catalogue?',
    a: 'Trade rates move with brand, quantity and current market rates. We quote against your actual BOQ or material list, usually within a day.',
  },
  {
    q: 'Do you deliver outside Gurgaon?',
    a: 'Yes. We are based in Gurugram and deliver across India. Gurgaon, Delhi, Noida, Faridabad and Ghaziabad get our standard local dispatch; for sites further away, confirm timing with us at the quoting stage.',
  },
];

export function waLink(text) {
  const base = `https://wa.me/${business.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
