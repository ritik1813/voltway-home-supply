// The /about/ page (2026-12-22), built from the owner's design "JP Pro Supply about page final.html":
// full-width bands between the site's own header and footer (layout({ bare: true })), styled by
// public/static/about.css, where every rule sits under .ab. The copy is the owner's, with one change:
// payment terms are 100% advance (owner rule, 2026-12-22), not the design's "50% advance".
import { business, waLink } from '../data/business.mjs';
import { esc } from './layout.mjs';

export const aboutPage = {
  path: '/about/',
  name: 'About JP Pro Supply',
  metaTitle: 'About JP Pro Supply | Electrical, Plumbing and Smart Home Material Supplier, Gurugram',
  description:
    'JP Pro Supply is a Gurugram-based supplier of electrical, plumbing and home automation material. One BOQ, a brand-wise quote in 24 hours, delivery across India.',
  // "Good to know": the visible questions and the FAQPage JSON-LD.
  faqs: [
    {
      q: 'Do you deliver outside Gurugram?',
      a: "Yes. We're based in Sector 52, Gurugram, and deliver across India. Freight is charged at actual cost and shown in your quote.",
    },
    {
      q: 'Is the material genuine?',
      a: "Yes. You get branded stock in original packing, with the brand's warranty and a GST invoice.",
    },
    {
      q: "Can you quote a brand that isn't shown here?",
      a: 'Yes. Write the make in your BOQ and we source it, or suggest an equal if it is out of stock.',
    },
    {
      q: 'Do you take small orders?',
      a: 'Orders start from ₹50,000. You can mix electrical, plumbing and smart home items to reach it.',
    },
  ],
};

const facts = [
  ['3 trades', 'on one order'],
  ['25+ brands', 'to choose from'],
  ['24 hours', 'to a brand-wise quote'],
  ['₹50,000', 'minimum order'],
];

const steps = [
  ['You send the BOQ', 'A BOQ, drawing or material list, on WhatsApp or email.'],
  ['We quote in 24 hours', 'Every line in up to three brands, with GST and freight shown.'],
  ['You lock the rates', 'Full advance payment confirms the order and locks the rates.'],
  ['It reaches your site', 'All together or stage by stage, on one GST invoice.'],
];

const trades = [
  ['/electrical-material-supplier-gurgaon/', '/categories/electrical.jpg', 'Electrical material', 'Electrical',
    'Wire and armoured cable, switchgear, DBs, switches, lights, fans, conduit, cable tray and earthing.'],
  ['/plumbing-material-supplier-gurgaon/', '/categories/plumbing.jpg', 'Plumbing and bath material', 'Plumbing and bath',
    'CPVC, uPVC and SWR pipes, valves, CP fittings, sanitaryware, tanks and pumps.'],
  ['/home-automation-supplier-gurgaon/', '/categories/automation.jpg', 'Home automation material', 'Home automation',
    'Smart switches, lighting control, door locks, video door phones, cameras and sensors.'],
];

// [file, alt, intrinsic width, intrinsic height]: the sizes keep the logo's shape before it loads.
const logos = [
  ['havells.svg', 'Havells', 300, 198],
  ['polycab.png', 'Polycab', 562, 400],
  ['legrand.svg', 'Legrand', 250, 62],
  ['jaquar.png', 'Jaquar', 480, 159],
  ['wipro.svg', 'Wipro', 377, 297],
  ['finolex.svg', 'Finolex', 401, 87],
  ['cera.png', 'Cera', 480, 141],
  ['schneider.svg', 'Schneider Electric', 189, 57],
];

const buyers = [
  ['Offices and fit-outs', 'Wiring, LED lighting, switches, washroom and pantry fittings.'],
  ['Factories and warehouses', 'Armoured cable, switchgear, cable tray and high-bay lights.'],
  ['Builders and contractors', 'Conduit, wire, DBs, pipes and fittings, planned by stage.'],
  ['Hotels, restaurants and clinics', 'Bath fittings, sanitaryware, lighting, tanks and pumps.'],
  ['Societies and facility teams', 'Monthly maintenance lists, from lamps and MCBs to valves.'],
  ['Architects, designers and homeowners', 'Smart switches, designer lighting and premium bath ranges.'],
];

const PHONE_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A85F1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>';

// founderPhoto: true only when public/about/founder.webp exists at build time. Without it the founder
// section is a single column and the page requests no photo.
export function aboutBody({ founderPhoto = false } = {}) {
  const tel = `<a href="tel:${business.phoneE164}">${esc(business.phoneDisplay)}</a>`;
  const accounts = [
    ['Business name', esc(business.name)],
    ['GSTIN', esc(business.gstin)],
    ['Address', 'House No. 198, Indra Colony Part 2, Sector 52, Gurugram, Haryana 122003'],
    ['Phone and WhatsApp', tel],
    ['Email', `<a href="mailto:${business.email}">${esc(business.email)}</a>`],
    ['Hours', 'Mon–Sat, 9:30 am – 7:30 pm'],
    ['Payment', '100% advance'],
    ['Find us on', `<a href="${business.social.google}">Google</a>, <a href="${business.social.linkedin}">LinkedIn</a>, <a href="${business.social.instagram}">Instagram</a>`],
  ];
  return `
<main class="ab" id="main">
<section class="ah">
  <img src="/hero-poster.jpg" srcset="/hero-poster-640.jpg 640w, /hero-poster-1024.jpg 1024w, /hero-poster.jpg 1280w" sizes="(max-width: 700px) 100vw, 72vw" width="1280" height="720" alt="" fetchpriority="high">
  <div class="shade"></div>
  <div class="in"><div class="w">
    <h1>Your site's<br>purchase team.</h1>
    <p>JP Pro Supply is a Gurugram-based supplier of electrical, plumbing and smart home material. Send one BOQ and we handle the brands, the rates and the delivery, anywhere in India.</p>
  </div></div>
</section>
<section class="fx" aria-label="At a glance"><div class="w">${facts.map(([b, t]) => `<div><b>${b}</b>${t}</div>`).join('')}</div></section>
<section class="s" data-track="ABFND"><div class="w fo${founderPhoto ? '' : ' solo'}">
  ${founderPhoto ? '<img class="ph" src="/about/founder.webp" width="1000" height="1250" alt="Jaipal Singh, founder of JP Pro Supply" loading="lazy" decoding="async">' : ''}
  <div>
    <p class="q">Your engineer should be on site, not standing at a counter asking for rates.</p>
    <p class="t">I started JP Pro Supply because buying material for one site means eight or ten shops, a separate bill from each, and one missing item that stops the work.</p>
    <p class="t">So we take the whole list. You see the brands side by side, you decide, and we get it to your site. If something isn't right, call me directly.</p>
    <div class="by">
      <div><b>Jaipal Singh</b><span>Founder, JP Pro Supply</span></div>
      <a class="abtn" href="tel:${business.phoneE164}">${PHONE_ICON}Call ${esc(business.phoneDisplay)}</a>
    </div>
  </div>
</div></section>
<section class="s pa"><div class="w">
  <h2>How your order runs</h2>
  <div class="run">${steps.map(([h, t]) => `<div><h3>${h}</h3><p>${t}</p></div>`).join('')}</div>
</div></section>
<section class="s"><div class="w">
  <h2>What we supply</h2>
  <div class="tri">${trades.map(([href, img, alt, name, text]) => `
    <a href="${href}"><img src="${img}" width="900" height="600" alt="${alt}" loading="lazy" decoding="async"><span class="cap"><b>${name}</b><span>${text}</span></span></a>`).join('')}
  </div>
  <div class="names">${logos.map(([f, alt, w, h]) => `<img src="/brands/${f}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">`).join('')}</div>
</div></section>
<section class="s sa"><div class="w">
  <h2>Who we supply</h2>
  <div class="wh">${buyers.map(([h, t]) => `<div><h3>${h}</h3><p>${t}</p></div>`).join('')}</div>
</div></section>
<section class="s dk" data-track="ABACC"><div class="w ac">
  <div><h2>Details for your accounts team</h2><p>What you need to add us as a vendor.</p></div>
  <dl>${accounts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
</div></section>
<section class="s"><div class="gk">
  <h2>Good to know</h2>
  ${aboutPage.faqs.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n  ')}
</div></section>
<section class="s cu" data-track="ABOUT"><div class="w end">
  <h2>Give us your next BOQ and compare.</h2>
  <div class="acts">
    <a class="abtn dark" href="${business.siteUrl}/#quote">Get a quote</a>
    <a class="abtn line" href="${waLink('Hi JP Pro Supply, I need a quote for my project.')}" target="_blank" rel="noopener">WhatsApp us</a>
  </div>
</div></section>
</main>`;
}
