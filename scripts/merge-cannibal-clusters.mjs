#!/usr/bin/env node
/**
 * Consolidates near-duplicate (cannibalizing) posts into one canonical "keeper" per topic.
 * - Deletes merged posts from content/posts and content/index.json
 * - Appends unique FAQs from merged posts into the keeper (max 8)
 * - Adds permanent 301s (old URL -> keeper) to vercel.json and re-points existing
 *   redirects whose destination was a merged slug (prevents redirect chains)
 * - Rewrites internal links in every post that point to merged slugs
 * Idempotent: safe to re-run.
 */
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const POSTS = path.join(ROOT, 'content', 'posts');
const INDEX = path.join(ROOT, 'content', 'index.json');
const VERCEL = path.join(ROOT, 'vercel.json');
const LOG = path.join(ROOT, 'content', 'merged-slugs.json');

// keeper slug -> slugs merged into it
const CLUSTERS = {
  'minoxidil-and-hair-shedding-phase': ['minoxidil-shedding-phase', 'does-minoxidil-cause-hair-shedding'],
  'how-to-apply-minoxidil': [
    'how-to-use-minoxidil', 'best-way-to-use-minoxidil', 'minoxidil-routine', 'minoxidil-daily-routine',
    'minoxidil-daily-use', 'can-you-wash-face-or-workout-after-applying-minoxidil',
  ],
  'how-often-to-apply-minoxidil': ['minoxidil-usage-frequency', 'i-apply-minoxidil-twice-a-day'],
  'best-minoxidil-foam': ['best-minoxidil-foam-review', 'minoxidil-foam-review', 'top-minoxidil-foam-review'],
  'best-minoxidil-for-women': ['top-minoxidil-for-women-reviews', 'comparison-and-review-of-minoxidil-for-women-reviews'],
  'minoxidil-eyebrow-regrowth-women': ['minoxidil-for-womens-eyebrows'],
  'minoxidil-foam-vs-liquid': [
    'cream-based-minoxidil-vs-liquid-and-foam-complete-comparison',
    'cream-gel-minoxidil-vs-us-liquid-and-foam-brands-global-review',
    'you-minox-cream-review-why-users-switch-from-liquid',
  ],
  'what-happens-when-you-stop-minoxidil': ['what-happens-after-stopping-minoxidil'],
  'minoxidil-absorption-in-scalp': ['why-minoxidil-absorption-in-scalp'],
  'real-life-results-from-minoxidil-before-and-after': ['real-results-with-minoxidil', 'minoxidil-results-review', 'minoxidil-results'],
  'minoxidil-vs-derma-roller': ['derma-roller-microneedling-and-minoxidil-routine-wait-times'],
  'rogaine-vs-generic-minoxidil': ['international-minoxidil-standards-fda-otc-vs-latin-american-dermo-cosmetics'],
  'minoxidil-and-dry-skin': ['how-to-stop-minoxidil-scalp-and-beard-flaking-dryness'],
  'hair-care-routine-with-minoxidil-for-women': ['gentle-minoxidil-routine-for-women-with-sensitive-scalps'],
  'stopping-minoxidil-beard': ['are-minoxidil-beard-gains-permanent-how-to-transition-off'],
  'beard-care-routine': [
    'barbershop-beard-trimming-guide-while-using-minoxidil',
    'post-shave-and-razor-lineup-skincare-routine-for-minoxidil-users',
  ],
  'how-to-fill-patchy-beard-with-cream-minoxidil-timeline': ['how-to-fix-patchy-cheeks-with-minoxidil-and-strategic-barber-styling'],
};
// keepers being fully rewritten elsewhere: don't append FAQs to them
const REWRITTEN = new Set([
  'minoxidil-foam-vs-liquid', 'rogaine-vs-generic-minoxidil', 'how-to-fill-patchy-beard-with-cream-minoxidil-timeline',
]);

const index = JSON.parse(fs.readFileSync(INDEX, 'utf8'));
const vercel = JSON.parse(fs.readFileSync(VERCEL, 'utf8'));
const log = fs.existsSync(LOG) ? JSON.parse(fs.readFileSync(LOG, 'utf8')) : {};
const bySlug = new Map(index.map((p) => [p.slug, p]));

// slug -> { from: '/cat/old/', to: '/cat/keeper/' }
const moves = new Map(Object.entries(log));
for (const [keeper, olds] of Object.entries(CLUSTERS)) {
  const k = bySlug.get(keeper);
  if (!k) throw new Error(`Keeper missing: ${keeper}`);
  const keeperPath = path.join(POSTS, `${keeper}.json`);
  const kPost = JSON.parse(fs.readFileSync(keeperPath, 'utf8'));
  const seenQ = new Set((kPost.faqs || []).map((f) => f.question.toLowerCase().trim()));
  for (const old of olds) {
    const o = bySlug.get(old);
    if (!o) {
      if (!moves.has(old)) console.warn(`  skip (not found, not logged): ${old}`);
      continue;
    }
    const oPath = path.join(POSTS, `${old}.json`);
    if (fs.existsSync(oPath) && !REWRITTEN.has(keeper)) {
      const oPost = JSON.parse(fs.readFileSync(oPath, 'utf8'));
      for (const f of oPost.faqs || []) {
        const q = f.question.toLowerCase().trim();
        if (!seenQ.has(q) && (kPost.faqs || []).length < 8) {
          kPost.faqs = [...(kPost.faqs || []), f];
          seenQ.add(q);
        }
      }
    }
    if (fs.existsSync(oPath)) fs.unlinkSync(oPath);
    // carry over historical GSC signal to keeper for prioritisation
    k.gscImpressions = (k.gscImpressions || 0) + (o.gscImpressions || 0);
    k.gscClicks = (k.gscClicks || 0) + (o.gscClicks || 0);
    moves.set(old, { from: `/${o.category}/${old}/`, to: `/${k.category}/${keeper}/` });
    bySlug.delete(old);
  }
  if (!REWRITTEN.has(keeper)) {
    kPost.gscImpressions = k.gscImpressions;
    kPost.gscClicks = k.gscClicks;
    fs.writeFileSync(keeperPath, JSON.stringify(kPost, null, 2) + '\n');
  }
}

const newIndex = index.filter((p) => bySlug.has(p.slug));
fs.writeFileSync(INDEX, JSON.stringify(newIndex, null, 2) + '\n');
fs.writeFileSync(LOG, JSON.stringify(Object.fromEntries(moves), null, 2) + '\n');

// Redirects: re-point existing rules to final keeper, then add new rules
const destMap = new Map([...moves.values()].map((m) => [m.from, m.to]));
let repointed = 0;
for (const r of vercel.redirects) {
  const d = r.destination.endsWith('/') ? r.destination : `${r.destination}/`;
  if (destMap.has(d)) {
    r.destination = destMap.get(d);
    repointed++;
  }
}
const existing = new Set(vercel.redirects.map((r) => r.source));
let added = 0;
for (const { from, to } of moves.values()) {
  for (const src of [from, from.replace(/\/$/, '')]) {
    if (!existing.has(src)) {
      vercel.redirects.push({ source: src, destination: to, permanent: true });
      existing.add(src);
      added++;
    }
  }
}
fs.writeFileSync(VERCEL, JSON.stringify(vercel, null, 2) + '\n');

// Rewrite internal links in all remaining posts
let linkFixes = 0;
const skip = new Set((process.env.SKIP_LINK_REWRITE || '').split(',').filter(Boolean).map((s) => `${s}.json`));
for (const f of fs.readdirSync(POSTS).filter((x) => x.endsWith('.json') && !skip.has(x))) {
  const p = path.join(POSTS, f);
  let raw = fs.readFileSync(p, 'utf8');
  const before = raw;
  for (const { from, to } of moves.values()) {
    raw = raw.split(`href=\\"${from}\\"`).join(`href=\\"${to}\\"`);
    raw = raw.split(`href=\\"https://minoxidil-usa.com${from}\\"`).join(`href=\\"${to}\\"`);
  }
  if (raw !== before) {
    fs.writeFileSync(p, raw);
    linkFixes++;
  }
}

// Update category counts
const catsPath = path.join(ROOT, 'content', 'categories.json');
const cats = JSON.parse(fs.readFileSync(catsPath, 'utf8'));
for (const c of cats) c.count = newIndex.filter((p) => p.category === c.slug).length;
fs.writeFileSync(catsPath, JSON.stringify(cats, null, 2) + '\n');

console.log(`posts: ${index.length} -> ${newIndex.length}; merged total ${moves.size}; redirects added ${added}, repointed ${repointed}; posts with link fixes ${linkFixes}`);
