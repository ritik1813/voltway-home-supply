# Blog plan: 18 articles for big orders

Source: the owner's "JP Pro Supply website and blog plan" (19 Dec 2026). Each article targets a buyer with a
₹10–20 lakh project and answers one question they type into Google or ask an AI assistant.

**Schedule (owner, 21 Dec 2026):** publish 5 articles a day, in the order below, until all 18 are live:
21 Dec #1–5, 22 Dec #6–10, 23 Dec #11–15, 24 Dec #16–18. A daily cloud task does #6 onwards: it takes the
next 5 rows whose Status is "planned", writes them, builds, and pushes to `main` (Vercel deploys `main`).
When a post is published, set its Status to the publish date.

This file is not a blog post: the builder only reads `site/content/blog/*.md`.

## The articles

| # | Slug (file name = `site/content/blog/<slug>.md`) | Title (under 60 characters) | Written for | Question it answers | Main exhibit (the first table) | Status |
|---|---|---|---|---|---|---|
| 1 | hotel-electrical-plumbing-material-list | Hotel electrical and plumbing material list (40 rooms) | Hotel owners, hotel fit-out contractors | What material does a hotel project need? | BOQ by room and common area | 2026-12-21 |
| 2 | restaurant-cloud-kitchen-fit-out-electrical-plumbing | Restaurant and cloud kitchen fit-out: cables, DBs, plumbing | Restaurant owners, F&B fit-out contractors | How much wiring and power does a commercial kitchen need? | Load table per kitchen appliance | 2026-12-21 |
| 3 | pg-co-living-electrical-plumbing-material-list | PG and co-living MEP material list for 50 beds | PG operators, builders | What electrical and plumbing material does a PG need? | BOQ per room and per floor | 2026-12-21 |
| 4 | office-fit-out-electrical-boq-checklist | Office fit-out electrical BOQ checklist (5,000 sq ft) | Office fit-out contractors, admin heads | What goes into an office electrical BOQ? | Checklist plus sample BOQ | 2026-12-21 |
| 5 | factory-armoured-cable-size-panels-cable-trays | Factory armoured cable size, panels and cable trays | Plant engineers, EPC contractors | Which armoured cable size for a factory load? | Cable size vs load table | 2026-12-21 |
| 6 | warehouse-lighting-power-material-list | Warehouse lighting and power: material list and brands | Warehouse owners, logistics firms | How many high-bay lights does a warehouse need? | Lux and fixture count per area | 2026-12-22 |
| 7 | cable-tray-perforated-vs-ladder-gauge-sizes | Cable tray guide: perforated vs ladder, gauge and sizes | Electrical contractors | Which cable tray type, size and gauge? | Size, gauge and use table | 2026-12-22 |
| 8 | facility-management-maintenance-material-bulk | Facility management: buying maintenance material in bulk | FM companies, society and mall managers | How do FM teams cut monthly material costs? | Monthly consumables list | 2026-12-22 |
| 9 | builder-floor-g3-electrical-plumbing-boq | Builder floor and G+3 electrical and plumbing BOQ | Builders, developers | What material list does a builder floor need? | BOQ per floor | 2026-12-22 |
| 10 | hospital-clinic-wiring-frls-hffr-cable | Hospital wiring: FRLS vs HFFR cable and which brands | Hospital and clinic projects | Which cable is required for hospitals? | Cable type comparison table | 2026-12-22 |
| 11 | hotel-smart-room-key-card-automation-budget | Hotel smart rooms: key cards, automation and budget | Hotel owners | What does hotel room automation cost? | Budget table per room tier | 2026-12-23 |
| 12 | school-college-campus-electrical-plumbing-checklist | School and college campus electrical and plumbing checklist | Institutions, campus contractors | What material does a campus project need? | Checklist by building type | 2026-12-23 |
| 13 | polycab-vs-havells-vs-kei-armoured-cable | Polycab vs Havells vs KEI armoured cable for projects | Electrical contractors | Which armoured cable brand is best for projects? | Brand comparison table | 2026-12-23 |
| 14 | cpvc-vs-upvc-vs-ppr-pipes-hotels-high-rise | CPVC vs uPVC vs PPR pipes for hotels and high-rises | Plumbing contractors, builders | Which pipe for hot water and high-rise? | Pipe comparison table | 2026-12-23 |
| 15 | mcb-rccb-mccb-sizing-commercial-buildings | MCB, RCCB and MCCB sizing for commercial buildings | Electrical contractors, consultants | How to size switchgear for a commercial load? | Sizing table | 2026-12-23 |
| 16 | how-to-read-price-mep-boq | How to read and price an MEP BOQ without site delays | Contractors, project managers | What should an MEP BOQ include? | Annotated sample BOQ plus template | 2026-12-24 |
| 17 | out-of-state-material-delivery-gst-e-way-bill | Buying material from another state: GST and e-way bills | Buyers outside Haryana | How does out-of-state bulk delivery work? | Step-by-step order flow | 2026-12-24 |
| 18 | showroom-retail-fit-out-lighting-electrical-list | Showroom and retail fit-out: lighting and electrical list | Retail fit-out contractors | What lighting and power does a showroom need? | Checklist plus sample BOQ | 2026-12-24 |

## How every article is built

Answer first, exhibit second, detail after. Reads fast on a phone, ranks in Google, and gives AI answer engines
clean lines to quote. Copy the front matter and section order exactly; the builder depends on them.

```markdown
---
title: "<the title from the table above>"
description: "<one or two plain sentences, under 160 characters; shown under the H1 and as the meta description>"
date: <publish date, YYYY-MM-DD>
category: <Electrical | Plumbing | Home Automation | Guides>
keywords: <6 to 10 real search phrases, comma separated>
related: <3 to 5 slugs: existing posts in site/content/blog/ or the service pages below>
download: <short file stem, e.g. hotel-40-room-boq>
quoteTitle: "<a question worded for this article, e.g. Want this 40-room hotel list priced brand by brand?>"
quoteIntro: "<first line of the WhatsApp message, e.g. I'd like a quote for a hotel project.>"
---

> **Short answer:** <2 or 3 sentences that answer the title's question directly, with a number. Say "approximately"
> and give the basis, e.g. "for 40 rooms of about 250 sq ft each">.

<one short paragraph: who this is for and what the table below assumes>

## <heading for the main exhibit>

<THE MAIN EXHIBIT TABLE. It must be the first table in the post: the builder adds the CSV download link and the
copper quote box straight after the first table.>

<one or two lines on how the figures were worked out>

## <question heading, e.g. Which cable size for a 100 kW factory?>

<opens with a one-line answer, then 2 or 3 short paragraphs or a list; more tables are fine>

... 4 to 7 sections like this ...

## Getting a quote

<one paragraph, turned into a copper box with a WhatsApp button by the builder. End it with:
"Send your BOQ. Brand-wise quote in 24 hours, delivered across India.">

## Frequently asked questions

### <real buyer question?>

<short answer, one paragraph>

... 4 to 6 questions; they become FAQPage markup automatically ...
```

Service pages that can go in `related:` and be linked in the text: `electrical-material-supplier-gurgaon`,
`plumbing-material-supplier-gurgaon`, `home-automation-supplier-gurgaon`, `boq-material-supply-contractors-builders-ncr`
(link them as `/<slug>/`). Link posts as `/blog/<slug>/`. Each article links to 2 or 3 related articles and to the
matching service page inside the text. Only link to slugs that exist.

## Rules for the content

- **Correct information only.** No invented numbers, prices, reviews, customer names or project claims ("we supplied
  the X hotel"). Quantities are approximate and the article shows how they were worked out (room size, points per
  room, metres per point). If you are not sure of a fact, leave it out.
- **No prices in rupees for items.** Prices move with copper and brand; say what drives the price instead. Budget
  articles (e.g. #11) may give ranges only if they are clearly labelled as rough planning ranges and explained.
- **Name real brands, standards and specs** the way buyers search them: sq mm sizes, FRLS, HFFR, XLPE, gauge, IP
  rating, lux. Only cite standards you are certain of, e.g. IS 694 (PVC insulated cables up to 1,100 V), IS 1554-1
  (PVC armoured cables up to 1,100 V), IS 7098-1 (XLPE cables up to 1,100 V), IS/IEC 60898-1 (MCBs), IS 12640-1
  (RCCBs), IS/IEC 60947-2 (MCCBs), IS 732 (wiring installations), IS 3043 (earthing), IS 3646 (interior lighting),
  IS 15778 (CPVC pipes), IS 4985 (uPVC water pipes), IS 15801 (PP-R pipes), the National Building Code of India 2016.
- **Safety.** Sizing tables (cable, MCB, MCCB) are indicative, for planning and checking a BOQ. Say so, say which
  installation conditions they assume, and say final sizing and design are signed off by the project's electrical
  consultant or licensed contractor using the cable maker's derating tables and a voltage-drop check.
- **Facts about JP Pro Supply** (state them plainly and the same way every time): JP Pro Supply is based in
  Sector 52, Gurugram and delivers project material across India. Orders start from ₹50,000. Customers send a BOQ or
  list on WhatsApp (+91 93107 65871) and get a brand-wise quote, usually within 24 hours. Genuine brands with a GST
  invoice. Brands include Polycab, Havells, Finolex, Legrand, Schneider Electric, Anchor by Panasonic, GM Modular,
  Wipro, Jaquar, Astral, Supreme, Ashirvad, Hindware, Parryware, Cera, Kohler and Grohe. Never write that JP Pro
  Supply is an "authorised dealer" or "distributor" of a brand. Never write "Gurgaon and NCR"; use "based in
  Gurugram, delivering across India".
- **Tone.** A supplier explaining to a contractor: plain words, short sentences, numbers over adjectives, Indian
  English (sq mm, metres, lakh). No sales talk until the "Getting a quote" box.
- **Length.** 1,200 to 2,000 words. Tables and lists carry most of the detail; no padding.
- **Images.** Optional; most articles need none. Never copy or hotlink images from brand or other websites, even with a credit line (a credit is not permission). Allowed: photos supplied by the owner, brand images the owner has written permission to use (credit the brand under the image), and simple diagrams drawn for this site.
- **One topic per article.** Do not repeat what an existing post already covers in depth; link to it instead
  (e.g. `/blog/factory-warehouse-office-electrical-plumbing-material-manesar-gurgaon/`,
  `/blog/mcb-rccb-distribution-board-sizing-flat/`, `/blog/fr-vs-frls-vs-hrfr-vs-hffr-house-wire/`).

## Before publishing

`npm run build` and `npm run lint` must pass. In `dist/blog/<slug>/index.html` check: one H1, the answer box, the
table, the download link (and that `dist/blog/<slug>/<download>.csv` opens), the copper box after the table, the
"Getting a quote" box, and FAQPage markup. Then set the Status column above and add a dated entry to `PROGRESS.md`.
