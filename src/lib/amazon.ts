/**
 * Amazon product photos and prices, read at build time from the files written by scripts/amazon-prefetch.mjs.
 * - Photos are hotlinked from m.media-amazon.com and are never copied, cropped or covered with text.
 * - A price is returned only when it was fetched less than 24 hours ago, with its "as of" time.
 * - With no data (API down, ASIN unavailable, no credentials) everything returns undefined and the
 *   pages fall back to their illustrations.
 */
const files = import.meta.glob('../data/amazon-*.json', { eager: true, import: 'default' }) as Record<string, any>;
const imageItems: Record<string, { title?: string | null; image?: { url: string; width: number; height: number } }> =
  files['../data/amazon-images.json']?.items ?? {};
const priceItems: Record<string, { price: string; availability?: string | null; fetchedAt: string }> =
  files['../data/amazon-prices.json']?.items ?? {};

const DAY_MS = 24 * 60 * 60 * 1000;

export const AMAZON_PRICE_DISCLAIMER =
  'Product prices and availability are accurate as of the date/time indicated and are subject to change. Any price and availability information displayed on Amazon.com at the time of purchase will apply to the purchase of this product.';

export interface AmazonInfo {
  asin: string;
  title?: string | null;
  image?: { url: string; width: number; height: number };
  /** Display price, only when fresher than 24 hours. */
  price?: string;
  /** ISO time the price was fetched. */
  asOf?: string;
  /** e.g. "Nov 28, 2026, 11:41 AM UTC" */
  asOfLabel?: string;
}

export function formatAsOf(iso: string): string {
  return (
    new Date(iso).toLocaleString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'UTC',
    }) + ' UTC'
  );
}

export function amazonInfo(asin?: string): AmazonInfo | undefined {
  if (!asin) return undefined;
  const img = imageItems[asin];
  const pr = priceItems[asin];
  const fresh = pr && Date.now() - Date.parse(pr.fetchedAt) < DAY_MS && (!pr.availability || pr.availability === 'IN_STOCK');
  if (!img?.image && !fresh) return undefined;
  return {
    asin,
    title: img?.title,
    image: img?.image,
    ...(fresh ? { price: pr.price, asOf: pr.fetchedAt, asOfLabel: formatAsOf(pr.fetchedAt) } : {}),
  };
}

interface ProductLike { id: string; name: string; asin?: string }
interface ArticleLike {
  data: { category: string; products: ProductLike[]; verdict?: { picks: { productId: string }[] } };
}

/** The photo of an article's lead product: its first verdict pick, else its first product with a photo. */
function leadPhoto(a: ArticleLike): { image: NonNullable<AmazonInfo['image']>; name: string } | undefined {
  const ordered: ProductLike[] = [];
  for (const pk of a.data.verdict?.picks ?? []) {
    const p = a.data.products.find((x) => x.id === pk.productId);
    if (p) ordered.push(p);
  }
  ordered.push(...a.data.products);
  for (const p of ordered) {
    const info = amazonInfo(p.asin);
    if (info?.image) return { image: info.image, name: p.name };
  }
  return undefined;
}

/** Photo for an article card: its own lead product, else the lead product of the best guide in its category. */
export function articlePhoto(article: ArticleLike, all: ArticleLike[]) {
  return leadPhoto(article) ?? categoryPhoto(article.data.category, all);
}

/** Photo for a category: the lead product of the first article in that category that has one. */
export function categoryPhoto(category: string, all: ArticleLike[]) {
  for (const a of all) {
    if (a.data.category !== category) continue;
    const found = leadPhoto(a);
    if (found) return found;
  }
  return undefined;
}
