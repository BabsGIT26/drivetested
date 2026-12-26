/**
 * DriveTested.com: central site settings.
 * AliExpress product links live in src/data/aliexpress-links.json (read through src/lib/aliexpress.ts).
 */

export const SITE = {
  name: 'DriveTested',
  /** Canonical origin. Must match the PRIMARY domain you set in Vercel (www recommended by Vercel). */
  url: 'https://www.drivetested.com',
  tagline: 'Car gear research, clearly explained',
  description:
    'Research-based buying guides for car accessories and car tech: tire inflators, jump starters, dash cams, OBD2 scanners, wireless CarPlay screens and more.',
  locale: 'en_US',
  /** TODO OWNER: set up this mailbox (e.g. Namecheap Private Email or email forwarding) or change it. */
  contactEmail: 'hello@drivetested.com',
  /** Name readers see as author / editor (the site's editorial team, no personal name). */
  author: 'DriveTested Editorial Team',
  ogImage: '/og-default.png',
  twitter: '', // optional, e.g. '@drivetested'
};

export const CATEGORIES = [
  {
    slug: 'jump-starters',
    /** Decorative brand color for tiles, banners and illustrations (not used for text). */
    color: '#f59e0b',
    name: 'Jump Starters',
    description: 'Portable lithium and lead-acid jump starters, including models with built-in air compressors.',
  },
  {
    slug: 'tire-inflators',
    /** Decorative brand color for tiles, banners and illustrations (not used for text). */
    color: '#0d9488',
    name: 'Tire Inflators',
    description: 'Cordless and 12V tire inflators and portable air compressors for cars, trucks and bikes.',
  },
  {
    slug: 'dash-cams',
    /** Decorative brand color for tiles, banners and illustrations (not used for text). */
    color: '#2563eb',
    name: 'Dash Cams',
    description: 'Front, front-and-rear and cabin dash cams: video quality, parking mode and what actually matters.',
  },
  {
    slug: 'floor-mats',
    /** Decorative brand color for tiles, banners and illustrations (not used for text). */
    color: '#6366f1',
    name: 'Floor Mats',
    description: 'All-weather and custom-fit floor liners, and how to find mats that really fit your vehicle.',
  },
  {
    slug: 'seat-covers',
    /** Decorative brand color for tiles, banners and illustrations (not used for text). */
    color: '#db2777',
    name: 'Seat Covers',
    description: 'Seat covers and protectors for kids, pets, work and daily driving.',
  },
  {
    slug: 'detailing',
    /** Decorative brand color for tiles, banners and illustrations (not used for text). */
    color: '#0891b2',
    name: 'Detailing',
    description: 'Washing, drying, interior cleaning and paint-care gear for at-home detailing.',
  },
  {
    slug: 'organization',
    /** Decorative brand color for tiles, banners and illustrations (not used for text). */
    color: '#16a34a',
    name: 'Organization',
    description: 'Trunk organizers, seat-back storage and roadside kits that keep a car tidy and ready.',
  },
  {
    slug: 'obd2-scanners',
    color: '#dc2626',
    name: 'OBD2 Scanners',
    description: 'Bi-directional OBD2 diagnostic scanners and code readers: full-system coverage, service resets, CAN FD and DoIP support.',
  },
  {
    slug: 'carplay',
    color: '#0ea5e9',
    name: 'CarPlay & Android Auto',
    description: 'Portable wireless CarPlay and Android Auto screens and AI boxes that add smartphone apps to older cars.',
  },
  {
    slug: 'vehicle-guides',
    /** Decorative brand color for tiles, banners and illustrations (not used for text). */
    color: '#7c3aed',
    name: 'Vehicle Guides',
    description: 'Accessory guides for specific vehicles and plain-English car-care explainers.',
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];
export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}