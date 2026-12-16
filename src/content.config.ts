import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_SLUGS } from './site.config';

const product = z.object({
  /** Stable id used to reference the product inside the article body. */
  id: z.string(),
  name: z.string(),
  brand: z.string(),
  /** Used only to look up the product photo in src/data/amazon-images.json. Affiliate links come from src/data/aliexpress-links.json. */
  asin: z.string().regex(/^[A-Z0-9]{10}$/, 'ASIN must be 10 uppercase letters/digits').optional(),
  /** Short award label, e.g. "Best overall". */
  award: z.string().optional(),
  bestFor: z.string(),
  /** Key specs as label/value pairs (manufacturer-stated unless noted). */
  specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  pros: z.array(z.string()).default([]),
  cons: z.array(z.string()).default([]),
  /**
   * Optional real product image URL . When empty, the card shows an original category illustration instead.
   */
  image: z.string().optional(),
  /** Alt text for `image` (defaults to the product name). */
  imageAlt: z.string().optional(),
});

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    /** Optional shorter <title> for search results (falls back to title). */
    seoTitle: z.string().optional(),
    description: z.string().max(170),
    category: z.enum(CATEGORY_SLUGS),
    /** URL segment after the category: /{category}/{slug}/ */
    slug: z.string().regex(/^[a-z0-9-]+$/),
    type: z.enum(['roundup', 'review', 'guide']).default('guide'),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().optional(),
    draft: z.boolean().default(false),
    /** Set true ONLY after the owner has personally tested the products in this article. */
    handsOnTested: z.boolean().default(false),
    verdict: z
      .object({
        summary: z.string(),
        picks: z.array(z.object({ label: z.string(), productId: z.string() })).default([]),
      })
      .optional(),
    /** Columns of the comparison table (spec labels to show). */
    compare: z.array(z.string()).optional(),
    products: z.array(product).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z.array(z.object({ title: z.string(), url: z.url() })).default([]),
    /** Private notes for the owner. Never rendered on the site. */
    ownerTodo: z.array(z.string()).default([]),
  }),
});

export const collections = { articles };
