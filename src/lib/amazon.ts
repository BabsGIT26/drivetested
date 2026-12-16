/**
 * Product photos, read at build time from src/data/amazon-images.json (written by scripts/amazon-prefetch.mjs).
 * - Photos are hotlinked from m.media-amazon.com and are never copied, cropped or covered with text.
 * - Prices are never shown. With no photo data everything returns undefined and the
 *   pages fall back to their illustrations.
 */
const files = import.meta.glob('../data/amazon-images.json', { eager: true, import: 'default' }) as Record<string, any>;
const imageItems: Record<string, { title?: string | null; image?: { url: string; width: number; height: number } }> =
  files['../data/amazon-images.json']?.items ?? {};

export interface AmazonInfo {
  asin: string;
  title?: string | null;
  image?: { url: string; width: number; height: number };
}

export function amazonInfo(asin?: string): AmazonInfo | undefined {
  if (!asin) return undefined;
  const img = imageItems[asin];
  if (!img?.image) return undefined;
  return { asin, title: img.title, image: img.image };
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
