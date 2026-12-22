# JP Pro Supply — Website

> One-page, high-conversion marketing site for JP Pro Supply, an electrical, plumbing and home-automation material dealer serving Gurgaon and NCR.

## Overview
Single-page React site that sells JP Pro Supply's trade-supply service to three audiences: flat owners doing a renovation or fit-out, contractors / MEP teams running sites, and builders / developers buying phase-wise. Every section funnels the visitor to one of two actions: send a BOQ / material list over WhatsApp, or submit the on-page quote form. The repo folder is still named `voltway-home-supply` (the original brand before the 2026-06-23 rebrand); the Vercel project keeps that name too.

Deployed on Vercel (project `voltway-home-supply`, linked via the git-ignored `.vercel/` folder). Source of truth is `origin/main` on GitHub (`ritik1813/voltway-home-supply`).

## Soul & Vision
A plain, genuine local-business page — not a startup landing page. Copy stays concrete and trade-oriented (BOQ, brand-wise quote, site delivery, authorised sourcing), aimed at beating Bhagirath-market dealers and local Google Business listings on trust and responsiveness. WhatsApp is the primary conversion channel; everything else supports it.

## Main Features
- **Top bar + sticky header** — phone, "Based in Gurugram, delivering across India", hours, and a WhatsApp CTA always visible. On phones the top bar is one thin line (phone + "Gurugram · Pan-India delivery"); from 721 to 1000 px the menu links sit behind the menu button.
- **Video hero** — `public/hero-poster*.jpg` (640 / 1024 / 1280 px, responsive `<img>`) paints first; on screens wider than 900 px that are not on data-saver, 2G/3G or reduced-motion, `public/hero-supply.mp4` (1280 px, 1.7 MB, no audio) is attached after the `load` event and plays over the poster. Phones get the still image only. Headline, four "What are you building?" buttons that pre-select the quote form, "Send your BOQ" (scrolls to the form; owner chose scrolling over a popup on 2026-12-21) and "Chat on WhatsApp", note "Brand-wise quote in 24 hours · Orders from ₹50,000".
- **Trust strip** — authorised-brand logos (Polycab, Havells, Finolex, Legrand, Schneider, Wipro, Jaquar, Cera).
- **Stats bar** — headline numbers (customers / projects / brands). Figures are the owner's estimates, not verified.
- **Products** — three expandable category cards (Electrical, Plumbing, Home Automation) with grouped item lists, brand lines, and per-category WhatsApp + "get quote" buttons that prefill the quote form.
- **Stop running between shops** (`OneOrder`, right after the stats bar), **Need something else + upload strips** (`ListStrip`), **Smart home** ("Live smarter.", six photo cards from `public/smart-home/`), **From homes to factories** (`Sectors`), **How it works** (`Process`, a compact timeline on phones), **Why** (`WhyUs`).
- **Reviews** — six real customer reviews (owner confirmed 2026-12-21) in a Hinglish / Hindi / English mix; three carry photos from `public/avatars/`, three show an initials badge. On phones a swipe slider with dots; the 4.9 rating and three highlights share one card. No Review / AggregateRating schema (see Key Decisions).
- **Quote form** — name, mobile, project type, order value, site, optional drag-and-drop file with preview. Submit opens WhatsApp (`wa.me/919310765871`) in a new tab with the filled-in details as the message; files cannot be passed through `wa.me`, so the message asks the customer to attach it in the chat. No backend.
- **FAQ, Footer** — footer carries contact details and GSTIN.
- **Floating WhatsApp button** — bottom-right; like every home-page WhatsApp button it opens the optional details form (`WaDetails.tsx`) before `wa.me`.
- **SEO layer (back-end only, added 2026-10-19)** — `index.html` carries canonical, Open Graph / Twitter tags, geo meta, preloads and JSON-LD (Organization, HardwareStore/LocalBusiness, WebSite, WebPage, FAQPage). `public/` adds `robots.txt`, `og-image.png` and `static/pages.css`. `scripts/build-pages.mjs` runs after `vite build` and pre-renders static HTML into `dist/`: 4 service pages, `/service-areas/` with 16 area pages, `/blog/` with markdown posts from `site/content/blog/`, plus `sitemap.xml` and `llms.txt`. **Linking rule:** these pages link to the main site. The React app links to them only from the footer ("Blog", "Service Areas" and the four "Categories" links to the supplier pages) and from each product card's "View full item list" link, all plain `<a href>` so search engines can follow them (2026-12-08, owner request; until then only the footer "Blog" link existed). Clicking the rest of a product card still opens the in-page item list.
- **Lead tracking (built 2026-11-17)** — `public/static/track.js`, loaded on every page (injected into the home page by `scripts/build-pages.mjs`, included by `layout.mjs` on generated pages; not present in `vite dev`). It classifies the visit's source, records contact actions, and appends `(Ref <source>-<place>)` to every WhatsApp message started from the site. Source codes: `GS` Google search, `GB` Google Business Profile, `AD` paid ad, `IG` Instagram, `FB` Facebook, `LI` LinkedIn, `MD` Medium, `JD` JustDial, `IM` IndiaMART, `WA` WhatsApp share, `AI` AI assistant, `SE` other search engine, `DR` direct, `OT` other. Place codes: `TOP` top bar, `HDR` header, `HERO`, `PROD` product panel, `PKG` packages, `CTA` band, `FORM` quote form, `CHAT` floating bubble, `SIDE` sidebar of generated pages, `FOOT` footer. Profiles are told apart by tagged links, e.g. `https://www.jpprosupply.com/?utm_source=gbp&utm_medium=profile`; untagged visits fall back to the referrer. Events (`contact_whatsapp`, `contact_call`, `contact_email`, `quote_button_click`, `quote_form_seen`, `quote_form_submit`, `copy_contact`) go to GA4 and Microsoft Clarity when `business.analytics.ga4Id` / `clarityId` are set, and to Vercel Analytics. Never send names, phone numbers or message text to analytics. React code that opens WhatsApp from script must go through `window.jpTrack.wa()` (typed in `src/track.d.ts`).

## Fundamentals & Constraints
- Static front-end only; no server, no database, no auth. Any lead capture must go through WhatsApp deep links or a future form backend.
- Must look right on phones first — most traffic will come from Google / WhatsApp on mobile.
- Performance budget (Lighthouse mobile, 2026-10-20): score 96–98, FCP ≈ 1.6 s, LCP ≈ 2.0–2.7 s, Speed Index ≈ 1.6 s, CLS 0. Keep the hero poster small, keep fonts self-hosted, and keep images sized to their display size (avatars 128 px, logo 256 px tall).
- Contact details (phone, email, GSTIN) are hard-coded in several components; a change must be applied everywhere (see Key Decisions).

## Architecture
- `index.html` → `src/main.tsx` hydrates `<App />` (React StrictMode) onto the pre-rendered markup in `#root`, or mounts fresh in `vite dev` where the root is empty; it loads the single global stylesheet `src/index.css`. `src/entry-server.tsx` exports `render()` (react-dom/server `renderToString`); `vite build --ssr` compiles it to `dist-ssr/entry-server.js`, which `scripts/build-pages.mjs` runs to inject the home page HTML into `dist/index.html`. Components must stay SSR-safe: browser APIs only inside effects and handlers.
- `src/App.tsx` composes the page top-to-bottom as a flat list of section components and owns the only cross-section state: a `quotePrefill` object (role, categories, CTA text, timestamp). `Products` and `Hero` call back into `App`, which pushes the prefill into `QuoteForm` via props; `QuoteForm` applies it in an effect keyed on the timestamp.
- `src/components/*.tsx` — one file per page section plus `icons.tsx` (inline SVG icon components). Content (category lists, packages, reviews, FAQs) lives as const arrays at the top of each component; there is no CMS or data layer.
- `public/` — static assets served as-is: brand logos, category photos, review avatars, hero video, favicon, `robots.txt`, `og-image.png`, `static/pages.css` (stylesheet for the pre-rendered pages).
- `site/data/business.mjs` — single source of business facts (name, phone, email, GSTIN, address, geo, hours, brands) for the generated pages and `llms.txt`. `site/data/services.mjs`, `site/data/areas.mjs` and `site/data/about.mjs` hold the service, area and `/about/` page content; `site/content/blog/*.md` are blog posts with frontmatter (`title`, `description`, `date`, `category`, `keywords`, `related`) and a `## Frequently asked questions` section that also feeds FAQPage schema. `site/templates/layout.mjs` is the shared HTML shell.
- `scripts/build-pages.mjs` — generator (uses `marked`); `scripts/make-og-image.mjs` — one-off OG image renderer using the preinstalled Playwright Chromium.
- External services: WhatsApp `wa.me` deep links, Vercel Web Analytics (plain-HTML script tag on every page, home page included, from `trackingTags()` in `site/templates/layout.mjs`; the `@vercel/analytics` React package was removed on 2026-12-08). Fonts are self-hosted (`public/fonts/*.woff2`, latin subset, variable weight; `@font-face` at the top of `src/index.css` and `public/static/pages.css`).

## Tech Stack
| Layer | Choice | Why |
|---|---|---|
| UI | React 19 + TypeScript | Vite React-TS template; component-per-section keeps a one-pager manageable |
| Build / dev | Vite 8 (`@vitejs/plugin-react`) | Fast HMR, zero-config static output in `dist/` |
| Styling | Hand-written CSS in `src/index.css` (~2.5k lines) | No framework; class-based sections with CSS variables for brand colours |
| Lint | ESLint 10 + typescript-eslint, react-hooks, react-refresh | Template defaults |
| Hosting | Vercel | Static deploy from `main` |
| Lead channel | WhatsApp deep links | Owner runs the business over WhatsApp |

## Design Patterns & Conventions
- One component per section, named for the section (`Hero`, `Packages`, `QuoteForm`…), exported as a named function.
- Static content lives in `const` arrays at the top of the component that renders it.
- Cross-section communication only through `App.tsx` callbacks + props; no context or store.
- Global CSS with section-scoped class names (`.hero`, `.pkg-section`, `.quote-section`…) and shared utilities (`.wrap`, `.btn`, `.btn-primary`, `.kicker`, `.section-head`).
- Icons are inline SVG components in `icons.tsx`; no icon library.
- Scripts: `npm run dev` (local, port 5173), `npm run build` (tsc + vite build + vite SSR build + `build-pages`), `npm run pages` (regenerate SEO pages into an existing `dist/`), `npm run og-image`, `npm run lint`, `npm run preview`.
- `npm run pages` fails on a `dist/` that has already been through it (the home pre-render step finds no empty `#root`); run the full `npm run build` instead.
- Adding a blog post: drop a `.md` file in `site/content/blog/` with the frontmatter above; it is picked up on the next build and added to the blog index, sitemap and `llms.txt`. The pre-rendered pages are not served by `vite dev`; use `npm run build && npm run preview`.

## Plans / Roadmap
- [x] Merge remote branch `claude/quirky-goodall-ekkrgd` into `main` so the repo matches production (done 2026-10-19).
- [x] Quote form submits to WhatsApp with the form contents (done 2026-10-19). A stored-lead backend (email / Sheets) is still open if needed.
- [x] Reviews confirmed real by the owner (2026-12-21); stats bar figures remain the owner's own numbers.
- [ ] Swap generic category stock photos for real shop / site photos.
- [ ] Centralise contact details (phone, email, GSTIN) into one constants module so they are edited in one place.
- [ ] Rewrite README.md (still the Vite template text).
- [x] Technical SEO on the home page, pre-rendered service / area / blog pages, sitemap, robots, llms.txt (done 2026-10-19).
- [x] LinkedIn and Facebook pages added to `business.sameAs` / `business.social`, the JSON-LD `sameAs` on Organization and LocalBusiness, the main-site footer, the generated-page footers and `llms.txt` (2026-10-20).
- [x] Instagram (`instagram.com/jpprosupply`) added to the same places as LinkedIn and Facebook (2026-11-09).
- [x] LinkedIn link changed to the named URL `linkedin.com/company/jp-pro-supply` (the numeric `/company/144014607` form sends logged-out visitors and crawlers to a login page) and Medium (`jpprosupply.medium.com`) added to the same places as the other profiles (2026-11-13).
- [ ] Off-site, owner: fill the LinkedIn overview and gain followers (LinkedIn serves the page `noindex` while it is thin); turn the plain-text `jpprosupply.com` in the Medium post into a hyperlink; put the website and the other profiles in every profile's bio / links.
- [x] Facebook link changed to the username URL `facebook.com/jpprosupply`; Google Business Profile added to `sameAs` (entity URL `google.com/search?kgmid=/g/11p2rpj1yb`) and to the footers and `llms.txt` (share link `share.google/wSZoDKyqGNLn5m9LR`) (2026-11-13).
- [ ] Add the JustDial listing (full `justdial.com/Gurgaon/..._BZDET` URL needed from the owner; the short link `jsdl.in/DT-233SGD2XWBE` could not be confirmed) and any further directory listings to the same `sameAs` lists.
- [x] Google Search Console property `https://www.jpprosupply.com/` verified by HTML file and `sitemap.xml` submitted; Bing Webmaster Tools set up (owner, 2026-10-19).
- [x] Postal code 122003 confirmed by owner (2026-10-19). No Google Business Profile exists yet; create one, then add its URL to `sameAs`.
- [x] Search Console connected to Claude Code (local `mcp-search-console` 0.4.2 with a read-only service account on `sc-domain:jpprosupply.com`, 2026-11-13), so rankings, indexing and crawl dates can be read directly. The Links (backlinks) report is not exposed by the API; it is only on the Search Console website.
- [x] Google Analytics 4 (Measurement ID `G-JYFCJ15VR8`, property 563559510) and Microsoft Clarity (project `zpcxypkvu4`) IDs set in `business.analytics`, so the lead events now reach both (2026-12-07). Claude Code reads GA4 through the `ga4` connector (analytics-mcp, added 2026-12); if it times out at session start, reconnect it with `/mcp`.
- [x] `contact_whatsapp`, `contact_call` and `quote_form_submit` registered as GA4 key events by the owner (2026-12-07).
- [x] GA4 property linked to Search Console for `jpprosupply.com` by the owner (2026-12-07).
- [x] Google re-read the four supplier pages and the home page after the 2026-12-08 fix (owner requested indexing 2026-12-09); all five crawled 2026-12-09, all 64 Product-snippet errors cleared, only Breadcrumbs detected.
- [ ] Keep adding blog posts (target 2 to 4 per month; 20 published as of 2026-12-09). Search Console shows brand-comparison posts ("X vs Y vs Z, which is better") draw the most impressions, so keep a mix: comparisons, safety / knowledge posts, and posts aimed at a buyer segment (interior designers and architects, factories and offices were added on 2026-12-09).
- [ ] Owner to review the switch range tiers and relative brand price order in the 2026-11-15 comparison posts against current price lists.

## Key Decisions
| Date | Decision | Why |
|---|---|---|
| 2026-06-22 | Start from Vite React-TS template, static site on Vercel | Simple one-pager, no backend needed |
| 2026-06-23 | Rebrand from Voltway Home Supply to JP Pro Supply; position as bulk B2B material dealer | Reflect the real business and its trade customers |
| 2026-06-23 | Keep home automation as a third category; use plain, genuine-business copy | Owner feedback — avoid startup-style marketing tone |
| 2026-06-23 | Add video hero; add then remove a material estimator | Estimator dropped same day as out of scope / distracting |
| 2026-06-24 | Real brand logos in the trust strip | Credibility with contractors who know the brands |
| 2026-06-30 | Single WhatsApp / phone number across the site (then +91 79828 27516) | One contact channel for all CTAs |
| 2026-07-07 | Expandable product category cards + prefill flow into quote form; drop `Capabilities` section | Let visitors pick what they need and land on a half-filled form |
| 2026-07-07 | Local avatar images for placeholder reviews | Avoid hot-linked stock avatars |
| 2026-09-28 | Contact details changed to +91 93107 65871 / contact@jpprosupply.com, real GSTIN 06CJAPS4363K1ZX; GSTIN row added to quote form | Owner's current business details; deployed to production by promoting the branch preview on Vercel |
| 2026-10-19 | Fast-forward `main` to that branch | `main` had fallen behind production; a push to `main` would have rolled the live site back |
| 2026-10-19 | SEO pages are pre-rendered static HTML generated post-build, not React routes | Keeps the React app untouched, gives crawlers and AI engines full HTML without JS, no router or SSR dependency |
| 2026-10-19 | Blog / service / area pages link to the main site; the main site links back only via a footer "Blog" link | Owner's instruction: keep the main UI unchanged apart from that one footer link |
| 2026-10-19 | Quote form opens WhatsApp with the form contents instead of the demo alert | WhatsApp is the owner's working channel; no server needed |
| 2026-10-19 | FAQPage schema on the home page reuses the existing FAQ copy; no Review / AggregateRating schema | Reviews are placeholders; marking them up would risk a manual action |
| 2026-10-19 | `vercel.json` with `trailingSlash: true` | Canonicals and sitemap use trailing-slash URLs for the directory-index pages |
| 2026-10-20 | Pre-render the home page at build time (`vite build --ssr` + inject into `dist/index.html`) and hydrate | First paint without waiting for JS; crawlers and AI engines get full HTML. Replaced the `noscript` summary |
| 2026-10-20 | Hero: responsive poster `<img>` first, video attached after `load` on desktop only; no video on phones, data-saver, slow connections or reduced motion | Chrome counts an autoplaying video's first frame as LCP, which pushed mobile LCP to 5 s |
| 2026-10-20 | Self-host fonts (latin woff2) instead of Google Fonts | The Google Fonts stylesheet was render-blocking for ~0.9 s on mobile; also removes a third-party dependency |
| 2026-10-20 | Hero video re-encoded 1920p/12.4 MB → 1280p/1.7 MB, audio track dropped; avatars 1024 px PNG → 128 px JPEG; logo and brand PNGs resized | Page weight 17 MB → 3.6 MB with no visible change under the hero overlay |
| 2026-12-08 | Home page links to the supplier pages (footer Categories, product-card "View full item list") and to `/service-areas/` | Owner request: give crawlers plain links from the home page to the supplier and area pages |
| 2026-12-08 | No `hasOfferCatalog` on the supplier pages' Service JSON-LD; no Product, price or rating markup anywhere | Categories marked as priceless `Product` caused 64 Search Console "Product snippets" errors |
| 2026-12-09 | Sourcing claim worded as "we source through a wide network of authorised, top-level distributors of <brands>"; never "JP Pro Supply is an authorised dealer / distributor of <brand>" (`business.sourcing`) | Owner's description of the business is the distributor network it buys through; a direct authorised-dealer claim would need each brand's confirmation |
| 2026-12-09 | Sales message (whole list from one place, genuine major brands via authorised top-level distributors, competitive market prices) placed site-wide: `/about/`, six rotating CTA-band wordings (`CTA_VARIANTS` in `layout.mjs`, picked by page), a "Why JP Pro Supply" sidebar card, a "Why buy from JP Pro Supply" block on service pages, one line on area pages, `llms.txt` | Owner request to repeat the message across pages for people and AI assistants; varied wording so it is not the same sentence on every page. Kept out of the site-wide footer to avoid a third repetition per page. The React home page copy is unchanged |
| 2026-12-09 | No pages posing as third-party reviews or independent sites | Fabricated reviews breach Google's policies and risk the Business Profile; AI-facing content is the owner's own voice on `/about/` and `llms.txt` |
| 2026-12-19 | Home page redesigned from the designer's file ("JP Pro Supply new homepage sections.html"): new hero, "Need something else" + upload strips, "Stop running between shops", smart home, "From homes to factories" (replaces "How we supply" / Packages), shorter "Why" section, 5-field quote form; "Why customers stay with us" and the copper CTA band removed. Every WhatsApp button on the home page, and the blog quote boxes, open a short optional details form first (`WaDetails.tsx`, `public/static/wa-form.js`; keep the two in step) | Owner and designer; chats arrive with project type, order value and site. All fields optional plus "Skip" so the form never blocks a chat; compare `wa_form_open` with `contact_whatsapp` in GA4 to see whether it costs chats |
| 2026-12-19 | Location wording: "Based in Gurugram, delivering across India" replaces "Gurgaon and NCR" in body text, descriptions, sidebar, CTA band, FAQ and home page; page titles, H1s and page-name links keep "Gurgaon" for local search. Sourcing wording: "genuine brands with a GST invoice" replaces "network of authorised top-level distributors" everywhere (supersedes the two 2026-12-09 rows above for wording; still never "authorised dealer of <brand>") | Owner request |
| 2026-12-21 | Minimum order ₹50,000: every "no minimum order" line (home FAQ and its FAQPage markup, generated-page FAQ, area and service FAQs, About page, `llms.txt`) now says orders start from ₹50,000 | Owner confirmed the real minimum; keeps the site consistent with the hero and quote form |
| 2026-12-21 | Why section keeps "ISI-marked" for all material (not "where applicable") | Owner's call: material is sourced directly through the brands' top distributors. Note: smart home items, many bath fittings and LED lights do not carry an ISI mark |
| 2026-12-21 | Reviews confirmed real by the owner; still no Review / AggregateRating schema | Google does not show stars for a business's own reviews of itself, and the 2026-10-19 decision stands |
| 2026-12-21 | Blog articles are by "JP Pro Supply" (the company, Organization author in BlogPosting); no named person or author bio. Images optional: none of the posts has one | Owner's decision; the 2026-12-19 plan suggested a named author |
| 2026-12-21 | 18-article plan for big-order buyers kept in `site/content/BLOG-PLAN.md` (list, format, content rules, Status column); 5 published a day, #6–18 by a cloud scheduled task pushing to `main` | Owner request; one file both people and the cloud task follow, so every article has the same structure (answer box, first-table CSV and quote box, FAQ) |
| 2026-12-22 | Payment terms are 100% advance. Every page and every design the owner shares states only this (the ads landing page design said 50% advance, balance before dispatch; changed) | Owner instruction: "keep the 100 percent advance line only" in this and later designs. The BOQ services page FAQ on credit terms still says "advance or delivery payment"; asked the owner |
| 2026-12-22 | New /about/ page from the owner's design (site/templates/about.mjs, public/static/about.css scoped under .ab, layout() bare option); the founder is Jaipal Singh (the design said Ritik Madan; owner corrected). Founder photo shows only when public/about/founder.jpg exists | Owner design and correction |
