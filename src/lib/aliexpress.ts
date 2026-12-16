/**
 * AliExpress product links. Every AliExpress URL on the site lives in src/data/aliexpress-links.json, keyed by the
 * product id used in the article frontmatter. Components read links only through this file.
 *
 * When the AliExpress affiliate API (App Key, App Secret, tracking ID) is available, convert the links in ONE place:
 * toAffiliateUrl() below, or by generating tracked URLs into aliexpress-links.json before the build.
 */
import data from '../data/aliexpress-links.json';

export interface AliExpressLink {
  /** Clean item URL: https://www.aliexpress.com/item/<id>.html, or null when no genuine same-model listing exists. */
  url: string | null;
  /** Seller store the listing belongs to (for the owner's records, never rendered). */
  store?: string;
  official?: boolean;
  note?: string;
  /** True for a vehicle-specific product (the reader must pick the exact vehicle on the listing). */
  vehicleSpecific?: boolean;
}

const links = (data as { products: Record<string, AliExpressLink> }).products;

/** The single hook for affiliate tracking. Today it returns the clean URL unchanged. */
export function toAffiliateUrl(url: string): string {
  return url;
}

/** Affiliate-ready URL for a product id, or undefined when the product has no AliExpress match. */
export function aliexpressUrl(productId: string): string | undefined {
  const url = links[productId]?.url;
  return url ? toAffiliateUrl(url) : undefined;
}

export function aliexpressLink(productId: string): AliExpressLink | undefined {
  return links[productId];
}
