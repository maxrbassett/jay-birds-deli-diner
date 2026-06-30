# Jay Bird's Deli & Diner — Lancaster, SC

A standalone, front-end marketing site for **Jay Bird's Deli & Diner** — a
locally owned **deli & diner** in **Lancaster, South Carolina**: deli
sandwiches, cheesesteaks, burgers, hand-breaded baskets, jumbo wings, fried
seafood, fresh salads and Southern comfort food at value prices.

Built with **Astro 6 + TypeScript (strict) + Tailwind CSS v4**, matching the
conventions of the sibling `smokin-rail-bbq` project in this repo. Single page,
mobile-first, warm **Southern deli/diner** theme drawn straight from the brand
logo — cream/off-white backgrounds, charcoal ink, brand **red**, and a
**gold/mustard** accent.

> This is the **Lancaster** location only. It uses the Lancaster address, phone
> and hours — **not** the sister Rock Hill location (`jaybirdsdeli.com`).

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # static output in ./dist
npm run preview   # preview the build
```

`npm run build` passes clean (static output, ~1 MB incl. optimized images).

---

## Content & data

`src/data/site.ts` is the **single source of truth** — identity, contact, hours,
the full menu, reviews, external links, and SEO/JSON-LD inputs. **Edit content
there, not in the components.** Everything is sourced from `content.md` in this
folder (the Lancaster Facebook page, Uber Eats and DoorDash listings, June 2026).
Nothing was invented — fields that couldn't be verified are omitted or clearly
flagged rather than fabricated.

### Real / confirmed
- **Name, address, phone** — `683 Hwy 9 Bypass E, Lancaster, SC 29720`,
  `(803) 285-7777` (Lancaster).
- **Menu & prices** — mirror the public Uber Eats / DoorDash menus. Prices are
  shown as **representative and subject to change**, with the "served with fries
  or tots & a drink" and "make it a wrap" notes where they apply.
- **Reviews** — three **real, verbatim DoorDash** quotes with attribution, plus
  the aggregate ratings (Facebook 94%, Uber Eats 4.5★, DoorDash 4.3★).
- **Ordering** — every "Order online" CTA deep-links to the real Lancaster
  **DoorDash** and **Uber Eats** stores (the site takes no payment itself).
- **Logo & hero photo** — real brand assets (see `src/assets/README.md`).

### Placeholders / to confirm before launch
- [ ] **Hours** — most-consistently-reported dine-in hours; **confirm with the
      owner**. The UI already shows a "subject to change — please call" note.
      (Delivery apps show narrower kitchen-cutoff windows; dine-in hours are used.)
- [ ] **Real photos** — only the brand **logo** and **one** food photo were
      available. The menu uses tasteful in-palette **line icons** per category
      (no per-dish stock photos are passed off as real food). Add owner-supplied
      photos of dishes, the storefront and the interior — see
      `src/assets/README.md` for where they plug in.
- [ ] **Logo palette** — the theme red/charcoal/mustard is taken from the actual
      logo; confirm the exact brand colors with the owner if they have a spec.
- [ ] **Desserts & breakfast** — these exist on the brand's menus but the
      Lancaster items/prices were **not** verified, so none are listed. The menu
      says so honestly. Add them to `site.ts` once confirmed.
- [ ] **Map pin** — `geo` coords in `site.ts` are approximate; the embed keys off
      the full street address so the pin is accurate regardless. Set exact coords
      if desired.
- [ ] **Domain** — set the real domain in `astro.config.mjs` → `site` (drives the
      OG image + JSON-LD URLs; currently `https://jaybirdslancaster.example`).
- [ ] **OG image** — `public/og.jpg` is generated from the real hero photo;
      replace with a purpose-made 1200×630 image if preferred.
- [ ] No **email** was found, so none is shown — add a contact email to `site.ts`
      if the owner wants one.
- [ ] **Free-meal giveaway winners** — `giveawayWeeks` in `site.ts` holds recent
      winner lists from Facebook (most recent shown first, older ones collapsed).
      Update it as new winners are posted, or it will go stale.

---

## Structure

```
src/
  data/site.ts            # all business content (edit here)
  layouts/Layout.astro    # HTML shell, SEO/meta, Restaurant JSON-LD
  components/
    Nav.astro             # sticky nav w/ logo, Call + Order
    Hero.astro            # food photo, wordmark, live open/closed, order CTAs
    About.astro           # warm intro + value props
    Menu.astro            # collapsible categories, dual order links, price notes
    Reviews.astro         # aggregate ratings + 3 real DoorDash quotes
    Visit.astro           # hours (live "today" highlight), address, Google map
    SiteFooter.astro      # phone, address, order links, Facebook
    MobileCallBar.astro   # persistent Call / Order / Directions bar
  styles/global.css       # theme tokens (@theme) + base + shared primitives
  pages/index.astro       # composes the sections
public/                   # favicon.svg, og.jpg
```

## Deploy

Static output, deployable to any static host (Netlify, Vercel, Cloudflare). A
`wrangler.jsonc` is included for Cloudflare (`assets.directory = ./dist`).

## Notes
- **Open/Closed indicator** and the **"today" hours highlight** are computed live
  in the browser from the real hours — they never go stale.
- **Map** is a keyless Google Maps embed of the real address (no API key needed).
- Accessible: skip link, focus-visible rings, semantic landmarks, AA-tuned
  contrast, `alt` text on real imagery, `prefers-reduced-motion` respected.
