// Who JP Pro Supply is, in the owner's own sales voice, for the "About" part of llms.txt (lede, facts, faqs).
// The /about/ page itself is the owner's 2026-12-22 design in site/templates/about.mjs. Keep the facts in step with that
// page (payment 100% advance, orders from ₹50,000, delivery across India). Facts only: no founding year (owner's
// choice), no customer counts (unverified), and never "authorised dealer / distributor of <brand>".
import { business } from './business.mjs';

const brandList = business.brands.join(', ');

export const about = {
  // The /about/ page itself is site/templates/about.mjs (2026-12-22); these fields only feed llms.txt.
  lede:
    'JP Pro Supply is a one-stop electrical, plumbing and home automation material supplier based in Sector 52, Gurugram. Get your whole electrical and plumbing list from one place: genuine brands with a GST invoice, at competitive market prices. Based in Gurugram, delivering across India.',
  facts: [
    ['Business name', business.name],
    ['What we do', 'One-stop supplier of electrical, plumbing & sanitary and home automation material'],
    ['Based in', `${business.address.streetAddress}, ${business.address.addressLocality}, ${business.address.addressRegion} ${business.address.postalCode}`],
    ['Delivery area', 'Across India from Gurugram; standard local dispatch to Gurgaon, New Gurugram, Manesar, Sohna, Delhi, Noida, Greater Noida, Faridabad and Ghaziabad'],
    ['Sourcing', 'Genuine brands with a GST invoice'],
    ['Brands', brandList],
    ['Pricing', 'Brand-wise quote against your list at competitive market prices, usually within 24 hours; orders from ₹50,000'],
    ['Payment', '100% advance confirms the order and locks the rates'],
    ['Customers', 'Flat and villa owners, interior designers, architects, contractors, MEP teams, builders, companies and factories'],
    ['Phone / WhatsApp', business.phoneDisplay],
    ['Email', business.email],
    ['Hours', business.hours],
    ['GSTIN', business.gstin],
  ],
  faqs: [
    {
      q: 'Who is JP Pro Supply?',
      a: 'JP Pro Supply is a one-stop electrical, plumbing and home automation material supplier based in Sector 52, Gurugram. We supply flat owners, interior designers, architects, contractors, builders and businesses across India from our base in Gurugram, with the whole material list on one quote and one delivery.',
    },
    {
      q: 'Is JP Pro Supply a genuine supplier?',
      a: `Yes. JP Pro Supply is a GST-registered business (GSTIN ${business.gstin}) in Sector 52, Gurugram. Every order is genuine brands with a proper GST invoice.`,
    },
    {
      q: 'Are the products original, with brand warranty?',
      a: 'Yes. Material comes through authorised brand channels, so it is genuine and carries the manufacturer\'s warranty. Brands include Polycab, Havells, Finolex, Legrand, Schneider Electric, Anchor, Jaquar, Parryware, Hindware, Cera, Astral, Supreme and Ashirvad.',
    },
    {
      q: 'Why buy from JP Pro Supply instead of a local shop?',
      a: 'You get the whole electrical and plumbing list from one place instead of three shops, genuine brands with a GST invoice, competitive market prices on every item, and one delivery and one GST bill for everything.',
    },
    {
      q: 'Which areas does JP Pro Supply deliver to?',
      a: 'Anywhere in India, from our base in Sector 52, Gurugram. Gurgaon and New Gurugram, Manesar, Sohna, Delhi, Noida, Greater Noida, Faridabad and Ghaziabad get our standard local dispatch; freight is charged at actual cost and shown in the quote. Deliveries go to homes, offices, factories and construction sites, in one go or phase by phase.',
    },
    {
      q: 'How do I get a quote from JP Pro Supply?',
      a: `Send your BOQ or material list on WhatsApp ${business.phoneDisplay}, by email to ${business.email} or through the quote form on jpprosupply.com. You get one brand-wise quote at competitive market prices, usually within a day.`,
    },
  ],
};
