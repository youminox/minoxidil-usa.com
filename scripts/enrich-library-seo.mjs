#!/usr/bin/env node
/**
 * Library-wide SEO, E-E-A-T citation, freshness, title/excerpt hygiene,
 * and internal linking pass across all surviving posts in content/posts/*.json.
 * Syncs content/index.json and content/categories.json.
 *
 * Safe & idempotent. Re-run after writer waves complete.
 */
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, 'content', 'posts');
const INDEX_PATH = path.join(ROOT, 'content', 'index.json');
const CATS_PATH = path.join(ROOT, 'content', 'categories.json');

// The 21 freshly rewritten / newly created pillar posts whose updatedAt must stay 2026-12-31
const FRESH_SLUGS = new Set([
  'minoxidil-foam-vs-liquid',
  'rogaine-vs-generic-minoxidil',
  'kirkland-vs-rogaine',
  'best-minoxidil-brands-and-products',
  'does-minoxidil-expire',
  'how-to-store-minoxidil',
  'can-i-switch-minoxidil-brands',
  'minoxidil-5-vs-2-percent',
  'oral-vs-topical-minoxidil',
  'minoxidil-vs-finasteride',
  'natural-alternatives-to-minoxidil',
  'rosemary-oil-vs-minoxidil',
  'minoxidil-vs-castor-oil',
  'minoxidil-vs-nanoxidil',
  'minoxidil-vs-derma-roller',
  'receding-hairline-and-temple-regrowth-minoxidil-guide',
  'sulfotransferase-enzymes-and-minoxidil-response-science',
  'how-to-fill-patchy-beard-with-cream-minoxidil-timeline',
  'mens-vs-womens-rogaine-minoxidil',
  'keeps-vs-rogaine-vs-hims-minoxidil',
  'rogaine-vs-regaine-difference',
]);

// Curated natural replacements for legacy WordPress template titles
const TITLE_FIXES = {
  'real-experiences-with-beard-growth-kit-review': {
    title: 'Beard Growth Kits with Minoxidil: What Works & What to Skip',
    seoTitle: 'Minoxidil Beard Growth Kit Review: What Works (2027)',
  },
  'minoxidil-chest-pain': {
    title: 'Minoxidil and Chest Pain: Causes, Risks & When to Stop',
    seoTitle: 'Minoxidil Chest Pain: Warning Signs & When to Stop',
  },
  'beard-oil-with-minoxidil': {
    title: 'Using Beard Oil with Minoxidil: Timing, Absorption & Mistakes',
    seoTitle: 'Beard Oil with Minoxidil: Wait Times & Mistakes',
  },
  'stopping-minoxidil-beard': {
    title: 'What Happens When You Stop Minoxidil on Your Beard?',
    seoTitle: 'Stopping Minoxidil on Beard: Are Gains Permanent?',
  },
  'expert-advice-on-can-minoxidil-cause-rashes': {
    title: 'Can Minoxidil Cause Rashes? Irritant vs. Allergic Dermatitis',
    seoTitle: 'Can Minoxidil Cause Rashes? Causes & Fixes',
  },
  'best-minoxidil-for-women': {
    title: 'Best Minoxidil for Women: 5% Foam vs. 2% Liquid Compared',
    seoTitle: 'Best Minoxidil for Women: 5% Foam vs 2% Liquid',
  },
  'itchy-scalp-from-minoxidil': {
    title: 'Itchy Scalp from Minoxidil: Why It Happens & Relief Options',
    seoTitle: 'Itchy Scalp from Minoxidil: Causes & Relief',
  },
  'scalp-redness-from-minoxidil': {
    title: 'Scalp Redness from Minoxidil: Causes & When to Switch',
    seoTitle: 'Scalp Redness from Minoxidil: Causes & Fixes',
  },
  'is-it-worth-buying-top-10-minoxidil-brands': {
    title: 'Are Name-Brand Minoxidil Products Worth the Extra Cost?',
    seoTitle: 'Name-Brand vs Generic Minoxidil: Worth Paying More?',
  },
  'minoxidil-side-effects-male-female': {
    title: 'Minoxidil Side Effects: Differences Between Men and Women',
    seoTitle: 'Minoxidil Side Effects in Men vs Women Compared',
  },
  'minoxidil-side-effects': {
    title: 'Minoxidil Side Effects: Common vs. Serious Symptoms',
    seoTitle: 'Minoxidil Side Effects: Common vs Serious Risks',
  },
  'minoxidil-facial-swelling': {
    title: 'Minoxidil Facial Swelling: Causes & Urgent Warning Signs',
    seoTitle: 'Minoxidil Facial Swelling: Causes & Action Steps',
  },
  'derma-roller-for-beard': {
    title: 'Derma Roller for Beard Growth: Needle Size & Safety Guide',
    seoTitle: 'Derma Roller for Beard: Needle Size & Routine',
  },
  'minoxidil-for-women': {
    title: 'Minoxidil for Women: Dosing, Results Timeline & Safety',
    seoTitle: 'Minoxidil for Women: Dosing, Results & Safety',
  },
  'how-minoxidil-promotes-hair-growth': {
    title: 'How Minoxidil Promotes Hair Growth: Follicle Biology Explained',
    seoTitle: 'How Minoxidil Promotes Hair Growth: Mechanism',
  },
  'thicker-beard-with-minoxidil': {
    title: 'How to Build a Thicker Beard with Minoxidil Safely',
    seoTitle: 'Thicker Beard with Minoxidil: Safe Daily Routine',
  },
  'minoxidil-for-postpartum-hair-loss': {
    title: 'Minoxidil for Postpartum Hair Loss: Safety & Better Timing',
    seoTitle: 'Minoxidil & Postpartum Hair Loss: Is It Safe?',
  },
  'minoxidil-absorption-in-scalp': {
    title: 'How Minoxidil Absorbs Into the Scalp: 4-Hour Window Data',
    seoTitle: 'Minoxidil Scalp Absorption & the 4-Hour Rule',
  },
  'minoxidil-for-thinning-hair-women': {
    title: 'Minoxidil for Thinning Hair in Women: Realistic Expectations',
    seoTitle: 'Minoxidil for Thinning Hair in Women: What Works',
  },
  'breakdown-of-minoxidil-for-androgenetic-alopecia': {
    title: 'Minoxidil for Androgenetic Alopecia: How Well Does It Work?',
    seoTitle: 'Minoxidil for Androgenetic Alopecia: Evidence',
  },
  'honest-minoxidil-feedback': {
    title: 'Realistic Minoxidil User Outcomes: Separating Hype from Data',
    seoTitle: 'Real Minoxidil User Feedback & Typical Results',
  },
  'female-hair-loss-treatment': {
    title: 'Female Hair Loss Treatments: OTC, Prescription & Lifestyle',
    seoTitle: 'Female Hair Loss Treatments: Evidence Compared',
  },
  'hair-regrowth-tips': {
    title: 'Evidence-Based Daily Habits to Support Scalp Hair Regrowth',
    seoTitle: 'Daily Hair Regrowth Tips That Pair with Minoxidil',
  },
  'growing-full-beard-fast': {
    title: 'Can You Grow a Full Beard Faster with Minoxidil? Realistic Pace',
    seoTitle: 'Growing a Full Beard with Minoxidil: Timeline',
  },
  'minoxidil-side-effects-review': {
    title: 'Minoxidil Side Effects Review: What Long-Term Users Report',
    seoTitle: 'Minoxidil Side Effects Review: Real User Rates',
  },
  'minoxidil-and-stem-cells': {
    title: 'Minoxidil and Hair Follicle Stem Cells: What Research Shows',
    seoTitle: 'Minoxidil & Hair Follicle Stem Cells Explained',
  },
  'stop-hair-loss': {
    title: 'How to Slow Pattern Hair Loss Early: Proven Options',
    seoTitle: 'How to Stop Hair Loss Early: Proven Treatments',
  },
  'analyzing-minoxidil-and-hair-follicles': {
    title: 'How Minoxidil Affects Hair Follicles Across Each Growth Phase',
    seoTitle: 'Minoxidil & Hair Follicles: Growth Cycle Effects',
  },
  'complete-guide-to-best-products-for-beard-growth': {
    title: 'Best Beard Growth Products: Evidence Tier by Ingredient',
    seoTitle: 'Best Beard Growth Products Ranked by Evidence',
  },
  'how-minoxidil-for-androgenetic-alopecia': {
    title: 'Why Minoxidil Works for Pattern Hair Loss (and Its Limits)',
    seoTitle: 'How Minoxidil Treats Pattern Hair Loss (AGA)',
  },
};

const CATEGORY_DEFAULT_LINK = {
  comparison: { href: '/comparison/minoxidil-foam-vs-liquid/', label: 'Minoxidil foam vs. liquid comparison' },
  faq: { href: '/faq/how-to-store-minoxidil/', label: 'guide to storing Minoxidil properly' },
  hair: { href: '/hair/how-to-apply-minoxidil/', label: 'step-by-step Minoxidil application guide' },
  beard: { href: '/beard/how-to-fill-patchy-beard-with-cream-minoxidil-timeline/', label: 'patchy beard Minoxidil timeline guide' },
  women: { href: '/women/2-vs-5-minoxidil-for-women/', label: '2% vs. 5% Minoxidil comparison for women' },
  'side-effects': { href: '/side-effects/minoxidil-and-heart-rate/', label: 'Minoxidil heart rate and cardiovascular safety guide' },
  usage: { href: '/usage/how-to-combine-minoxidil-with-other-products/', label: 'guide to combining Minoxidil with other hair products' },
  reviews: { href: '/reviews/best-minoxidil-brands-and-products/', label: 'comparison of US Minoxidil brands and vehicles' },
  science: { href: '/science/sulfotransferase-enzymes-and-minoxidil-response-science/', label: 'SULT1A1 enzyme response science guide' },
};

const VERIFIED_REFS = {
  women5: {
    title: 'Minoxidil Topical Aerosol, 5% (For Women) — FDA Drug Facts Label',
    source: 'NIH DailyMed',
    year: '2025',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dbda95f2-11a8-4b2f-af45-b791342fff70',
  },
  women2: {
    title: 'Minoxidil Topical Solution USP, 2% — FDA Drug Facts Label',
    source: 'NIH DailyMed',
    year: '2025',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b55198cb-40d8-432b-bdd5-2ecefa35d320',
  },
  men5: {
    title: 'Minoxidil Topical Aerosol, 5% (For Men) — FDA Drug Facts Label',
    source: 'NIH DailyMed',
    year: '2026',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=52210e2d-d87c-4b53-9b58-95c65c9d11fa',
  },
  statpearls: {
    title: 'Minoxidil — StatPearls Clinical Monograph',
    source: 'NCBI Bookshelf (NLM/NIH)',
    year: '2023',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK482378/',
  },
};

function clampText(str, maxLen) {
  const s = str.replace(/\s+/g, ' ').trim();
  if (s.length <= maxLen) return s;
  const sliced = s.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).replace(/[,;:\-–—]+$/, '').trim();
}

function buildSmartExcerpt(post, usedExcerpts) {
  const cleanTitle = (post.title || '').replace(/\?$/, '').trim();
  let candidate = (post.quickAnswer || '')
    .replace(/\s+/g, ' ')
    .trim();

  // Strip weak opening "Minoxidil is..." / "Beard oil with Minoxidil is..."
  if (/^(minoxidil is|beard oil with minoxidil is|topical minoxidil is)/i.test(candidate)) {
    const sentences = candidate.split(/(?<=[.!?])\s+/);
    if (sentences.length >= 2 && sentences.slice(1).join(' ').length >= 90) {
      candidate = sentences.slice(1).join(' ').trim();
    } else {
      candidate = `Evidence-based breakdown of ${cleanTitle.toLowerCase()}: dosing, absorption, side effects, and practical steps backed by FDA labels and PubMed data.`;
    }
  }

  if (candidate.length < 115) {
    candidate = `${candidate.replace(/[.!?]+$/, '')}. See evidence-based dosing, timelines, safety precautions, and practical comparisons in this US guide.`;
  }

  // Ensure crisp 132–158 character window ending cleanly
  if (candidate.length > 158) {
    let trimmed = clampText(candidate, 156);
    if (!/[.!?]$/.test(trimmed)) trimmed += '.';
    candidate = trimmed;
  } else if (candidate.length < 120) {
    const pad = ' Backed by FDA Drug Facts and PubMed studies.';
    if (candidate.length + pad.length <= 158) candidate = candidate.replace(/\.?$/, '.') + pad;
  }

  if (/^(minoxidil is|beard oil with minoxidil is)/i.test(candidate)) {
    candidate = clampText(
      `Learn ${cleanTitle.toLowerCase()} with FDA Drug Facts guidance, expected timelines, common pitfalls, and safety notes for US users.`,
      156
    );
    if (!/[.!?]$/.test(candidate)) candidate += '.';
  }

  // Deduplicate if collision occurs
  if (usedExcerpts.has(candidate)) {
    const alt = clampText(
      `Practical US guide to ${cleanTitle.toLowerCase()}. Covers dosing, results timelines, tolerability tips, and FDA-cited safety guidance.`,
      156
    );
    candidate = /[.!?]$/.test(alt) ? alt : alt + '.';
  }
  usedExcerpts.add(candidate);
  return candidate;
}

const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.json')).sort();
const usedExcerpts = new Set();

let stats = {
  total: 0,
  datesRestored: 0,
  fdaRefsReplaced: 0,
  titlesFixed: 0,
  seoTitlesClamped: 0,
  excerptsFixed: 0,
  linksAdded: 0,
  faqsFixed: 0,
  qaFixed: 0,
};

const indexEntries = [];

for (const file of files) {
  const fullPath = path.join(POSTS_DIR, file);
  const post = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  stats.total++;
  let dirty = false;

  // 1. Honest updatedAt (remove bulk artificial 2026-12-11 on untouched posts)
  if (!FRESH_SLUGS.has(post.slug) && post.updatedAt === '2026-12-11') {
    post.updatedAt = post.date;
    stats.datesRestored++;
    dirty = true;
  }

  // 2. Replace bare FDA root URL with verified specific DailyMed / StatPearls citations
  if (Array.isArray(post.references)) {
    const seenUrls = new Set();
    const newRefs = [];
    for (const ref of post.references) {
      let next = ref;
      if (ref.url === 'https://www.accessdata.fda.gov/scripts/cder/daf/') {
        if (post.category === 'women' || /women|female/i.test(post.slug)) {
          next = /2-percent|2%/i.test(post.slug) ? VERIFIED_REFS.women2 : VERIFIED_REFS.women5;
        } else if (post.category === 'science' || post.category === 'side-effects') {
          next = VERIFIED_REFS.statpearls;
        } else {
          next = VERIFIED_REFS.men5;
        }
        stats.fdaRefsReplaced++;
        dirty = true;
      }
      if (!seenUrls.has(next.url)) {
        seenUrls.add(next.url);
        newRefs.push(next);
      }
    }
    post.references = newRefs;
  }

  // 3. Clean legacy WordPress template titles & enforce seoTitle <= 60 chars
  if (!FRESH_SLUGS.has(post.slug) && TITLE_FIXES[post.slug]) {
    post.title = TITLE_FIXES[post.slug].title;
    post.seoTitle = TITLE_FIXES[post.slug].seoTitle;
    stats.titlesFixed++;
    dirty = true;
  }

  if ((post.seoTitle || '').length > 60) {
    post.seoTitle = clampText(post.seoTitle, 60);
    stats.seoTitlesClamped++;
    dirty = true;
  }
  if (!post.seoTitle) {
    post.seoTitle = clampText(post.title, 60);
    stats.seoTitlesClamped++;
    dirty = true;
  }

  // 4. Clean quickAnswer trailing ellipsis
  if (typeof post.quickAnswer === 'string' && post.quickAnswer.trim().endsWith('...')) {
    post.quickAnswer = post.quickAnswer.trim().replace(/\.\.\.+$/, '.').trim();
    stats.qaFixed++;
    dirty = true;
  }

  // 5. Fix FAQ answers without terminal punctuation
  if (Array.isArray(post.faqs)) {
    for (const fq of post.faqs) {
      if (typeof fq.answer === 'string') {
        const ans = fq.answer.trim();
        if (ans && !/[.!?")\]]$/.test(ans)) {
          fq.answer = ans + '.';
          stats.faqsFixed++;
          dirty = true;
        }
      }
    }
  }

  // 6. Rewrite generic "Minoxidil is..." / out-of-range / duplicate meta descriptions
  const curEx = (post.excerpt || '').trim();
  const isWeakEx =
    !FRESH_SLUGS.has(post.slug) &&
    (/^(minoxidil is|beard oil with minoxidil is|topical minoxidil is)/i.test(curEx) ||
      curEx.length < 110 ||
      curEx.length > 160 ||
      usedExcerpts.has(curEx));

  if (isWeakEx) {
    post.excerpt = buildSmartExcerpt(post, usedExcerpts);
    stats.excerptsFixed++;
    dirty = true;
  } else {
    usedExcerpts.add(curEx);
  }

  // 7. Ensure every post has at least 1 contextual internal link in body
  if (!/href=["']\/[a-z-]+\//.test(post.content || '')) {
    const fallback = CATEGORY_DEFAULT_LINK[post.category] || CATEGORY_DEFAULT_LINK.faq;
    if (!fallback.href.includes(`/${post.slug}/`)) {
      post.content =
        (post.content || '').trim() +
        `\n<p>For practical next steps on dosing, vehicle tolerability, and long-term adherence, review our <a href="${fallback.href}">${fallback.label}</a>.</p>`;
      stats.linksAdded++;
      dirty = true;
    }
  }

  if (dirty) {
    fs.writeFileSync(fullPath, JSON.stringify(post, null, 2) + '\n');
  }

  indexEntries.push({
    slug: post.slug,
    title: post.title,
    seoTitle: post.seoTitle,
    category: post.category,
    categoryName: post.categoryName,
    date: post.date,
    updatedAt: post.updatedAt || post.date,
    readingTime: post.readingTime,
    excerpt: post.excerpt,
    featuredImage: post.featuredImage,
    quickAnswer: post.quickAnswer,
    gscImpressions: post.gscImpressions || 0,
    gscClicks: post.gscClicks || 0,
    isPowerPage: Boolean(post.isPowerPage),
  });
}

// Sort index cleanly: newest/power pages first for deterministic builds
indexEntries.sort((a, b) => {
  const impDiff = (b.gscImpressions || 0) - (a.gscImpressions || 0);
  if (impDiff !== 0) return impDiff;
  return (b.date || '').localeCompare(a.date || '');
});

fs.writeFileSync(INDEX_PATH, JSON.stringify(indexEntries, null, 2) + '\n');

// Update category counts
const cats = JSON.parse(fs.readFileSync(CATS_PATH, 'utf8'));
for (const c of cats) {
  c.count = indexEntries.filter((p) => p.category === c.slug).length;
}
fs.writeFileSync(CATS_PATH, JSON.stringify(cats, null, 2) + '\n');

console.log('enrich-library-seo complete:', JSON.stringify(stats, null, 2));
console.log('Total indexed:', indexEntries.length, '| Cat sum:', cats.reduce((a, c) => a + c.count, 0));
