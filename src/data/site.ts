/**
 * Single source of truth for site copy — Jay Bird's Deli & Diner (Lancaster, SC).
 *
 * Jay Bird's is a locally owned deli + diner in Lancaster, South Carolina:
 * deli sandwiches, burgers, wings, fried seafood, fresh salads and Southern
 * comfort food at value prices. This file holds the real, public-facing content
 * researched for the build (see ../../content.md), sourced from the Lancaster
 * Facebook page, Uber Eats and DoorDash listings as of June 2026.
 *
 * IMPORTANT — this is the LANCASTER location. Address, phone and hours below are
 * Lancaster's, NOT the sister Rock Hill location. Anything that could not be
 * verified is marked `// CONFIRM` (or simply omitted) rather than invented.
 * Menu items/prices mirror the public delivery menus and can change — the UI
 * says so. Do not add menu items, prices or dish descriptions beyond content.md.
 */

export type DayKey =
  | 'monday' | 'tuesday' | 'wednesday' | 'thursday'
  | 'friday' | 'saturday' | 'sunday';

export interface HoursEntry {
  label: string;
  display: string;
  open: number | null; // minutes from midnight, null = closed
  close: number | null;
}

export interface MenuItem {
  name: string;
  desc?: string;
  /** Price string exactly as researched, e.g. "$11.00" or a "$11.00–$13.50" range. */
  price?: string;
  /** id used by lookup helpers */
  id: string;
  tag?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  blurb?: string;
  note?: string;
  items: MenuItem[];
}

export interface Review {
  quote: string;
  author: string;
  source: string;
  date: string;
}

// --- Identity ------------------------------------------------------------------
export const name = "Jay Bird's Deli & Diner";
export const shortName = "Jay Bird's";
export const longName = "Jay Bird's Deli & Diner — Lancaster, SC";
// Official slogan: Not found. This descriptive tagline is drawn from real
// descriptions in content.md — it is not presented as an official slogan.
export const heroTagline =
  'Fresh deli sandwiches, diner classics & Southern comfort food.';
export const heroSubhead =
  "Locally owned in Lancaster, SC — hand-breaded baskets, piled-high sandwiches, wings, fresh salads and Southern favorites, made fresh with generous portions and a price that won't break the bank.";

// One-line positioning used in a few places.
export const positioning =
  'A locally owned Lancaster deli & diner — fresh sandwiches, baskets, wings, salads and Southern comfort food.';

// --- Navigation ----------------------------------------------------------------
export const nav = [
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Giveaways', href: '#giveaways' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#visit' },
];

// --- Photo carousel ------------------------------------------------------------
// Real photos from the Lancaster Facebook page. `src` is the file basename in
// src/assets; Carousel.astro resolves it via import.meta.glob. Captions double
// as alt text and were written from the actual images.
export interface Slide {
  src: string;
  label: string;
  alt: string;
}
export const carousel: Slide[] = [
  { src: 'meals', label: 'The full spread', alt: "A spread of Jay Bird's favorites — a cheeseburger with tots, a basket of fried tots with dipping sauce, a loaded cheesesteak with fries, and two hand-spun milkshakes" },
  { src: 'sandwich2', label: 'Loaded cheesesteak', alt: 'A cheesesteak hoagie smothered in melted white cheese with seasoned fries and dipping sauce' },
  { src: 'burger', label: "Bird's burger", alt: 'A pimento cheeseburger with bacon, lettuce and tomato on a brioche bun, served with fries' },
  { src: 'wings', label: 'Jumbo wings', alt: 'A box of jumbo wings tossed in buffalo sauce' },
  { src: 'sandwich1', label: 'Reuben', alt: 'A grilled Reuben on marbled rye with house-cut chips and a cup of dressing' },
  { src: 'sandwich3', label: 'Club', alt: 'A toasted club on Texas toast cut into halves, with a side of onion rings' },
  { src: 'salad', label: 'The "Sink" salad', alt: 'A loaded chef-style salad with ham, turkey, bacon, egg, tomato, cucumber and croutons' },
];

// --- Contact / location --------------------------------------------------------
export const phone = '(803) 285-7777';
export const phoneTel = '+18032857777';

export const address = {
  street: '683 Hwy 9 Bypass E',
  city: 'Lancaster',
  state: 'SC',
  zip: '29720',
};
export const addressOneLine = `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
// Also written as "683 SC-9 Bypass, Lancaster, SC 29720".
export const areaServed = ['Lancaster', 'Lancaster County', 'Indian Land', 'Kershaw'];

// CONFIRM exact pin — approximate coordinates for 683 Hwy 9 Bypass E, Lancaster.
// The map embed keys off the full street address, so the pin is accurate
// regardless of these numbers.
export const geo = { lat: 34.7458, lng: -80.7548 };

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${name}, ${addressOneLine}`,
)}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  addressOneLine,
)}`;
// Keyless Google Maps embed (the &output=embed form needs no API key).
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  addressOneLine,
)}&z=15&output=embed`;
// Apple Maps place link found for the Lancaster location.
export const appleMapsUrl = 'https://maps.apple.com/place?place-id=IFA267235CA6CC761';

// --- External links ------------------------------------------------------------
// No website (this is the new build) and no email were found. Ordering is handled
// by the two delivery platforms below; both are the real Lancaster store links.
export const links = {
  uberEats: 'https://www.ubereats.com/store/jay-birds-deli-and-diner/wEkDaUClXzWzHB5Xe-tOqg',
  doordash: 'https://www.doordash.com/store/jay-birds-deli-and-diner-31536055/',
  facebook: 'https://www.facebook.com/p/Jay-Birds-Deli-Diner-Lancaster-SC-61563322366916/',
  facebookAlt: 'https://www.facebook.com/JayBirdsLancaster/',
};

// Order platforms, with brand logos (in /public). Reused by every "order" button.
export interface OrderPlatform {
  name: string;
  href: string;
  logo: string; // path under /public
}
export const orderPlatforms: OrderPlatform[] = [
  { name: 'DoorDash', href: links.doordash, logo: '/doordash.png' },
  { name: 'Uber Eats', href: links.uberEats, logo: '/ubereats.png' },
];

// --- Hours ---------------------------------------------------------------------
// Most consistently reported DINE-IN hours across listings. Delivery-app windows
// are narrower (kitchen cutoff) — these are the dining-room hours. CONFIRM with
// the owner before launch; the UI shows a "subject to change — please call" note.
export const hours: Record<DayKey, HoursEntry> = {
  monday: { label: 'Monday', display: '11:00 AM – 9:00 PM', open: 660, close: 1260 },
  tuesday: { label: 'Tuesday', display: '11:00 AM – 9:00 PM', open: 660, close: 1260 },
  wednesday: { label: 'Wednesday', display: '11:00 AM – 9:00 PM', open: 660, close: 1260 },
  thursday: { label: 'Thursday', display: '11:00 AM – 9:00 PM', open: 660, close: 1260 },
  friday: { label: 'Friday', display: '11:00 AM – 10:00 PM', open: 660, close: 1320 },
  saturday: { label: 'Saturday', display: '11:00 AM – 10:00 PM', open: 660, close: 1320 },
  sunday: { label: 'Sunday', display: '11:00 AM – 9:00 PM', open: 660, close: 1260 },
};

export const hoursOrder: DayKey[] = [
  'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday',
];

// Mirror of `hours` for the client-side open/closed widget (day index 0 = Sunday).
export const hoursByDayIndex: Record<number, [number, number] | null> = {
  0: [660, 1260], // Sun
  1: [660, 1260], // Mon
  2: [660, 1260], // Tue
  3: [660, 1260], // Wed
  4: [660, 1260], // Thu
  5: [660, 1320], // Fri
  6: [660, 1320], // Sat
};

export const hoursDisclaimer =
  'Hours are subject to change — please call (803) 285-7777 to confirm, especially on holidays.';

export const openingHoursSpec = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Sunday'],
    opens: '11:00',
    closes: '21:00',
  },
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Friday', 'Saturday'],
    opens: '11:00',
    closes: '22:00',
  },
];

// --- Hero trust badges ---------------------------------------------------------
export const heroBadges = [
  'Deli · Diner · Southern',
  'Dine-in & takeout',
  'Order online',
  'Lancaster, SC',
];

// --- About ---------------------------------------------------------------------
// Built only from the real description in content.md. No fabricated history,
// owner bio or founding year (the Lancaster Facebook page was created in 2024,
// but the open date itself is Not found, so it is not stated as fact).
export const about = {
  eyebrow: 'About us',
  title: 'A Lancaster deli & diner,',
  titleAccent: 'made fresh and piled high.',
  paragraphs: [
    "Jay Bird's Deli & Diner is a locally owned deli and diner right here in Lancaster, South Carolina. We do the diner favorites you grew up on — deli sandwiches, burgers, chicken tenders, wings, fried seafood, fresh salads and Southern comfort-food classics.",
    "Our kitchen is known for fresh, flavorful sandwiches, crispy hand-breaded baskets and generous portions at a price that's easy on the wallet — most baskets and specialties come with fries or tots and a drink. Come grab a seat, or order online for pickup or delivery.",
  ],
  // Real value props pulled from the description — not invented awards or stats.
  values: [
    { label: 'Made fresh', detail: 'Sandwiches & baskets made to order, hand-breaded in house.' },
    { label: 'Piled high', detail: 'Generous, fill-you-up portions — you get your money’s worth.' },
    { label: 'Locally owned', detail: 'A neighborhood Lancaster deli & diner, not a chain.' },
    { label: 'Easy value', detail: 'Most baskets & specialties come with fries or tots and a drink.' },
  ],
};

// --- Menu ----------------------------------------------------------------------
export const menuIntro =
  "Diner favorites, deli sandwiches and Southern comfort food. Most Baskets and Specialties are served with fries or tots and a soda or tea — and you can make any burger, cheesesteak or dipper a wrap. Prices below are representative and subject to change; order online or call to confirm.";

export const menuServedWithNote =
  'Served with fries or tots & a soda or tea.';
export const menuWrapNote =
  'Make any burger, cheesesteak or dipper a wrap.';

export const menu: MenuCategory[] = [
  {
    id: 'shareables',
    title: 'Share-A-Bles',
    blurb: 'Start it off right — appetizers made for the table.',
    items: [
      { id: 'sh-cheeseballs', name: 'Cheese Balls', desc: 'Crispy balls filled with melted cheese.', price: '$6.00' },
      { id: 'sh-buffaloshrimp', name: 'Buffalo Shrimp', desc: 'Breaded calabash shrimp tossed in buffalo sauce with ranch.', price: '$6.00' },
      { id: 'sh-loadedfries', name: 'Loaded Fries / Tots', desc: 'Bacon, chili, cheese and jalapeños over a pile of taters.', price: '$6.00' },
      { id: 'sh-bbqfries', name: 'BBQ, Bacon, Ranch Fries', desc: 'Crispy fries with BBQ sauce, crispy bacon and a drizzle of ranch.', price: '$5.00' },
      { id: 'sh-friedpickles', name: 'Fried Pickles', desc: 'Crispy dill pickle slices with a tangy dipping sauce.', price: '$5.00' },
      { id: 'sh-onionrings', name: 'Onion Rings', desc: 'Crispy battered onion slices.', price: '$5.00' },
    ],
  },
  {
    id: 'specialties',
    title: 'Specialties & Sandwiches',
    blurb: 'Piled-high deli sandwiches, cheesesteaks and burgers.',
    note: 'Served with fries or tots & a soda or tea. Make any burger, cheesesteak or dipper a wrap.',
    items: [
      { id: 'sp-cheesesteaks', name: 'Cheesesteaks', price: '$11.00–$13.50', tag: 'Most-liked' },
      { id: 'sp-club', name: 'Club', desc: 'Double-decker with ham, turkey or both; mayo, lettuce, tomato and bacon.', price: '$11.00–$13.49' },
      { id: 'sp-cbr', name: 'Chicken Bacon Ranch', desc: 'Shaved chicken grilled in ranch, topped with bacon and choice of American, provolone, jack or Swiss.', price: '$11.00–$13.50' },
      { id: 'sp-pattymelt', name: 'Patty Melt Burger', desc: 'Burger on Texas toast with pickles and special sauce.', price: '$11.00' },
      { id: 'sp-reuben', name: 'Reuben', price: '$10.00' },
      { id: 'sp-poboy', name: "Po' Boy", desc: 'Fried calabash shrimp with lettuce, tomato and sauce.', price: '$10.50' },
      { id: 'sp-pimento', name: 'Pimento Cheeseburger', price: '$11.50' },
      { id: 'sp-birdsburger', name: "Bird's Burger", desc: 'Juicy burger patty with fresh toppings.', price: '$10.50–$12.99' },
      { id: 'sp-dippers', name: 'Deli Dippers', price: '$10.50' },
      { id: 'sp-quesadillas', name: 'Quesadillas', price: '$10.50' },
      { id: 'sp-blt', name: 'BLT', price: '$9.00' },
      { id: 'sp-chickensandwich', name: 'Chicken Sandwich', price: '$9.00' },
    ],
  },
  {
    id: 'baskets',
    title: 'Baskets',
    blurb: 'Hand-breaded, fried-to-order plates.',
    note: 'Served with fries or tots & a soda or tea.',
    items: [
      { id: 'bk-tenders', name: 'Chicken Tenders', desc: 'Four or six tenders, fried or grilled.', price: '$10.00–$12.49' },
      { id: 'bk-wings', name: 'Jumbo Wings', desc: 'Buffalo, hot, teriyaki or BBQ.', price: '$11.00' },
      { id: 'bk-hamburgersteak', name: 'Hamburger Steak', desc: '½ lb fresh ground beef with mushrooms, onions and peppers, topped with gravy and choice of cheese.', price: '$11.25' },
      { id: 'bk-calabash', name: 'Calabash Shrimp', desc: 'Hand-breaded and deep-fried.', price: '$11.25' },
      { id: 'bk-hotdogs', name: 'Hotdogs', desc: 'One or two dogs covered with mustard, onions, chili and slaw.', price: '$6.50–$8.99' },
    ],
  },
  {
    id: 'salads',
    title: 'Fresh Salads',
    blurb: 'Crisp, loaded and made fresh.',
    items: [
      { id: 'sa-grilled', name: 'Grilled Chicken Salad', desc: 'Lettuce, tomatoes, cucumbers, cheese, croutons, egg, bacon and grilled chicken.', price: '$10.50' },
      { id: 'sa-fried', name: 'Fried Chicken Salad', desc: 'Same as above with fried chicken.', price: '$10.50' },
      { id: 'sa-sink', name: 'The "Sink" Salad', desc: 'Lettuce, tomatoes, cucumbers, eggs, cheese, croutons, bacon, ham and turkey.', price: '$10.99' },
      { id: 'sa-house', name: 'Large House Salad', desc: 'Lettuce, tomatoes, cucumbers, cheese and croutons.', price: '$6.50' },
    ],
  },
];

export const menuPriceNote =
  'Menu and prices are representative, reflect the Uber Eats / DoorDash listings, and are subject to change. Delivery-app prices can run slightly higher than in-store.';

// Flat name lookup (id -> name) — kept available for any future order UI.
export const menuNameById: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const cat of menu) for (const item of cat.items) map[item.id] = item.name;
  return map;
})();

// --- Reviews / testimonials ----------------------------------------------------
// Aggregate ratings + three REAL verbatim DoorDash quotes (content.md). Do not
// add reviews; keep attribution and source on each.
export const ratings = [
  { platform: 'Facebook', value: '94%', detail: 'recommend · 12 reviews' },
  { platform: 'Uber Eats', value: '4.5★', detail: '48 ratings' },
  { platform: 'DoorDash', value: '4.3★', detail: '500+ ratings' },
];

export const reviewsIntro =
  'What folks in Lancaster are saying. These are real, verbatim customer reviews from DoorDash — kept word-for-word, with attribution.';

export const reviews: Review[] = [
  {
    quote:
      'Absolutely everything was Amazing. I picked Jumbo Wings plate and a Club plate and Amazing tea as well… delivered just the way I asked & ordered to perfection. Will be ordering more often…',
    author: 'Aquafina C.',
    source: 'DoorDash',
    date: '3/29/25',
  },
  {
    quote:
      'I’m updating my review as we gave Jay Birds a second try today. Hamburger Steak was just as good as the first time. Jumbo Wings were cooked to perfection… Fried Pickles were even better than the first time. They were crispy… 100% better this time. Will for sure order again.',
    author: 'Rachael R.',
    source: 'DoorDash',
    date: '9/8/25',
  },
  {
    quote:
      'Sandwich was just like what I get when I go home to PA! I requested marinara sauce added on top and peppers in oil… I appreciate having my requests fulfilled. I will definitely order from Jaybird’s again!',
    author: 'Donna D.',
    source: 'DoorDash',
    date: '2/11/25',
  },
];

// --- Giveaways -----------------------------------------------------------------
// Jay Bird's runs a weekly FREE MEAL giveaway, announced on the Lancaster
// Facebook page. Winners below are taken verbatim from real winner-announcement
// posts; dates are as posted (no year was given, so shown month/day). The owner
// updates `giveawayWeeks` each week — or points people to Facebook to enter.
export interface GiveawayWeek {
  date: string;
  winners: string[];
}
export const giveaways = {
  eyebrow: 'Every week',
  title: 'Free meal giveaways',
  intro:
    "We love giving back to Lancaster. Every week we give away FREE meals to customers — follow Jay Bird's on Facebook to enter and watch for the winners. If you see your name, stop by and redeem your free meal!",
  graphicAlt:
    "Jay Bird's Deli & Diner 'Weekly Free Meal Giveaway Winners' graphic — a hand holding a loaded club sandwich",
  facebookCta: 'Follow on Facebook to enter',
};
export const giveawayWeeks: GiveawayWeek[] = [
  {
    date: 'Apr 27',
    winners: [
      'Harley Palafox', 'Christel Lynn', 'Wendy Sims', 'Oceania Walker',
      'Mindy Phillips Davis', 'Angie Steele Boone', 'Jason Bolick',
      'Kristina Gee Brandon', 'Cathy Hunter Moore', 'Lisa Hayes',
    ],
  },
  {
    date: 'Apr 10',
    winners: [
      'Chelsea Hinson', 'Deziree Shields', 'Logan Taylor Clack',
      'Crystal Mae Norton', 'Jennifer Horne', 'Tiffany Carter',
      'Tiearra Bangles Hicks', 'Sharita Anthony', 'Brittany Funderburk',
      'Stuart Parsons',
    ],
  },
  {
    date: 'Mar 2',
    winners: [
      'Marjorie Eget', 'Shianne Nicole Hinson', 'DAsiaha Staley',
      'Heather M. Dawley', 'Brian-Laurie Blackmon', 'Carlean Humphries Taylor',
      'Pamela Williams', 'Tina Roberts Wallace', 'Delynn Tarlton Wyant',
      'Wendy M Jenkins', 'Amber Perkins', 'Stephanie Goins Harrop',
      'Lamyah Tompkins', 'Brandon Gardner', 'Stephanie Herchek Laswell',
    ],
  },
];

// --- SEO -----------------------------------------------------------------------
export const seo = {
  title: "Jay Bird's Deli & Diner | Sandwiches, Burgers & Wings in Lancaster, SC",
  description:
    "Jay Bird's Deli & Diner — a locally owned deli & diner in Lancaster, SC. Fresh deli sandwiches, cheesesteaks, burgers, hand-breaded baskets, jumbo wings, fried seafood and fresh salads at value prices. Dine in, take out, or order online on Uber Eats & DoorDash.",
  priceRange: '$$',
  cuisine: ['Deli', 'American', 'Southern'],
};

// DoorDash carries the largest public sample (500+ ratings), so its score backs
// the structured-data aggregateRating; the individual reviews above are also
// DoorDash. Other platform scores are shown on-page for transparency.
export const aggregateRating = { value: '4.3', count: 500, source: 'DoorDash' };
