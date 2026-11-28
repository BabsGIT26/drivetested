// Runs before `astro build` (npm "prebuild").
//
// 1. Finds every ASIN used on the site (article frontmatter and components).
// 2. If the Creators API credentials are set, fetches them in batches of 10, about 1 request/second.
// 3. Writes two files that the pages read at build time:
//    - src/data/amazon-images.json  (committed) photo URL + title per ASIN. Photos are hotlinked from
//      m.media-amazon.com, never copied. Entries are kept when the API fails, so photos survive an outage.
//    - src/data/amazon-prices.json  (git-ignored) price + availability + fetch time. Pages show a price
//      only when it was fetched less than 24 hours before the build, and the browser hides it after 24h.
// It never fails the build: with no credentials or any API problem, pages fall back to the illustrations.
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { getItems, hasCredentials } from './amazon-core.mjs';

const ROOT = process.cwd();
const IMAGES_FILE = join(ROOT, 'src/data/amazon-images.json');
const PRICES_FILE = join(ROOT, 'src/data/amazon-prices.json');
const ASIN_RE = /\basin\s*[:=]\s*["']?([A-Z0-9]{10})\b/g;

function walk(dir, out = []) {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(mdx?|astro|ts|mjs)$/.test(name)) out.push(p);
  }
  return out;
}

function collectAsins() {
  const seen = new Set();
  for (const file of walk(join(ROOT, 'src'))) {
    for (const m of readFileSync(file, 'utf8').matchAll(ASIN_RE)) seen.add(m[1]);
  }
  return [...seen].sort();
}

function readJson(file, fallback) {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJson(file, data) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}

async function main() {
  const asins = collectAsins();
  console.log(`[amazon] ${asins.length} ASINs found`);
  if (!existsSync(IMAGES_FILE)) writeJson(IMAGES_FILE, { items: {} });
  if (!hasCredentials()) {
    console.log('[amazon] Creators API credentials not set; using the saved photos and showing no prices.');
    return;
  }
  const images = readJson(IMAGES_FILE, { items: {} });
  images.items ||= {};
  const prices = { generatedAt: new Date().toISOString(), items: {}, missing: [] };
  let ok = 0;
  let failedBatches = 0;
  for (let i = 0; i < asins.length; i += 10) {
    const batch = asins.slice(i, i + 10);
    try {
      const items = await getItems(batch);
      const fetchedAt = new Date().toISOString();
      for (const asin of batch) {
        const it = items[asin];
        if (!it) {
          prices.missing.push(asin);
          continue;
        }
        ok++;
        if (it.image) images.items[asin] = { title: it.title, image: it.image };
        if (it.price) prices.items[asin] = { price: it.price, availability: it.availability, fetchedAt };
      }
    } catch (err) {
      failedBatches++;
      console.log(`[amazon] batch ${i / 10 + 1} failed: ${err.message}`);
    }
  }
  const sorted = Object.fromEntries(Object.entries(images.items).sort(([a], [b]) => a.localeCompare(b)));
  writeJson(IMAGES_FILE, { items: sorted });
  if (failedBatches === 0) writeJson(PRICES_FILE, prices);
  else console.log('[amazon] some batches failed; prices skipped so no stale price can show.');
  console.log(`[amazon] fetched ${ok}/${asins.length} items; missing or unavailable: ${prices.missing.join(', ') || 'none'}`);
}

main().catch((err) => {
  console.log(`[amazon] prefetch skipped: ${err?.message || err}`);
});
