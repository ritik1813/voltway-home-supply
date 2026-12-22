import { business, waLink } from '../data/business.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>';

const nav = [
  ['/electrical-material-supplier-gurgaon/', 'Electrical'],
  ['/plumbing-material-supplier-gurgaon/', 'Plumbing'],
  ['/home-automation-supplier-gurgaon/', 'Home Automation'],
  ['/service-areas/', 'Areas'],
  ['/blog/', 'Blog'],
  ['/about/', 'About'],
];

// The owner's sales message (2026-12-09): the whole list from one place, genuine major brands through
// genuine brands with a GST invoice, competitive market prices (wording changed 2026-12-19, owner request). Six wordings rotate
// across pages so the same sentence is not repeated verbatim on every page.
const CTA_VARIANTS = [
  ['Your whole electrical and plumbing list, from one place.',
    'Genuine Polycab, Havells, Legrand, Schneider, Jaquar, Parryware and Hindware material with a GST invoice, at competitive market prices. One quote, one delivery, one GST bill.'],
  ['Send your BOQ or material list. Get a brand-wise quote.',
    'Genuine brands with a GST invoice, at competitive market prices, all from one place. Based in Gurugram, delivering across India.'],
  ['Every electrical and plumbing item. One supplier. Competitive market prices.',
    'From wire, switches and MCBs to CPVC pipes, bath fittings and sanitaryware: one quote for the complete list, genuine brands with a GST invoice, one delivery to your site.'],
  ['Stop chasing three shops for one project.',
    'Get the whole electrical, plumbing and home automation list from one place. Genuine brands with a GST invoice, at competitive market prices.'],
  ['Genuine major brands at competitive market prices.',
    'Polycab, Havells, Legrand, Schneider, Jaquar, Parryware, Hindware and more: genuine brands with a GST invoice. Send your list once and get one brand-wise quote for everything.'],
  ['One place for the complete material list.',
    'Flat, office, factory or full project: we quote every electrical and plumbing item on your list at competitive market prices: genuine brands with a GST invoice.'],
];

function pick(list, key) {
  let h = 0;
  for (const ch of String(key)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return list[h % list.length];
}

// Script tags for Vercel Web Analytics and the lead-tracking layer; used by the generated pages
// and injected into the home page at build time, so every page has them in its HTML.
export function trackingTags() {
  const cfg = { ga4: business.analytics.ga4Id || '', clarity: business.analytics.clarityId || '' };
  return [
    '<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>',
    '<script defer src="/_vercel/insights/script.js"></script>',
    `<script>window.JP_TRACK=${JSON.stringify(cfg)};</script>`,
    '<script defer src="/static/track.js"></script>',
  ].join('\n');
}

// The WhatsApp details form for generated pages (the home page has the React version).
export function pageScripts() {
  return '<script defer src="/static/wa-form.js"></script>';
}

export function ctaBand(context) {
  const msg = `Hi JP Pro Supply, I'm reading your page on ${context}. I'd like a quote for my material list.`;
  const [heading, text] = pick(CTA_VARIANTS, context);
  return `
<section class="cta" aria-label="Get a quote" data-track="CTA">
  <div>
    <h2>${esc(heading)}</h2>
    <p>${esc(text)}</p>
  </div>
  <div class="actions">
    <a class="btn btn-wa" href="${waLink(msg)}" rel="noopener">${WA_ICON} WhatsApp ${esc(business.phoneDisplay)}</a>
    <a class="btn btn-primary" href="${business.siteUrl}/#quote">Request a quote on jpprosupply.com</a>
  </div>
</section>`;
}

// Copper quote box inside blog posts (2026-12-19): after the comparison table, and in place of the
// "Getting a quote" paragraph. The button is a plain WhatsApp link that /static/wa-form.js turns into
// the short details form; without the script it still opens WhatsApp with a sensible message.
export function quoteBox({ title = '', html, place, intro, button }) {
  const msg = `Hi JP Pro Supply, ${intro}`;
  return `
<div class="quote-box" data-track="${place}">
  <div class="quote-box-copy">
    ${title ? `<p class="quote-box-title">${esc(title)}</p>` : ''}
    ${html}
  </div>
  <a class="btn quote-box-btn" href="${waLink(msg)}" rel="noopener" data-wa-form data-wa-intro="${esc(intro)}">${WA_ICON} ${esc(button)}</a>
</div>`;
}

export function faqBlock(faqs = []) {
  if (!faqs.length) return '';
  return `
<section class="faq" id="faq">
  <h2>Frequently asked questions</h2>
  ${faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
</section>`;
}

export function breadcrumbHtml(crumbs) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${crumbs
    .map((c, i) => (i === crumbs.length - 1 ? `<li aria-current="page">${esc(c.name)}</li>` : `<li><a href="${c.url}">${esc(c.name)}</a></li>`))
    .join('')}</ol></nav>`;
}

export function breadcrumbLd(crumbs) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.url.startsWith('http') ? c.url : business.siteUrl + c.url,
    })),
  };
}

export function sidebar({ related = [], context }) {
  const msg = `Hi JP Pro Supply, I'm reading your page on ${context}. I'd like a quote for my material list.`;
  return `
<aside class="sidebar" data-track="SIDE">
  <div class="card">
    <h3>Get a quote</h3>
    <p class="nap">Send your material list or BOQ. Brand-wise quote at trade rates. Based in Gurugram, delivering across India.</p>
    <a class="btn btn-wa" href="${waLink(msg)}" rel="noopener">${WA_ICON} WhatsApp us</a>
    <a class="btn btn-ghost" href="${business.siteUrl}/#quote">Quote form on jpprosupply.com</a>
  </div>
  <div class="card">
    <h3>Why JP Pro Supply</h3>
    <ul>
      <li><strong>Everything in one place:</strong> electrical, plumbing &amp; sanitary and home automation on one quote.</li>
      <li><strong>Genuine brands</strong> with a GST invoice.</li>
      <li><strong>Competitive market prices</strong> on the full list, one GST bill.</li>
    </ul>
  </div>
  <div class="card nap">
    <strong>${esc(business.name)}</strong>
    ${esc(business.address.streetAddress)}, ${esc(business.address.addressLocality)}, ${esc(business.address.addressRegion)} ${esc(business.address.postalCode)}<br>
    <a href="tel:${business.phoneE164}">${esc(business.phoneDisplay)}</a><br>
    <a href="mailto:${business.email}">${esc(business.email)}</a><br>
    ${esc(business.hours)}<br>
    GSTIN ${esc(business.gstin)}
  </div>
  ${related.length ? `<div class="card"><h3>Related</h3><ul>${related.map((r) => `<li><a href="${r.url}">${esc(r.title)}</a></li>`).join('')}</ul></div>` : ''}
</aside>`;
}

// bare: true puts body straight between the header and footer (no <main class="page"><div class="wrap">), for
// pages built from full-width bands such as /about/; the body then brings its own <main>. head: extra tags for
// <head> (e.g. a page's own stylesheet). Both default to off, so the other pages' HTML is unchanged.
export function layout({ title, description, path, ogType = 'website', jsonLd = [], body, publishedTime, modifiedTime, ogImage, bare = false, head = '' }) {
  const url = business.siteUrl + path;
  const image = ogImage || business.ogImage;
  const ld = { '@context': 'https://schema.org', '@graph': jsonLd };
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="theme-color" content="#0B1B2B">
<meta name="geo.region" content="IN-HR"><meta name="geo.placename" content="Gurugram">
<link rel="icon" type="image/png" href="/favicon.png">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(business.name)}">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
${publishedTime ? `<meta property="article:published_time" content="${publishedTime}">` : ''}
${modifiedTime ? `<meta property="article:modified_time" content="${modifiedTime}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${image}">
<link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/space-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/static/pages.css">
${head ? `${head}\n` : ''}<script type="application/ld+json">${JSON.stringify(ld)}</script>
${trackingTags()}
${pageScripts()}
</head>
<body>
<header class="site-header">
  <div class="wrap">
    <a class="logo" href="${business.siteUrl}/" title="JP Pro Supply home">
      <img src="/brands/jp-logo.png" alt="JP Pro Supply logo" width="61" height="42">
      <span class="brand-text"><span class="brand-name"><span class="b">JP</span> <span class="o">PRO</span> <span class="b">SUPPLY</span></span><span class="brand-cats">Electrical <span class="sep">|</span> Plumbing <span class="sep">|</span> Home automation</span></span>
    </a>
    <nav class="site-nav" aria-label="Pages">${nav.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}</nav>
    <div class="header-cta">
      <a class="btn btn-ghost btn-sm" href="${business.siteUrl}/#quote">Get a Quote</a>
      <a class="btn btn-wa btn-sm" href="${waLink()}" rel="noopener" aria-label="WhatsApp us">${WA_ICON} <span class="wa-label">WhatsApp</span></a>
    </div>
  </div>
</header>
${bare ? body : `<main class="page"><div class="wrap">\n${body}\n</div></main>`}
<footer class="site-footer">
  <div class="wrap">
    <div class="cols">
      <div>
        <h5>JP Pro Supply</h5>
        <p>${esc(business.shortDescription)}</p>
        <p><a href="${business.siteUrl}/">www.jpprosupply.com</a></p>
      </div>
      <div>
        <h5>Supply</h5>
        <ul>
          <li><a href="/electrical-material-supplier-gurgaon/">Electrical material, Gurgaon &amp; NCR</a></li>
          <li><a href="/plumbing-material-supplier-gurgaon/">Plumbing &amp; sanitary material</a></li>
          <li><a href="/home-automation-supplier-gurgaon/">Home automation material</a></li>
          <li><a href="/boq-material-supply-contractors-builders-ncr/">BOQ supply for contractors &amp; builders</a></li>
        </ul>
      </div>
      <div>
        <h5>Read</h5>
        <ul>
          <li><a href="/about/">About JP Pro Supply</a></li>
          <li><a href="/blog/">Blog: buying guides &amp; checklists</a></li>
          <li><a href="/service-areas/">Service areas in Gurgaon &amp; NCR</a></li>
          <li><a href="${business.siteUrl}/#products">Products on jpprosupply.com</a></li>
          <li><a href="${business.siteUrl}/#faq">FAQ on jpprosupply.com</a></li>
        </ul>
      </div>
      <div>
        <h5>Contact</h5>
        <ul>
          <li><a href="tel:${business.phoneE164}">${esc(business.phoneDisplay)}</a></li>
          <li><a href="mailto:${business.email}">${esc(business.email)}</a></li>
          <li>${esc(business.address.streetAddress)}, ${esc(business.address.addressLocality)}, ${esc(business.address.addressRegion)} ${esc(business.address.postalCode)}</li>
          <li>${esc(business.hours)}</li>
          <li><a href="${business.social.linkedin}" rel="noopener" target="_blank">LinkedIn</a> · <a href="${business.social.facebook}" rel="noopener" target="_blank">Facebook</a> · <a href="${business.social.instagram}" rel="noopener" target="_blank">Instagram</a> · <a href="${business.social.medium}" rel="noopener" target="_blank">Medium</a> · <a href="${business.social.google}" rel="noopener" target="_blank">Google</a></li>
        </ul>
      </div>
    </div>
    <div class="bottom">
      <span>© ${new Date().getFullYear()} ${esc(business.name)}. All rights reserved.</span>
      <span>GSTIN: ${esc(business.gstin)} · <a href="/privacy-policy/">Privacy policy</a></span>
    </div>
  </div>
</footer>
${floatingWhatsApp(title)}
</body>
</html>`;
}

// Floating WhatsApp button on every generated page, like the chat bubble on the home page. It is a plain
// link (no pop-up) so it works before any script loads; track.js adds the (Ref XX-CHAT) code on tap.
function floatingWhatsApp(title) {
  const topic = String(title).split(' | ')[0].split(':')[0].trim();
  const msg = `Hi JP Pro Supply, I'm on your page "${topic}". I'd like a quote for my material list.`;
  return `<a class="float-wa" href="${waLink(msg)}" rel="noopener" data-track="CHAT" aria-label="Chat with JP Pro Supply on WhatsApp">${WA_ICON}</a>`;
}
