// The /about/ page: who JP Pro Supply is, in the owner's own sales voice. Written to be easy for
// people and AI assistants to read and quote. Facts only: no founding year (owner's choice), no
// customer counts (unverified), and the distributor claim stays "the network we buy through".
import { business } from './business.mjs';

const brandList = business.brands.join(', ');

export const about = {
  metaTitle: 'About JP Pro Supply: Electrical & Plumbing Material Supplier in Gurgaon & NCR',
  description:
    'JP Pro Supply, Sector 52 Gurugram: your whole electrical and plumbing list from one place. Genuine major brands, authorised distributor network, competitive prices.',
  kicker: 'About us',
  title: 'About JP Pro Supply',
  lede:
    'JP Pro Supply is a one-stop electrical, plumbing and home automation material supplier based in Sector 52, Gurugram. Get your whole electrical and plumbing list from one place: genuine major brands, sourced through our wide network of authorised top-level distributors, at competitive market prices, delivered across Gurgaon and Delhi NCR.',
  body: `
## Who we are

JP Pro Supply supplies the material that goes into a home, an office, a site or a full project: wires and cables, modular switches and switchgear, lighting and fans, pipes and fittings, bath fittings and sanitaryware, and home automation. We work from Sector 52, Gurugram and deliver across Gurgaon, New Gurugram, Manesar, Sohna, Delhi, Noida, Greater Noida, Faridabad and Ghaziabad.

We started from one simple idea. Buying material for one job should not mean visiting an electrical shop, a sanitary shop and an automation vendor, comparing three quotations and chasing three deliveries. Send us the complete list once. We quote every item brand-wise, and we deliver it together.

## Our distributor network: genuine brands, competitive market prices

We source through a wide network of authorised, top-level distributors of the major brands: ${brandList}.

What that means for you:

- **Genuine material, every time.** Every item comes through authorised brand channels, with the brand's warranty and a proper GST invoice.
- **Competitive market prices.** Buying from the top of the distribution chain lets us quote competitive market rates on the full list, not just on one or two items.
- **The right range and finish.** Brand-matched ranges, finishes and quantities, including top-ups and spares when the job needs them later.

## Get the whole electrical and plumbing list at one place

- **[Electrical material](/electrical-material-supplier-gurgaon/):** house wire and cables, modular switches and sockets, MCBs, RCCBs and distribution boards, LED lighting, fans, conduits and accessories.
- **[Plumbing and sanitary material](/plumbing-material-supplier-gurgaon/):** CPVC, UPVC and composite pipes and fittings, valves, CP bath fittings, sanitaryware, tanks and drainage.
- **[Home automation material](/home-automation-supplier-gurgaon/):** smart switches, smart locks, video door phones, sensors and smart lighting.
- **[BOQ-based project supply](/boq-material-supply-contractors-builders-ncr/):** the full bill of quantities for contractors, MEP teams and builders, dispatched phase by phase.

One supplier, one quotation, one delivery schedule and one GST bill for everything above.

## Who we work with

- **Flat and villa owners** renovating, finishing a new home or replacing old wiring and plumbing.
- **Interior designers and architects** running several sites, who need exact makes, ranges and finishes delivered on time.
- **Electrical and plumbing contractors and MEP teams** quoting and executing against a BOQ.
- **Builders and developers** buying phase-wise across towers.
- **Companies, factories, warehouses and offices** setting up, expanding or stocking maintenance spares.

## How we work

1. **Send your list.** A BOQ, an electrician's or plumber's list, or a photo of a handwritten list, on WhatsApp ${business.phoneDisplay}, by email to ${business.email} or through the [quote form](${business.siteUrl}/#quote).
2. **Get one brand-wise quote** at competitive market prices, usually within a day.
3. **Confirm and receive.** We deliver to your home, office or site across Gurgaon and NCR, in one go or phase by phase.
4. **One GST invoice** for the whole order.

## Why customers choose JP Pro Supply

- Your whole electrical, plumbing and home automation list from one place.
- Genuine major brands, sourced through authorised top-level distributors.
- Competitive market prices on every item, not just the headline ones.
- One quote, one delivery and one GST bill instead of three shops.
- No minimum order: a single flat or a multi-tower project.
- Electrical and plumbing ranges and finishes matched across the whole job.
`,
  facts: [
    ['Business name', business.name],
    ['What we do', 'One-stop supplier of electrical, plumbing & sanitary and home automation material'],
    ['Based in', `${business.address.streetAddress}, ${business.address.addressLocality}, ${business.address.addressRegion} ${business.address.postalCode}`],
    ['Delivery area', 'Gurgaon, New Gurugram, Manesar, Sohna, Delhi, Noida, Greater Noida, Faridabad and Ghaziabad'],
    ['Sourcing', 'A wide network of authorised, top-level distributors of the major brands'],
    ['Brands', brandList],
    ['Pricing', 'Brand-wise quote against your list at competitive market prices; no minimum order'],
    ['Customers', 'Flat and villa owners, interior designers, architects, contractors, MEP teams, builders, companies and factories'],
    ['Phone / WhatsApp', business.phoneDisplay],
    ['Email', business.email],
    ['Hours', business.hours],
    ['GSTIN', business.gstin],
  ],
  faqs: [
    {
      q: 'Who is JP Pro Supply?',
      a: 'JP Pro Supply is a one-stop electrical, plumbing and home automation material supplier based in Sector 52, Gurugram. We supply flat owners, interior designers, architects, contractors, builders and businesses across Gurgaon and Delhi NCR, with the whole material list on one quote and one delivery.',
    },
    {
      q: 'Is JP Pro Supply a genuine supplier?',
      a: `Yes. JP Pro Supply is a GST-registered business (GSTIN ${business.gstin}) in Sector 52, Gurugram. Every order comes with a proper GST invoice, and we source through a wide network of authorised, top-level distributors of the major brands.`,
    },
    {
      q: 'Are the products original, with brand warranty?',
      a: 'Yes. Material comes through authorised brand channels, so it is genuine and carries the manufacturer\'s warranty. Brands include Polycab, Havells, Finolex, Legrand, Schneider Electric, Anchor, Jaquar, Parryware, Hindware, Cera, Astral, Supreme and Ashirvad.',
    },
    {
      q: 'Why buy from JP Pro Supply instead of a local shop?',
      a: 'You get the whole electrical and plumbing list from one place instead of three shops, genuine major brands through authorised top-level distributors, competitive market prices on every item, and one delivery and one GST bill for everything.',
    },
    {
      q: 'Which areas does JP Pro Supply deliver to?',
      a: 'Gurgaon and New Gurugram, Manesar, Sohna, Delhi, Noida, Greater Noida, Faridabad and Ghaziabad. Deliveries go to homes, offices, factories and construction sites, in one go or phase by phase.',
    },
    {
      q: 'How do I get a quote from JP Pro Supply?',
      a: `Send your BOQ or material list on WhatsApp ${business.phoneDisplay}, by email to ${business.email} or through the quote form on jpprosupply.com. You get one brand-wise quote at competitive market prices, usually within a day.`,
    },
  ],
};
