# Build Prompt — Jay Bird's Deli & Diner (Lancaster, SC) Website

## ⚙️ TECH STACK — match the `smokin-rail-bbq` sibling folder (authoritative — overrides any stack mention below)

Copy the exact stack and project conventions of `../smokin-rail-bbq` in this same `BusinessSites` repo; use it as the canonical scaffold. Do NOT introduce a different framework.

- **Astro 6** (`"astro": "^6"`, `"type": "module"`). Scripts: `dev: astro dev`, `build: astro build`, `preview: astro preview`.
- **Tailwind CSS v4** via the `@tailwindcss/vite` plugin (NOT `@astrojs/tailwind`). In `astro.config.mjs`: `vite: { plugins: [tailwindcss()] }`, plus `compressHTML: true` and a real `site:` URL.
- **TypeScript** — `tsconfig.json` extends `astro/tsconfigs/strict` with path aliases `@data/* @layouts/* @components/* @assets/* @styles/*`.
- **Styling/theming** — a single `src/styles/global.css` starting with `@import "tailwindcss";`, then a `@theme { … }` block of brand color + font tokens (CSS custom properties), then `@layer base` resets. Put this business's palette (see Brand Notes) in the tokens; don't hardcode colors in components.
- **Structure (mirror smokin-rail-bbq):** `src/layouts/Layout.astro` (HTML shell, SEO/meta, global.css import, JSON-LD LocalBusiness); `src/components/*.astro` (one per page section); `src/data/site.ts` (ALL business info centralized — pull values from `content.md`); `src/assets/` (optimized images via `astro:assets` `<Image/>`) and `public/` (`favicon.svg`, `og.jpg`); `src/pages/index.astro` composes the sections.
- **Deploy** — static output on Cloudflare via `wrangler.jsonc` (`"assets": { "directory": "./dist" }`). Keep `.gitignore`: `node_modules/ dist/ .astro/ .DS_Store`.

Match smokin-rail-bbq's quality bar: cohesive theme tokens, AA-accessible, fast, mobile-first, semantic HTML, real content only — NO AI-slop, no lorem ipsum, no generic template feel.

## Task
Build a **brand-new marketing website from scratch** for **Jay Bird's Deli & Diner** in **Lancaster, SC**. There is no existing site for this location. The site should make a hungry visitor want to come eat or order, and make it dead-simple to find the address, hours, phone, and menu on a phone.

## Tech stack
- There is **no `smokin-rail-bbq` example folder in this repo**, and no existing project to match. Therefore use **Astro + Tailwind CSS**.
  - (If, at build time, a `smokin-rail-bbq` sibling folder DOES exist, match its exact stack, structure, and conventions instead of the default above.)
- Static site, no backend. Deployable to Netlify/Vercel/static host.
- Mobile-first, fast (optimize images, minimal JS), accessible, semantic HTML.
- Include real `<title>`, meta description, Open Graph tags, and **LocalBusiness/Restaurant JSON-LD** structured data using the real NAP (name, address, phone) and hours from `content.md`.

## Content source — strict
- **All copy, menu items, prices, hours, address, phone, and testimonials must come from `content.md` in this folder.** Do not invent menu items, prices, dish descriptions, a founder story, an owner name, an email, or review quotes.
- Anything marked **"Not found"** in `content.md` must be omitted or left as a clearly-marked placeholder the owner can fill in — never fabricated.
- This is the **Lancaster** location. Use the Lancaster address `683 Hwy 9 Bypass E, Lancaster, SC 29720`, phone `(803) 285-7777`, and Lancaster hours. Do **not** use the Rock Hill address/phone (that is a separate sister location).
- Show the menu with a visible note that **prices are representative and subject to change**, and add a "call to confirm hours" line.

## Images
- The `images/` folder is **empty** — images could not be downloaded during research (see `content.md` → Photos for the reasons and for the real source URLs).
- Use the **brand logo** if it can be retrieved from the URL listed in `content.md`; otherwise leave a clearly labeled logo placeholder.
- For food/hero imagery, use tasteful, license-clean placeholder photography of Southern deli/diner fare (sandwiches, burgers, wings, fried pickles, salads) and structure the code so images are **easy to swap** when the owner provides real photos. Use descriptive `alt` text. Never present placeholder/stock photos as if they are the actual restaurant.

## Pages / sections
Single-page site with anchored sections is fine for a business this size, but use clean section components. Required:
1. **Home / Hero** — business name, the descriptive tagline from `content.md`, an appetizing hero image, prominent **Call** button (`tel:8032857777`) and **Order Online** buttons (Uber Eats + DoorDash links from `content.md`), and the address + "Open today until…" style hours snippet.
2. **Menu** — organized by the real categories in `content.md` (Specialties/Sandwiches, Baskets, Fresh Salads, Share-A-Bles, plus notes). Show item name, price, and description. Make it scannable on mobile. Include the "served with fries or tots & a drink" and "make it a wrap" notes where they apply.
3. **About** — short, warm intro built only from the real description in `content.md` (locally owned Lancaster deli/diner, fresh food, generous portions, value). Do not fabricate history or an owner bio.
4. **Reviews / Testimonials** — use the three real verbatim DoorDash quotes from `content.md` with attribution and source, plus the aggregate ratings (Facebook 94%, Uber Eats 4.5, DoorDash 4.3). Do not add fake reviews.
5. **Location + Map** — the address with an embedded Google Map (or static map + link) for `683 Hwy 9 Bypass E, Lancaster, SC 29720`, plus directions link.
6. **Hours** — the Lancaster dine-in hours table from `content.md`, with the "subject to change — please call" disclaimer.
7. **Contact / Footer** — phone (click-to-call), address, Facebook link(s), Uber Eats / DoorDash order links. No email (none was found).

Add a sticky/anchored nav and a persistent mobile "Call" / "Order" action where it makes sense.

## Design direction — professional, NOT AI-slop
- Warm, appetizing, and clearly a **local Southern deli/diner** — not a generic startup template.
- Suggested palette (confirm against the real logo before finalizing — see Brand Notes in `content.md`): warm reds + deep charcoal, cream/off-white backgrounds, a gold/mustard accent. Avoid purple gradients, glassmorphism, and generic SaaS aesthetics.
- Typography: a bold display/slab face for headings, clean readable sans for body. Real visual hierarchy, generous whitespace, large tappable buttons.
- Make it feel handcrafted and inviting: food photography front and center, honest local tone. No lorem ipsum, no filler stat counters, no fake awards.
- Performance: lazy-load images, responsive `srcset`, system/font-display-swap fonts, Lighthouse-friendly.

## Deliverables
- A working Astro + Tailwind project that builds cleanly.
- A short `README.md` explaining how to run/build and **exactly which placeholders the owner must replace** (real photos, confirmed hours, logo colors, any "Not found" fields).
