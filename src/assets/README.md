# Images — Jay Bird's Deli & Diner (Lancaster, SC)

How the real brand assets are used, and what's still a placeholder.

## Real assets (retrieved from the brand's public ordering/listing sources)

- `logo.webp` — the official **Jay Bird's Deli & Diner** wordmark (red brush
  script over charcoal "DELI & DINER", transparent background). Used in the
  **nav**. Source: the brand's Squarespace ordering logo. *(File is a WebP; the
  research download named it `.png` but it is WebP image data.)*
- `hero-food.webp` — a real Jay Bird's photo: a ham deli wrap with a basket of
  tater tots. Used as the **hero** background and the basis for `public/og.jpg`
  (the 1200×630 social-share image). *(WebP, despite the `.jpg` download name.)*
- `storefront.jpg` — the Uber Eats storefront thumbnail (240×192). **Not used**
  on the page — it's too low-resolution to display cleanly. Kept for reference;
  replace with a real high-res storefront photo from the owner to use it.

### Facebook photos (carousel + giveaways)

Real photos from the Lancaster Facebook page, used by the homepage **carousel**
(`Carousel.astro`, keyed by basename in `site.ts` → `carousel`):

- `meals.jpg` — the full spread (cheeseburger w/ tots, fried-tot basket,
  cheesesteak w/ fries, two hand-spun milkshakes, Jay Bird's caddy)
- `sandwich2.jpg` — loaded cheesesteak hoagie · `burger.jpg` — pimento
  cheeseburger · `wings.jpg` — jumbo buffalo wings · `sandwich1.jpg` — Reuben ·
  `sandwich3.jpg` — club on Texas toast · `salad.jpg` — loaded "Sink" salad
- `freemeal.jpg` — branded "Weekly Free Meal Giveaway Winners" graphic, used by
  the **Giveaways** section (`Giveaways.astro`).

### Order-app logos (`/public`)

- `public/doordash.png`, `public/ubereats.png` — brand app icons shown inside the
  "Order on …" buttons (Menu + Visit) via the shared `.ord-logo` chip style.

The menu still uses in-palette illustrated **line icons** per category
(`Menu.astro`) because no per-dish photos are wired into the menu rows. To add
them, drop photos in `src/assets/` and reference them from `Menu.astro` / `site.ts`.

`public/favicon.svg` is an in-palette brand mark — a little bird in a red badge,
echoing the logo's "Jay Bird's" identity (not the exact logo art).

## Owner to provide (replace placeholders / upgrade quality)

- High-resolution **storefront / interior** photos.
- **Signature-dish** photos (cheesesteaks, club, wings, fried pickles, baskets,
  salads) for the menu and a gallery.
- Confirmation that the supplied **logo** is the current brand art.

Astro's `<Image>` pipeline optimizes and serves responsive `.webp` variants at
build time, so high-res originals are preferred — they're downscaled
automatically.
