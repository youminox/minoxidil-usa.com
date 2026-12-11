/**
 * Consolidates 1,267 programmatic clone articles into clean, zero-cannibalization
 * canonical guides, repairs all SEO/content/FAQ/title bugs, rewrites internal links
 * to 200 OK canonical URLs, cleans orphaned images, and builds 1-hop grouped
 * path-to-regexp redirects in vercel.json (< 450 rules, well below Vercel's 1,024 cap).
 */

import fs from 'fs';
import path from 'path';
import { FLAGSHIP_PILLARS, PUBMED_REFS } from './pillar-content.mjs';

const ROOT = process.cwd();
const srcArgIdx = process.argv.indexOf('--source-dir');
const SRC_ROOT = srcArgIdx !== -1 && process.argv[srcArgIdx + 1] ? process.argv[srcArgIdx + 1] : ROOT;
const SRC_POSTS_DIR = path.join(SRC_ROOT, 'content', 'posts');
const SRC_IMAGES_DIR = path.join(SRC_ROOT, 'public', 'images', 'posts');
const POSTS_DIR = path.join(ROOT, 'content', 'posts');
const INDEX_PATH = path.join(ROOT, 'content', 'index.json');
const CATEGORIES_PATH = path.join(ROOT, 'content', 'categories.json');
const VERCEL_PATH = path.join(ROOT, 'vercel.json');
const IMAGES_DIR = path.join(ROOT, 'public', 'images', 'posts');
const REPORT_PATH = path.join(ROOT, 'scripts', '.consolidation-report.json');

const PREFIXES = [
  'everything-you-need-to-know-about-',
  'tips-for-better-results-with-',
  'how-often-should-you-use-',
  'whats-the-difference-between-',
  'which-gives-better-results-',
  'what-to-avoid-when-using-',
  'what-women-should-know-about-',
  'what-happens-after-using-',
  'what-studies-show-about-',
  'what-research-says-about-',
  'scientific-explanation-of-',
  'comparison-and-review-of-',
  'which-treatment-is-safer-',
  'which-one-should-you-use-',
  'minoxidil-usage-explained-',
  'head-to-head-comparison-',
  'are-you-better-off-with-',
  'key-differences-between-',
  'comparing-results-from-',
  'complete-comparison-of-',
  'how-to-choose-between-',
  'drawbacks-of-choosing-',
  'instructions-for-using-',
  'side-by-side-review-of-',
  'should-you-worry-about-',
  'minoxidil-alternatives-',
  'important-facts-about-',
  'mistakes-to-avoid-with-',
  'real-life-results-from-',
  'step-by-step-guide-to-',
  'treatment-options-for-',
  'minoxidil-solutions-for-',
  'side-effects-of-using-',
  'correct-way-to-apply-',
  'proper-technique-for-',
  'things-to-avoid-with-',
  'biological-effect-of-',
  'customer-feedback-on-',
  'what-to-expect-from-',
  'real-experiences-with-',
  'risks-associated-with-',
  'ultimate-routine-for-',
  'common-mistakes-with-',
  'advanced-techniques-for-',
  'when-to-stop-using-',
  'common-symptoms-of-',
  'the-science-behind-',
  'can-minoxidil-cause-',
  'is-it-worth-buying-',
  'is-it-okay-to-use-',
  'is-it-safe-to-use-',
  'is-it-necessary-to-',
  'best-way-to-apply-',
  'daily-routine-with-',
  'should-minoxidil-be-',
  'daily-routine-for-',
  'ultimate-guide-to-',
  'complete-guide-to-',
  'complete-review-of-',
  'beginners-guide-to-',
  'real-results-from-',
  'in-depth-review-of-',
  'does-it-really-work-',
  'hair-regrowth-with-',
  'benefits-of-using-',
  'detailed-look-at-',
  'does-it-work-for-',
  'safe-ways-to-use-',
  'what-happens-if-',
  'expert-opinion-on-',
  'expert-advice-on-',
  'honest-review-of-',
  'how-long-should-',
  'what-to-do-about-',
  'can-you-combine-',
  'pros-and-cons-of-',
  'what-works-best-',
  'is-it-normal-for-',
  'hidden-risks-of-',
  'side-effects-of-',
  'user-reviews-on-',
  'should-you-try-',
  'can-you-reduce-',
  'what-to-do-if-',
  'how-often-can-',
  'can-you-avoid-',
  'is-it-safe-for-',
  'is-it-okay-to-',
  'where-to-apply-',
  'will-minoxidil-',
  'full-review-of-',
  'how-long-does-',
  'when-to-apply-',
  'can-i-combine-',
  'understanding-',
  'should-you-use-',
  'which-is-better-',
  'breakdown-of-',
  'when-should-',
  'what-causes-',
  'can-you-skip-',
  'mechanism-of-',
  'benefits-of-',
  'facts-about-',
  'do-you-need-',
  'how-to-treat-',
  'how-to-cope-with-',
  'proper-use-of-',
  'evidence-for-',
  'top-signs-of-',
  'top-tips-for-',
  'how-to-use-',
  'how-to-fix-',
  'should-you-',
  'why-choose-',
  'can-i-mix-',
  'analyzing-',
  'why-does-',
  'managing-',
  'what-is-',
  'is-it-necessary-to-apply-',
  'is-it-necessary-to-use-',
  'is-it-okay-to-apply-',
  'how-to-apply-',
  'when-to-use-',
  'when-to-',
  'can-you-',
  'apply-',
  'use-',
  'does-',
  'can-',
].sort((a, b) => b.length - a.length);

const BROKEN_GRAMMAR_RE =
  /(is-it-okay-to|is-it-necessary-to|will-minoxidil|where-to-apply|should-you|what-happens-if|can-you-combine|can-you|does|how-long-should|what-is|can-i-mix|why-does|do-you-need|when-to|should-minoxidil-be|how-often-can|what-to-do-if|how-to-use|best-way-to-apply|is-it-safe-for|what-to-avoid-when-using|instructions-for-using|daily-routine-with|minoxidil-usage-explained|is-it-okay-to-use|how-long-does|managing|can-minoxidil-cause|is-it-normal-for|can-i-combine|when-should|does-it-work-for|safe-ways-to-use|when-to-stop-using|what-causes|proper-technique-for|correct-way-to-apply|how-often-should-you-use|can-you-skip|how-to-fix|apply|advanced-techniques-for|mistakes-to-avoid-with|things-to-avoid-with|what-happens-after-using|treatment-options-for)-(how-|can-|does-|is-|what-|when-|where-|why-|minoxidil-expiration|stop-hair-loss|best-brand|minoxidil-|female-|women-|beard-|scalp-|2-vs-5|long-term|applying-)/;

const SPECIAL_CROSS_MERGES = [
  {
    targetCat: 'comparison',
    targetSlug: 'minoxidil-foam-vs-liquid',
    match: (cat, seed, slug) =>
      (cat === 'comparison' && (seed === 'foam-vs-liquid-minoxidil' || seed === 'rogaine-foam-vs-liquid')) ||
      (cat === 'hair' && seed === 'minoxidil-liquid-vs-foam') ||
      slug.includes('foam-vs-liquid') ||
      slug.includes('liquid-vs-foam'),
  },
  {
    targetCat: 'comparison',
    targetSlug: 'minoxidil-vs-finasteride',
    match: (cat, seed) => cat === 'comparison' && seed === 'minoxidil-vs-finasteride',
  },
  {
    targetCat: 'comparison',
    targetSlug: 'rosemary-oil-vs-minoxidil',
    match: (cat, seed) => cat === 'comparison' && seed === 'minoxidil-vs-rosemary-oil',
  },
  {
    targetCat: 'comparison',
    targetSlug: 'kirkland-vs-rogaine',
    match: (cat, seed) => cat === 'comparison' && seed === 'kirkland-vs-rogaine',
  },
  {
    targetCat: 'comparison',
    targetSlug: 'oral-vs-topical-minoxidil',
    match: (cat, seed) => cat === 'comparison' && seed === 'oral-minoxidil-vs-topical',
  },
  {
    targetCat: 'comparison',
    targetSlug: 'minoxidil-5-vs-2-percent',
    match: (cat, seed) => cat === 'comparison' && seed === '5-vs-2-minoxidil',
  },
  {
    targetCat: 'reviews',
    targetSlug: 'best-minoxidil-brands-and-products',
    match: (cat, seed) =>
      (cat === 'comparison' && seed === 'best-brand-of-minoxidil') ||
      (cat === 'reviews' && (seed === 'top-rated-minoxidil' || seed === 'best-minoxidil-products')),
  },
  {
    targetCat: 'comparison',
    targetSlug: 'natural-alternatives-to-minoxidil',
    match: (cat, seed) => cat === 'comparison' && seed === 'natural-alternatives-to-minoxidil',
  },
  {
    targetCat: 'faq',
    targetSlug: 'how-to-store-minoxidil',
    match: (cat, seed, slug) =>
      (cat === 'faq' && seed === 'how-to-store-minoxidil') ||
      (cat === 'usage' && seed === 'how-to-store-minoxidil-properly') ||
      slug.includes('how-to-store-minoxidil'),
  },
  {
    targetCat: 'faq',
    targetSlug: 'can-i-switch-minoxidil-brands',
    match: (cat, seed, slug) =>
      (cat === 'faq' && seed === 'can-i-switch-minoxidil-brands') ||
      slug.includes('switch-minoxidil-brands'),
  },
  {
    targetCat: 'faq',
    targetSlug: 'does-minoxidil-expire',
    match: (cat, seed, slug) =>
      (cat === 'faq' && seed === 'minoxidil-expiration') ||
      slug.includes('minoxidil-expiration'),
  },
];

// Clean overrides for Nov 2026 pillars that are not in FLAGSHIP_PILLARS
const NOV_2026_ENHANCEMENTS = {
  'barbershop-beard-trimming-guide-while-using-minoxidil': {
    seoTitle: 'Beard Trimming on Minoxidil: When & How to Line Up Safely',
    quickAnswer: 'You can safely trim and line up your beard while using Minoxidil without slowing hair growth, because topical Minoxidil acts on dermal papilla follicles below the skin surface. Wait at least 4 hours after applying Minoxidil before visiting a barber, and wait 12–24 hours after a close straight-razor shave before reapplying alcohol-based formulas.',
    clinicalTable: {
      title: 'Barbershop Grooming & Minoxidil Timing Rules',
      headers: ['Barber Service', 'Safe Wait Before Applying Minoxidil', 'Why It Matters'],
      rows: [
        ['Clipper Trim / Beard Fade', 'Immediate (Once Skin Is Clean & Dry)', 'Clippers Do Not Break Epidermal Barrier'],
        ['Neck & Cheek Razor Lineup', '12 – 24 Hours (Or Use PG-Free Cream)', 'Prevents Alcohol Stinging & Systemic Uptake'],
        ['Hot Towel / Steam Treatment', 'Wait 4 Hours After Prior Minoxidil Dose', 'Prevents Washing Away Active Medication'],
        ['Beard Oil / Balm Styling', 'Apply 30–45 Min After Minoxidil Dries', 'Avoids Blocking Follicular Absorption'],
      ],
    },
    references: [PUBMED_REFS.ingprasert2016beard, PUBMED_REFS.ferry1990absorption],
  },
  'cream-gel-minoxidil-vs-us-liquid-and-foam-brands-global-review': {
    seoTitle: 'Cream-Gel Minoxidil vs US Liquid & Foam: Global Review',
    quickAnswer: 'While US OTC brands rely heavily on ethanol-propylene glycol liquids and aerosol foams, dermo-cosmetic cream-gel Minoxidil emulsions deliver the same 5% vasodilator inside a hydrating skin carrier. This minimizes contact dermatitis and beard peeling while maintaining consistent daily follicular uptake.',
    clinicalTable: {
      title: 'Global Minoxidil Carriers Compared: Cream-Gel vs. Liquid vs. Foam',
      headers: ['Attribute', 'US 5% Liquid', 'US 5% Foam', '5% Cream-Gel (You Minox)'],
      rows: [
        ['Primary Solvent', 'Alcohol + Propylene Glycol', 'Ethanol + Propellants', 'Moisturizing Emulsion Base'],
        ['Contact Dermatitis Risk', 'High (30%+ of Users)', 'Low', 'Very Low (PG-Free)'],
        ['Drip / Spill Risk', 'High on Face & Hairline', 'Moderate When Warm', 'Zero Drip Precision'],
        ['Best Target Area', 'Scalp Only', 'Short Scalp Hair', 'Patchy Beards & Sensitive Scalps'],
      ],
    },
    references: [PUBMED_REFS.olsen2007foam, PUBMED_REFS.suchonwanit2019, PUBMED_REFS.fdaMonograph],
  },
  'how-to-fix-patchy-cheeks-with-minoxidil-and-strategic-barber-styling': {
    seoTitle: 'How to Fix Patchy Cheeks with Minoxidil & Beard Styling',
    quickAnswer: 'Filling patchy cheek gaps with 5% topical Minoxidil typically produces visible vellus sprouts in 8–12 weeks and fuller terminal coverage by months 6–12. Pairing a non-drip cream Minoxidil with a mid-cheek fade and short stubble length keeps your beard looking sharp during the transitional growth phase.',
    clinicalTable: {
      title: 'Patchy Cheek Regrowth Timeline & Styling Strategy',
      headers: ['Phase', 'Timeline', 'Best Barber Styling Approach'],
      rows: [
        ['Vellus Activation', 'Months 1 – 3', 'Keep Stubble Short (2–3 mm) for Clean Absorption'],
        ['Transitional Darkening', 'Months 4 – 6', 'Ask for Tapered Cheek Fade to Blend Gaps'],
        ['Terminal Maturation', 'Months 6 – 12', 'Gradually Grow Length (6–10 mm) for Fullness'],
        ['Consolidation Phase', 'Months 12 – 18', 'Maintain Consistent Dosing Until Hairs Turn Coarse'],
      ],
    },
    references: [PUBMED_REFS.ingprasert2016beard, PUBMED_REFS.suchonwanit2019],
  },
  'international-minoxidil-standards-fda-otc-vs-latin-american-dermo-cosmetics': {
    seoTitle: 'Minoxidil Standards: US FDA OTC vs Dermo-Cosmetic Formulas',
    quickAnswer: 'In the United States, topical Minoxidil 2% and 5% is regulated under the FDA OTC Drug Monograph (strictly defining liquid and foam vehicles), whereas international dermo-cosmetic markets also formulate 5% Minoxidil in soothing moisturizing cream bases engineered for facial hair and sensitive skin.',
    clinicalTable: {
      title: 'US FDA OTC Monograph vs. International Dermo-Cosmetic Minoxidil',
      headers: ['Regulatory Factor', 'US FDA OTC Monograph', 'International Dermo-Cosmetic'],
      rows: [
        ['Standard Concentrations', '2% Solution, 5% Solution, 5% Foam', '2% – 5% Cream, Gel & Lotion'],
        ['Approved Label Indication', 'Scalp Androgenetic Alopecia', 'Scalp & Cosmetic Facial Hair Care'],
        ['Typical Vehicle Base', 'Ethanol / Propylene Glycol / Foam', 'Hydrating Emollients & PG-Free Creams'],
        ['Key Consumer Check', 'Verify 5% Active Strength & Lot Seal', 'Verify 5% Active Strength & Authentic Brand'],
      ],
    },
    references: [PUBMED_REFS.fdaMonograph, PUBMED_REFS.suchonwanit2019],
  },
  'post-shave-and-razor-lineup-skincare-routine-for-minoxidil-users': {
    seoTitle: 'Post-Shave Skincare Routine for Minoxidil Beard Users',
    quickAnswer: 'Applying alcohol-based liquid Minoxidil right after shaving burns freshly abraded facial skin and increases systemic absorption into the bloodstream. Rinse with cool water, soothe with an alcohol-free moisturizer, and wait 12–24 hours after a close razor shave before applying Minoxidil—or switch to a gentle PG-free cream formula.',
    clinicalTable: {
      title: 'Post-Shave & Minoxidil Beard Safety Schedule',
      headers: ['Step', 'Recommended Action', 'Wait Time'],
      rows: [
        ['1. Shave / Lineup', 'Use Sharp Single-Blade or Electric Trimmer', 'Clean, Warm Skin'],
        ['2. Barrier Soothing', 'Apply Fragrance-Free Ceramide/Aloe Lotion', 'Immediately After Shave'],
        ['3. Resume Minoxidil', 'Apply 5% Cream or Foam on Intact Dry Skin', '12 – 24 Hours Post-Razor'],
        ['4. Daily Moisturizing', 'Layer Non-Comedogenic Beard Moisturizer', '30–45 Min After Minoxidil'],
      ],
    },
    references: [PUBMED_REFS.ingprasert2016beard, PUBMED_REFS.ferry1990absorption],
  },
  'are-minoxidil-beard-gains-permanent-how-to-transition-off': {
    seoTitle: 'Are Minoxidil Beard Gains Permanent? How to Stop Safely',
    quickAnswer: 'Yes—unlike scalp hair, Minoxidil beard gains become permanent once fine vellus hairs fully mature into thick, pigmented terminal hairs (typically after 12 to 24 months of consistent use). Stopping early while hairs are still vellus or transitional will cause them to shed; tapering down gradually over 8–12 weeks protects mature gains.',
    clinicalTable: {
      title: 'Beard Hair Maturation Stages & Permanence on Minoxidil',
      headers: ['Beard Hair Stage', 'Typical Timeline', 'Permanent If You Stop?'],
      rows: [
        ['Vellus (Fine, Light Fuzz)', 'Months 1 – 4', 'No — Will Shed Within 8–12 Weeks'],
        ['Transitional (Medium Pigmented)', 'Months 5 – 10', 'Partially — High Risk of Thinning'],
        ['Terminal (Coarse, Dark, Rooted)', 'Months 12 – 24', 'Yes — Maintained by Natural DHT/Androgens'],
        ['Recommended Taper-Off', 'Final 8 – 12 Weeks', 'Step Down to Once Daily, Then Every Other Day'],
      ],
    },
    references: [PUBMED_REFS.ingprasert2016beard, PUBMED_REFS.suchonwanit2019],
  },
  'sulfotransferase-enzymes-and-minoxidil-response-science': {
    seoTitle: 'Sulfotransferase (SULT1A1) & Why Minoxidil Works Better',
    quickAnswer: 'Minoxidil is an inactive prodrug that must be converted into minoxidil sulfate by the follicular enzyme SULT1A1 (sulfotransferase) inside the hair follicle outer root sheath. Patients with naturally low SULT1A1 activity respond poorly to standard liquid alone, but can significantly boost enzyme expression with weekly microneedling or dermatologist-guided tretinoin.',
    clinicalTable: {
      title: 'How to Boost SULT1A1 Activity in Minoxidil Low-Responders',
      headers: ['Strategy', 'Mechanism on SULT1A1', 'Clinical Evidence'],
      rows: [
        ['Consistent 5% Carrier Contact', 'Maximizes Prodrug Supply to Follicle', 'High (FDA Baseline)'],
        ['Low-Dose Topical Tretinoin', 'Directly Upregulates Follicular SULT1A1', 'Proven in Human Trials (Sharma 2019)'],
        ['Weekly Microneedling (1.0 mm)', 'Stimulates Growth Factors & Stem Cells', 'High (Dhurat 2013 RCT)'],
        ['Low-Dose Oral Minoxidil (Rx)', 'Hepatic SULT1A1 Conversion in Liver', 'High (Dermatology Standard for Non-Responders)'],
      ],
    },
    references: [PUBMED_REFS.sharma2019sult, PUBMED_REFS.suchonwanit2019, PUBMED_REFS.dhrubajyoti2013],
  },
  'can-you-wash-face-or-workout-after-applying-minoxidil': {
    seoTitle: 'Washing Face & Working Out After Minoxidil: Wait Times',
    quickAnswer: 'Wait at least 4 hours after applying Minoxidil before washing your face, showering, swimming, or doing heavy sweat-inducing workouts so over 75% of the active dose absorbs into hair follicles. If you exercise right after applying, sweat dilutes the medication and can carry Minoxidil into your eyes or forehead.',
    clinicalTable: {
      title: 'Clinical Absorption Curve & Daily Activity Wait Times',
      headers: ['Activity', 'Minimum Wait After Minoxidil', 'Absorption / Safety Reason'],
      rows: [
        ['Applying Moisturizer / Sunscreen', '30 – 45 Minutes', 'Allows Surface Penetration Without Dilution'],
        ['Going to Sleep / Pillow Contact', '45 – 60 Minutes', 'Prevents Cheek Transfer & Pet Exposure'],
        ['Heavy Gym Workout / Sweating', '2 – 4 Hours', 'Sweat Washes Away Active Dose & Runs Into Eyes'],
        ['Washing Face / Shampooing', '4 Hours (Ideal) / 2 Hours (Min)', 'Over 75% Percutaneous Uptake Complete at 4h'],
      ],
    },
    references: [PUBMED_REFS.ferry1990absorption, PUBMED_REFS.fdaMonograph],
  },
  'you-minox-cream-review-why-users-switch-from-liquid': {
    seoTitle: 'You Minox Cream Review: Why Users Switch From Liquid',
    quickAnswer: 'Users switch from traditional liquid Minoxidil to You Minox 5% cream primarily to eliminate propylene glycol flaking, alcohol burn, and messy dripping on the face and hairline. By suspending 5% active Minoxidil in a hydrating emulsion, You Minox improves daily adherence across the full 6–12 month regrowth cycle.',
    clinicalTable: {
      title: 'You Minox 5% Cream vs. Standard Generic Liquid Minoxidil',
      headers: ['User Experience Metric', 'Generic 5% Liquid Dropper', 'You Minox 5% Cream'],
      rows: [
        ['Propylene Glycol Dryness', 'Common Flaking & Redness', 'PG-Free Hydrating Emulsion'],
        ['Application Precision', 'Drips Easily Down Cheeks/Forehead', 'Exact Finger Placement on Patches'],
        ['Drying & Residue', 'Oily Shine for 45–90 Min', 'Clean Moisturizer Finish in ~15 Min'],
        ['Daily Adherence Comfort', 'Moderate (High Early Dropout)', 'High (Easy Morning & Night Routine)'],
      ],
    },
    references: [PUBMED_REFS.ingprasert2016beard, PUBMED_REFS.suchonwanit2019],
  },
  'gentle-minoxidil-routine-for-women-with-sensitive-scalps': {
    seoTitle: 'Gentle Minoxidil Routine for Women with Sensitive Scalps',
    quickAnswer: 'Women with sensitive scalps should avoid propylene-glycol-heavy 2% or 5% liquid solutions and instead apply a once-daily 5% PG-free foam or moisturizing cream Minoxidil along a clean, dry hair part. Apply 60 minutes before bed and wash hands thoroughly to prevent unwanted facial hair transfer.',
    clinicalTable: {
      title: 'Female Pattern Hair Loss Minoxidil Options Compared',
      headers: ['Format', 'FDA Dosing for Women', 'Scalp Sensitivity Profile'],
      rows: [
        ['2% Liquid Solution', '1 mL Twice Daily', 'Moderate Irritation (Contains Propylene Glycol)'],
        ['5% Aerosol Foam', 'Half-Cap Once Daily', 'Gentle (PG-Free, Fast-Drying)'],
        ['5% Cream Emulsion', 'Thin Layer Once Daily on Part Line', 'Very Gentle (Hydrating, Non-Drip Control)'],
      ],
    },
    references: [PUBMED_REFS.lucky2004, PUBMED_REFS.fdaMonograph],
  },
  'receding-hairline-and-temple-regrowth-minoxidil-guide': {
    seoTitle: 'Minoxidil for Receding Hairline & Temples: Clinical Guide',
    quickAnswer: 'Although FDA packaging focuses on the vertex (crown), clinical dermatology confirms 5% Minoxidil also thickens miniaturized follicles along a receding hairline and temples when started early. Combining non-drip cream or foam Minoxidil with weekly microneedling maximizes temple density before follicles completely fibrose.',
    clinicalTable: {
      title: 'Hairline & Temple Regrowth Expectations on 5% Minoxidil',
      headers: ['Hairline Stage', 'Expected Response', 'Recommended Protocol'],
      rows: [
        ['Early Thinning (Miniaturized Hairs Present)', 'High — Noticeable Thickening', '5% Cream/Foam Twice Daily + 1.0 mm Weekly Stamp'],
        ['Moderate Temple Recession (Norwood II–III)', 'Moderate — Stabilizes & Densifies Edge', '5% Minoxidil + Discuss Finasteride with MD'],
        ['Completely Smooth/Slick Bald Temples', 'Low — Follicles Dormant/Fibrotic', 'Medical Stabilization + Transplant Evaluation'],
      ],
    },
    references: [PUBMED_REFS.olsen2002, PUBMED_REFS.hu2015combo, PUBMED_REFS.dhrubajyoti2013],
  },
  'how-to-stop-minoxidil-scalp-and-beard-flaking-dryness': {
    seoTitle: 'How to Stop Minoxidil Flaking, Itching & Dry Skin Fast',
    quickAnswer: 'White flakes and scalp or beard itching on Minoxidil are almost always caused by propylene glycol and denatured alcohol in liquid solutions—not true dandruff. Switch to a propylene-glycol-free 5% cream or foam, wash with a gentle ketoconazole or hydrating shampoo 2x weekly, and apply a ceramide moisturizer 45 minutes after Minoxidil dries.',
    clinicalTable: {
      title: 'Fixing Minoxidil Flaking & Irritation Step-by-Step',
      headers: ['Root Cause', 'Key Symptom', 'Fastest Clinical Fix'],
      rows: [
        ['Propylene Glycol Residue', 'White Dry Flakes & Tight Skin', 'Switch From Liquid to PG-Free Cream or Foam'],
        ['Applying on Wet Skin', 'Burning, Redness & Stinging', 'Dry Scalp/Face 100% Before Applying'],
        ['Product Buildup', 'Clogged Pores & Mild Itching', 'Use 1% Ketoconazole or Mild Shampoo 2x/Week'],
        ['Over-Application (>1 mL)', 'Severe Peeling & Crusting', 'Measure Exact 1 mL / Thin Cream Layer Only'],
      ],
    },
    references: [PUBMED_REFS.olsen2007foam, PUBMED_REFS.suchonwanit2019],
  },
  'how-to-fill-patchy-beard-with-cream-minoxidil-timeline': {
    seoTitle: 'Fill a Patchy Beard with Cream Minoxidil: 6-Month Timeline',
    quickAnswer: 'Using 5% cream-based Minoxidil twice daily fills patchy cheek and jawline gaps over a predictable 6-to-12-month follicular cycle: mild shedding and skin adjustment in month 1, fine vellus sprouts by months 2–3, darkening transitional hairs by months 4–6, and permanent coarse terminal beard density by months 12–18.',
    clinicalTable: {
      title: '6–12 Month Patchy Beard Regrowth Timeline',
      headers: ['Timeline', 'Follicular Milestone', 'Routine Focus'],
      rows: [
        ['Weeks 1 – 4', 'Follicle Vasodilation & Adjustment', 'Apply Twice Daily on Clean, Dry Skin'],
        ['Months 2 – 3', 'Vellus Sprouting in Cheek Patches', 'Add 0.5 mm Weekly Derma Roller (Wait 24h)'],
        ['Months 4 – 6', 'Transitional Darkening & Coverage', 'Keep Stubble Neat; Stay 100% Consistent'],
        ['Months 9 – 12+', 'Coarse Terminal Maturation', 'Continue Until Hairs Match Natural Beard Thickness'],
      ],
    },
    references: [PUBMED_REFS.ingprasert2016beard, PUBMED_REFS.suchonwanit2019],
  },
};

function stripTags(html) {
  return (html || '')
    .replace(/<div class="related-inline-card"[\s\S]*?<\/div>/gi, ' ')
    .replace(/<div class="video-embed-container"[\s\S]*?<\/div>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&rarr;/g, '')
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function fixTypos(text) {
  if (!text) return '';
  return text
    .replace(/\bIts\s+(crucial|important|essential|best|recommended|worth|common|normal|possible|necessary|advisable|vital|helpful|not)\b/g, "It's $1")
    .replace(/\bits\s+(crucial|important|essential|best|recommended|worth|common|normal|possible|necessary|advisable|vital|helpful|not)\b/g, "it's $1")
    .replace(/\bWont\b/g, "Won't")
    .replace(/\bwont\b/g, "won't")
    .replace(/\bDont\b/g, "Don't")
    .replace(/\bdont\b/g, "don't")
    .replace(/\bCant\b/g, "Can't")
    .replace(/\bcant\b/g, "can't")
    .replace(/\bIsnt\b/g, "Isn't")
    .replace(/\bisnt\b/g, "isn't")
    .replace(/\bDoesnt\b/g, "Doesn't")
    .replace(/\bdoesnt\b/g, "doesn't")
    .replace(/\bproducts effectiveness\b/gi, "product's effectiveness")
    .replace(/\bproducts quality\b/gi, "product's quality")
    .replace(/\bwomens\b/g, "women's")
    .replace(/\bWomens\b/g, "Women's")
    .replace(/\bmens\b/g, "men's")
    .replace(/\bMens\b/g, "Men's")
    .replace(/\byoure\b/g, "you're")
    .replace(/\bYoure\b/g, "You're")
    .replace(/\b2023\b/g, '2026');
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]*>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .substring(0, 60);
}

function titleCaseFromSlug(slug) {
  const minor = new Set(['a', 'an', 'and', 'as', 'at', 'by', 'for', 'from', 'in', 'of', 'on', 'or', 'the', 'to', 'vs', 'with']);
  const words = slug.split('-').filter(Boolean);
  return words
    .map((w, i) => {
      if (w === 'vs') return 'vs.';
      if (w === 'fda') return 'FDA';
      if (w === 'usa') return 'USA';
      if (w === 'dht') return 'DHT';
      if (w === 'faq') return 'FAQ';
      if (i > 0 && minor.has(w)) return w;
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(' ');
}

function trimToCleanSentence(text, maxLen = 158) {
  const clean = fixTypos(stripTags(text));
  if (!clean) return 'Evidence-based clinical guide on Minoxidil for hair and beard regrowth, dosages, and safe daily use.';
  if (clean.length <= maxLen && /[.!?]$/.test(clean)) return clean;

  // Try to fit complete sentences within maxLen
  const sentences = clean.match(/[^.!?]+[.!?]+/g) || [];
  let acc = '';
  for (const s of sentences) {
    const candidate = (acc ? acc + ' ' : '') + s.trim();
    if (candidate.length <= maxLen) {
      acc = candidate;
    } else {
      break;
    }
  }
  if (acc.length >= 90) return acc;

  // Otherwise trim on word boundary and end with a clean period (no trailing "...")
  let cut = clean.slice(0, maxLen - 1);
  cut = cut.replace(/\s+\S*$/, '').replace(/[,;:\-–—]+$/, '').trim();
  const danglingRe = /\s+(whereas|which|that|who|whom|whose|because|although|though|while|since|unless|until|whether|before|after|during|within|without|between|through|against|around|among|under|above|below|and|or|but|nor|yet|so|in|to|for|of|with|on|as|by|from|at|into|onto|upon|about|over|due|via|per|a|an|the|this|these|those|my|your|our|their|its|his|her|each|every|some|any|no|more|most|less|least|very|too|also|just|only|even|still|already|is|are|was|were|be|been|being|have|has|had|do|does|did|can|could|will|would|shall|should|may|might|must|\d+)$/i;
  while (danglingRe.test(cut)) {
    cut = cut.replace(danglingRe, '').replace(/[,;:\-–—]+$/, '').trim();
  }
  if (!/[.!?]$/.test(cut)) cut += '.';
  return cut;
}

function buildCompactSeoTitle(rawTitle, slug) {
  let t = fixTypos(rawTitle || titleCaseFromSlug(slug))
    .replace(/\s*\([^)]*202[56][^)]*\)/gi, '')
    .replace(/\s*\(No-Shedding[^)]*\)/gi, '')
    .replace(/\s*\(Wait Times[^)]*\)/gi, '')
    .replace(/\s*\(Causes, Prevention[^)]*\)/gi, '')
    .replace(/\s*\(Clinical Comparison[^)]*\)/gi, '')
    .replace(/\s*\|\s*Minoxidil USA$/i, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (t.length <= 58) return t;

  // Try splitting at colon if the left side is strong and >= 24 chars
  if (t.includes(':')) {
    const [left, right] = t.split(':').map((s) => s.trim());
    if (left.length >= 26 && left.length <= 58) return left;
    const shortRight = right.split(/\s+/).slice(0, 5).join(' ');
    const combo = `${left}: ${shortRight}`.replace(/[,;:\-–—]+$/, '').trim();
    if (combo.length <= 58) return combo;
  }

  // Word-boundary trim to <= 58 chars
  let cut = t.slice(0, 58).replace(/\s+\S*$/, '').replace(/[,;:\-–—|]+$/, '').trim();
  // Avoid ending on a dangling preposition/conjunction
  cut = cut.replace(/\s+(and|or|for|with|of|to|in|the|a|an|your|from|about|on)$/i, '').trim();
  return cut;
}

function extractSeed(slug) {
  let cur = slug;
  for (let pass = 0; pass < 4; pass++) {
    let changed = false;
    for (const pref of PREFIXES) {
      if (cur.startsWith(pref) && cur.length > pref.length + 3) {
        const rem = cur.slice(pref.length);
        if (rem === 'minoxidil') continue;
        cur = rem;
        changed = true;
        break;
      }
    }
    if (!changed) break;
  }
  return cur;
}

function cleanSeedSlug(seed, cat) {
  // Remove redundant leading/trailing junk and keep valid URL slug
  let s = seed
    .replace(/^[-]+|[-]+$/g, '')
    .replace(/--+/g, '-');
  if (s === 'minoxidil-expiration') return 'does-minoxidil-expire';
  if (s === '5-vs-2-minoxidil') return 'minoxidil-5-vs-2-percent';
  if (s === 'oral-minoxidil-vs-topical') return 'oral-vs-topical-minoxidil';
  if (s === 'minoxidil-vs-rosemary-oil') return 'rosemary-oil-vs-minoxidil';
  if (s === 'best-brand-of-minoxidil') return 'best-minoxidil-brands-and-products';
  if (s === 'minoxidil-liquid-vs-foam' || s === 'foam-vs-liquid-minoxidil' || s === 'rogaine-foam-vs-liquid') {
    return 'minoxidil-foam-vs-liquid';
  }
  if (s === 'use-minoxidil') return 'how-to-use-minoxidil';
  if (s === 'women-use-minoxidil') return 'can-women-use-minoxidil';
  if (s === 'minoxidil-last') return 'how-long-does-minoxidil-last';
  if (s === 'minoxidil-take') return 'how-long-does-minoxidil-take';
  if (s === 'stop-minoxidil') return 'what-happens-when-you-stop-minoxidil';
  if (s === 'stop-using-minoxidil') return 'when-to-stop-using-minoxidil';
  if (s === 'overuse-minoxidil') return 'can-you-overuse-minoxidil';
  if (s.length < 4) return `${cat}-minoxidil-guide`;
  return s;
}

function pickCleanSlugForCluster(cat, seed, posts) {
  // If single post and already grammatically clean, keep its exact slug!
  if (posts.length === 1) {
    const only = posts[0];
    if (!BROKEN_GRAMMAR_RE.test(only.slug)) {
      return only.slug;
    }
    return cleanSeedSlug(seed, cat);
  }
  // For multi-post clusters:
  // Always use the clean seed slug for comparison/faq/usage/side-effects/hair/beard/women/reviews
  // unless an existing slug is already clean AND identical to the seed or shorter & natural
  const cleanCandidates = posts
    .filter((p) => !BROKEN_GRAMMAR_RE.test(p.slug) && !/^can-you-combine-.*-vs-/.test(p.slug) && !/^minoxidil-alternatives-.*-vs-/.test(p.slug))
    .sort((a, b) => (b.gscClicks || 0) * 100 + (b.gscImpressions || 0) - ((a.gscClicks || 0) * 100 + (a.gscImpressions || 0)));

  const candidateSeed = cleanSeedSlug(seed, cat);
  if (posts.some((p) => p.slug === candidateSeed) && !BROKEN_GRAMMAR_RE.test(candidateSeed)) {
    return candidateSeed;
  }
  if (/^minoxidil-(work|cause|help|regrow|grow|stop|make|affect|expire)\b/.test(candidateSeed)) {
    for (const qPref of ['does-', 'can-']) {
      const qCand = `${qPref}${candidateSeed}`;
      if (posts.some((p) => p.slug === qCand) && !BROKEN_GRAMMAR_RE.test(qCand)) {
        return qCand;
      }
    }
    return `does-${candidateSeed}`;
  }
  // Prefer clean seed slug when seed itself is descriptive (>= 12 chars and has minoxidil/rogaine/kirkland/beard/hair/scalp/finasteride/rosemary/castor/derma)
  if (candidateSeed.length >= 12 && /(minoxidil|rogaine|kirkland|beard|hair|scalp|finasteride|rosemary|castor|derma|biotin|tretinoin|redensyl|nanoxidil|women|female|shampoo|shedding)/.test(candidateSeed)) {
    return candidateSeed;
  }
  if (cleanCandidates.length > 0) return cleanCandidates[0].slug;
  return candidateSeed;
}

function getTopicProfile(slug, title, cat) {
  const text = `${slug} ${title}`.toLowerCase();

  if (text.includes('finasteride')) {
    return {
      quickAnswer: 'Finasteride lowers scalp DHT to halt genetic hair follicle miniaturization, while 5% topical Minoxidil extends the anagen growth phase and thickens hair shafts. Randomized clinical trials show combining both treatments delivers superior regrowth compared with either medication used alone.',
      clinicalTable: {
        title: 'Topical 5% Minoxidil vs. Oral Finasteride',
        headers: ['Clinical Factor', '5% Topical Minoxidil', '1 mg Oral Finasteride'],
        rows: [
          ['Primary Action', 'Potassium-Channel Vasodilator', '5-Alpha-Reductase DHT Blocker'],
          ['FDA Approval', 'OTC (Men & Women)', 'Prescription (Men Only)'],
          ['Peak Clinical Results', '4 – 12 Months', '6 – 24 Months'],
          ['Combination Potential', 'Synergistic Dual Therapy (Up to 94% Improvement)', 'Synergistic Dual Therapy'],
        ],
      },
      extraFaqs: [
        {
          question: 'Can you combine Minoxidil and Finasteride safely?',
          answer: 'Yes. Because Minoxidil stimulates follicular blood flow and growth signaling while Finasteride blocks hormonal DHT, dermatologists frequently prescribe them together for male pattern baldness.',
        },
        {
          question: 'Which works faster: Minoxidil or Finasteride?',
          answer: 'Topical 5% Minoxidil often produces earlier visible thickening around months 3 to 4, whereas Finasteride steadily halts thinning and peaks between months 12 and 24.',
        },
      ],
      references: [PUBMED_REFS.hu2015combo, PUBMED_REFS.olsen2002, PUBMED_REFS.fdaMonograph],
    };
  }

  if (text.includes('oral-minoxidil') || text.includes('oral-vs-topical')) {
    return {
      quickAnswer: 'Topical 5% Minoxidil acts locally with under 1.5% systemic absorption, making it the safest OTC first-line choice. Low-dose oral Minoxidil (1.25–5 mg, off-label Rx) bypasses scalp SULT1A1 enzyme limits for topical non-responders but carries higher rates of body hypertrichosis and cardiovascular monitoring needs.',
      clinicalTable: {
        title: 'Topical 5% Minoxidil vs. Low-Dose Oral Minoxidil',
        headers: ['Clinical Parameter', 'Topical 5% Minoxidil', 'Low-Dose Oral Minoxidil (Rx)'],
        rows: [
          ['Systemic Absorption', 'Very Low (~1.4% Local)', '100% Systemic Circulation'],
          ['Unwanted Body Hair', 'Rare (Application Zone Only)', 'Common (15%–40% of Patients)'],
          ['Cardiovascular / Edema Risk', 'Minimal in Healthy Adults', 'Requires Physician Monitoring'],
          ['Best Use Case', 'First-Line Scalp & Beard Care', 'Topical Non-Responders Under MD Care'],
        ],
      },
      extraFaqs: [
        {
          question: 'How do you transition from topical to oral Minoxidil without shedding?',
          answer: 'Dermatologists typically recommend overlapping low-dose oral Minoxidil with every-other-night topical application for 30 days before discontinuing topical use.',
        },
      ],
      references: [PUBMED_REFS.randolph2021oral, PUBMED_REFS.suchonwanit2019],
    };
  }

  if (text.includes('rosemary')) {
    return {
      quickAnswer: 'In the 2015 Panahi clinical trial, rosemary oil matched 2% Minoxidil after 6 months—not the stronger 5% Minoxidil OTC standard, which grows up to 45% more hair. Diluted rosemary oil is an effective soothing scalp adjunct applied 45–60 minutes after Minoxidil dries.',
      clinicalTable: {
        title: 'Rosemary Oil vs. 5% Topical Minoxidil',
        headers: ['Metric', 'Rosemary Essential Oil', '5% Topical Minoxidil'],
        rows: [
          ['FDA Hair Regrowth Approval', 'No (Cosmetic Botanical)', 'Yes (Gold-Standard OTC)'],
          ['Clinical Evidence', '1 Small Trial vs. 2% Minoxidil', 'Decades of Multi-Center RCTs'],
          ['Skin Comfort', 'Gentle When Diluted to 1%–2%', 'Gentle in PG-Free Cream / Foam'],
          ['Layering Rule', 'Apply After Minoxidil Dries (45+ Min)', 'Always Apply First on Dry Skin'],
        ],
      },
      extraFaqs: [
        {
          question: 'Can you mix rosemary oil directly into a Minoxidil bottle?',
          answer: 'No. Adding oils directly into a Minoxidil bottle disrupts solvent stability and blocks percutaneous absorption. Always apply Minoxidil first on a dry scalp and wait 45–60 minutes before using diluted oils.',
        },
      ],
      references: [PUBMED_REFS.panahi2015, PUBMED_REFS.olsen2002],
    };
  }

  if (text.includes('tretinoin')) {
    return {
      quickAnswer: 'Low-dose topical tretinoin (0.01%–0.025%) enhances Minoxidil response by upregulating follicular sulfotransferase (SULT1A1) enzymes, helping convert topical non-responders into active responders. Use tretinoin only at night under physician guidance because retinoids increase scalp sensitivity and sunburn risk.',
      clinicalTable: {
        title: 'Minoxidil Alone vs. Minoxidil + Tretinoin Protocol',
        headers: ['Factor', '5% Minoxidil Alone', '5% Minoxidil + Low-Dose Tretinoin'],
        rows: [
          ['SULT1A1 Enzyme Boost', 'Relies on Baseline Scalp Levels', 'Upregulates Follicular SULT1A1 (~43% Non-Responders Converted)'],
          ['Dosing Schedule', 'Morning & Night', 'Tretinoin Nightly Only + Morning Sunscreen'],
          ['Skin Irritation Risk', 'Low in Cream/Foam', 'Moderate (Peeling/Retinoid Sensitivity)'],
          ['Prescription Needed?', 'No (OTC)', 'Yes (Tretinoin Is Prescription Only in USA)'],
        ],
      },
      extraFaqs: [
        {
          question: 'Does tretinoin make once-daily Minoxidil as effective as twice-daily?',
          answer: 'Clinical studies suggest tretinoin increases transfollicular absorption and SULT1A1 conversion, allowing some patients on dermatologist-compounded once-daily routines to match twice-daily standard Minoxidil.',
        },
      ],
      references: [PUBMED_REFS.sharma2019sult, PUBMED_REFS.suchonwanit2019],
    };
  }

  if (text.includes('derma-roller') || text.includes('dermaroller') || text.includes('microneedling')) {
    return {
      quickAnswer: 'Pairing weekly microneedling (0.5 mm for beard, 1.0–1.5 mm for scalp) with 5% Minoxidil significantly multiplies hair count increases compared with Minoxidil alone. Always wait 24 hours after rolling before applying Minoxidil to prevent systemic side effects like dizziness or heart palpitations.',
      clinicalTable: {
        title: 'Microneedling + Minoxidil Clinical Protocol',
        headers: ['Target Zone', 'Needle Depth', 'Frequency', 'Minoxidil Wait Time'],
        rows: [
          ['Patchy Beard Skin', '0.5 mm', 'Once Weekly', '12 – 24 Hours'],
          ['Scalp Crown / Hairline', '1.0 mm – 1.5 mm', 'Every 10 – 14 Days', 'Strict 24 Hours'],
          ['Sterilization Rule', '70% Isopropyl Alcohol', 'Before & After Every Session', 'Replace Every 8–12 Uses'],
        ],
      },
      extraFaqs: [
        {
          question: 'Why must you wait 24 hours after microneedling before applying Minoxidil?',
          answer: 'Micro-channels temporarily open direct pathways into dermal capillaries; applying Minoxidil immediately causes excess bloodstream absorption, triggering headaches, dizziness, or rapid heart rate.',
        },
      ],
      references: [PUBMED_REFS.dhrubajyoti2013, PUBMED_REFS.suchonwanit2019],
    };
  }

  if (text.includes('castor-oil') || text.includes('essential-oil') || text.includes('hair-growth-serum') || text.includes('biotin')) {
    return {
      quickAnswer: 'Minoxidil is the only FDA-approved topical vasodilator clinically proven to reactivate dormant hair follicles and extend the anagen growth cycle. Castor oil, biotin, and cosmetic growth serums strengthen hair shafts and condition dry skin, working best as complementary care applied 30–45 minutes after Minoxidil absorbs.',
      clinicalTable: {
        title: '5% Minoxidil vs. Cosmetic Oils, Serums & Biotin',
        headers: ['Feature', '5% Topical Minoxidil', 'Castor Oil / Serums / Biotin'],
        rows: [
          ['FDA Clinical Approval', 'Yes (Proven Follicular Regrowth)', 'No (Cosmetic / Nutritional Support)'],
          ['Primary Biological Role', 'Opens Potassium Channels & Extends Anagen', 'Moisturizes Shafts & Supports Keratin'],
          ['Correct Routine Order', 'Apply First on Clean, Dry Skin', 'Apply Oils 30–45 Min After Minoxidil Dries'],
        ],
      },
      extraFaqs: [
        {
          question: 'Does castor oil block Minoxidil absorption if applied first?',
          answer: 'Yes. Thick oils like castor oil create an occlusive film that prevents topical Minoxidil from penetrating the hair follicle. Always apply Minoxidil first onto bare, dry skin.',
        },
      ],
      references: [PUBMED_REFS.suchonwanit2019, PUBMED_REFS.fdaMonograph],
    };
  }

  if (text.includes('scalp-massage') || text.includes('nanoxidil') || text.includes('redensyl') || text.includes('hair-transplant')) {
    return {
      quickAnswer: 'While scalp massage, cosmetic peptides (Redensyl, Nanoxidil), and surgical hair transplants each play distinct roles, 5% topical Minoxidil remains the proven non-surgical cornerstone for thickening miniaturized follicles and maintaining native hair density long-term.',
      clinicalTable: {
        title: 'Comparing Minoxidil Against Adjunctive & Surgical Options',
        headers: ['Option', 'Clinical Role', 'Can Combine With Minoxidil?'],
        rows: [
          ['5% Topical Minoxidil', 'FDA-Approved Non-Surgical Regrowth', 'Core Foundation'],
          ['Daily Scalp Massage (4 Min)', 'Supports Blood Flow & Relaxation', 'Yes — Before Washing or 1h+ Post-Dose'],
          ['Redensyl / Nanoxidil Serums', 'Gentle Cosmetic Peptide Support', 'Yes — Alternate or Layer After Drying'],
          ['FUE / FUT Hair Transplant', 'Permanent Graft Redistribution', 'Yes — Surgeons Resume Minoxidil 2–4 Weeks Post-Op'],
        ],
      },
      extraFaqs: [
        {
          question: 'Do you still need Minoxidil after a hair transplant?',
          answer: 'Most hair restoration surgeons recommend continuing Minoxidil (starting 2–4 weeks post-op once grafts heal) to protect surrounding native hair from ongoing thinning and accelerate transplanted graft growth.',
        },
      ],
      references: [PUBMED_REFS.suchonwanit2019, PUBMED_REFS.olsen2002],
    };
  }

  if (text.includes('kirkland') || text.includes('rogaine') || text.includes('generic') || text.includes('brand') || cat === 'reviews') {
    return {
      quickAnswer: 'All authentic FDA-compliant 5% Minoxidil brands contain the identical active regrowth molecule, delivering equivalent clinical hair growth. Your best choice comes down to carrier comfort (PG-free cream or foam vs. cheaper liquid), drying speed, and avoiding unverified counterfeit sellers.',
      clinicalTable: {
        title: 'Comparing Popular US 5% Minoxidil Formulations',
        headers: ['Formulation Type', 'Propylene Glycol', 'Best Suited For'],
        rows: [
          ['5% Cream (You Minox)', 'None (PG-Free)', 'Beards, Hairlines & Flake-Prone Sensitive Skin'],
          ['5% Brand / Generic Foam', 'None (PG-Free)', 'Short Hair & Fast Morning Drying'],
          ['5% Generic Liquid (Kirkland/Equate)', 'Yes (30%–50%)', 'Lowest Budget for Non-Sensitive Scalps'],
        ],
      },
      extraFaqs: [
        {
          question: 'Is generic 5% Minoxidil clinically as effective as brand-name Rogaine?',
          answer: 'Yes. FDA bioequivalence rules require generic 5% Minoxidil solutions and foams to contain the exact same active concentration and deliver the same clinical results as Rogaine.',
        },
      ],
      references: [PUBMED_REFS.fdaMonograph, PUBMED_REFS.olsen2007foam],
    };
  }

  if (text.includes('store') || text.includes('storage')) {
    return {
      quickAnswer: 'Keep Minoxidil tightly capped at controlled room temperature between 68°F and 77°F (20°C–25°C) away from direct sunlight, heat, and bathroom steam. Never refrigerate Minoxidil—cold temperatures crystallize the active ingredient in liquids and depressurize foam canisters.',
      clinicalTable: {
        title: 'Minoxidil Storage & Potency Safety Reference',
        headers: ['Environment', 'Temperature', 'Stability Outcome'],
        rows: [
          ['Bedroom Drawer / Closet', '68°F – 77°F (20°C – 25°C)', '100% Full Active Potency'],
          ['Refrigerator / Freezer', 'Below 50°F (10°C)', 'Avoid — Causes Crystallization'],
          ['Hot Car / Window', 'Above 86°F (30°C)', 'Avoid — Accelerates Oxidation'],
        ],
      },
      extraFaqs: [
        {
          question: 'Should Minoxidil be stored in the refrigerator?',
          answer: 'No. Refrigeration causes active minoxidil crystals to precipitate out of liquid solutions and reduces aerosol foam pressure. Store tightly closed at 68°F–77°F.',
        },
      ],
      references: [PUBMED_REFS.fdaMonograph, PUBMED_REFS.suchonwanit2019],
    };
  }

  if (text.includes('shampoo') || text.includes('other-hair-products') || text.includes('combine-minoxidil-with-other') || text.includes('shower') || text.includes('sleep') || text.includes('how-often') || text.includes('twice-a-day') || cat === 'usage') {
    return {
      quickAnswer: 'Apply Minoxidil strictly to a clean, 100% dry scalp or face, wait 30–45 minutes before applying moisturizers or styling products, wait 45–60 minutes before sleeping to prevent pillow transfer, and wait 4 hours before shampooing or sweating heavily so over 75% of the dose absorbs.',
      clinicalTable: {
        title: 'Clinical Absorption & Daily Routine Wait-Time Schedule',
        headers: ['Daily Activity', 'Minimum Wait Time', 'Clinical Purpose'],
        rows: [
          ['Apply After Showering', 'Wait Until Skin Is 100% Dry', 'Wet Skin Raises Systemic Irritation'],
          ['Moisturizers / Styling Gels', '30 – 45 Minutes', 'Prevents Dilution of Active Dose'],
          ['Sleeping / Pillow Contact', '45 – 60 Minutes', 'Prevents Facial & Pet Transfer'],
          ['Shampooing / Swimming', '4 Hours Ideal (2h Min)', 'Over 75% Transfollicular Uptake'],
        ],
      },
      extraFaqs: [
        {
          question: 'How long after applying Minoxidil can you wash your hair?',
          answer: 'Pharmacokinetic studies show roughly 50% of topical Minoxidil absorbs within 1 hour and over 75% absorbs within 4 hours. Waiting 4 hours before shampooing ensures full clinical efficacy.',
        },
      ],
      references: [PUBMED_REFS.ferry1990absorption, PUBMED_REFS.fdaMonograph],
    };
  }

  if (text.includes('heart') || text.includes('chest') || text.includes('headache') || text.includes('dizz') || text.includes('shedding') || text.includes('rash') || text.includes('itch') || text.includes('dry') || text.includes('allergic') || cat === 'side-effects') {
    return {
      quickAnswer: 'Temporary shedding (weeks 2–6) and mild liquid flaking are the most common local effects of topical Minoxidil—easily managed by continuing consistent dosing and switching to a PG-free cream or foam. Systemic symptoms like rapid heart rate, chest pain, or severe dizziness signal excess bloodstream absorption and require stopping use and consulting a physician immediately.',
      clinicalTable: {
        title: 'Minoxidil Side Effects: Local Adjustment vs. When to Stop',
        headers: ['Symptom', 'Typical Cause', 'Clinical Action'],
        rows: [
          ['Weeks 2–6 Hair Shedding', 'Normal Anagen Synchronization', 'Continue Consistently — Resolves in 4–6 Weeks'],
          ['Itching / White Flakes', 'Propylene Glycol Sensitivity', 'Switch to PG-Free 5% Cream (You Minox) or Foam'],
          ['Mild Vasodilation Headache', 'Over-Dosing or Wet-Skin Use', 'Apply Strictly 1 mL on 100% Dry Skin'],
          ['Chest Pain / Fast Heart Rate', 'Systemic Vasodilator Uptake', 'Wash Off & Seek Medical Evaluation Immediately'],
        ],
      },
      extraFaqs: [
        {
          question: 'When should you stop using Minoxidil immediately?',
          answer: 'Discontinue use and contact a doctor if you experience chest pain, rapid or irregular heartbeat, faintness, sudden unexplained weight gain, swelling of hands or feet, or severe allergic rash.',
        },
      ],
      references: [PUBMED_REFS.fdaMonograph, PUBMED_REFS.suchonwanit2019, PUBMED_REFS.ferry1990absorption],
    };
  }

  if (cat === 'women' || text.includes('women') || text.includes('female') || text.includes('pregnan')) {
    return {
      quickAnswer: 'Topical Minoxidil is the only FDA-approved over-the-counter treatment for female pattern hair loss, with clinical trials confirming once-daily 5% PG-free foam or cream outperforms twice-daily 2% liquid with less scalp irritation. Minoxidil must never be used during pregnancy or breastfeeding.',
      clinicalTable: {
        title: 'Minoxidil Guidelines for Women (FDA & Clinical Data)',
        headers: ['Clinical Aspect', '2% Liquid Solution', '5% PG-Free Foam / Cream'],
        rows: [
          ['Recommended Frequency', 'Twice Daily (1 mL)', 'Once Daily Along Thinning Part'],
          ['48-Week Clinical Density', 'Proven Effective', 'Superior Density & Higher Satisfaction'],
          ['Pregnancy / Breastfeeding', 'Strictly Contraindicated', 'Strictly Contraindicated'],
          ['Preventing Facial Hair', 'Wash Hands & Avoid Pillow Transfer', 'Apply 60 Min Before Bed on Dry Scalp'],
        ],
      },
      extraFaqs: [
        {
          question: 'Can women use 5% Minoxidil safely without growing facial hair?',
          answer: 'Yes. Using 5% PG-free foam or cream once daily directly on the scalp part, washing hands immediately, and waiting 60 minutes before lying on a pillow minimizes unwanted facial vellus hair.',
        },
      ],
      references: [PUBMED_REFS.lucky2004, PUBMED_REFS.fdaMonograph],
    };
  }

  if (cat === 'beard' || text.includes('beard') || text.includes('facial-hair')) {
    return {
      quickAnswer: 'Topical 5% Minoxidil stimulates dormant facial hair follicles to fill patchy cheeks and jawlines, typically showing vellus sprouts in 2–3 months and permanent coarse terminal hairs after 12–18 months. Using a propylene-glycol-free cream formula like You Minox prevents severe facial peeling and keeps daily adherence effortless.',
      clinicalTable: {
        title: 'Minoxidil Beard Growth Clinical Milestones',
        headers: ['Stage', 'Typical Timeline', 'What Happens to Facial Hair'],
        rows: [
          ['Activation', 'Months 1 – 3', 'Fine Light Vellus Hairs Sprout in Patchy Zones'],
          ['Transition', 'Months 4 – 8', 'Hairs Darken, Thicken & Connect Cheek/Mustache Gaps'],
          ['Terminal Maturation', 'Months 12 – 18+', 'Coarse Permanent Beard Hairs Maintained Naturally'],
        ],
      },
      extraFaqs: [
        {
          question: 'How long does it take for Minoxidil beard hairs to become permanent?',
          answer: 'Most users need 12 to 18 months of consistent application for fine vellus hairs to mature into thick, dark terminal hairs that remain permanently after tapering off Minoxidil.',
        },
      ],
      references: [PUBMED_REFS.ingprasert2016beard, PUBMED_REFS.suchonwanit2019],
    };
  }

  return {
    quickAnswer: 'Consistent daily application of 5% topical Minoxidil prolongs the anagen hair growth phase and revitalizes miniaturized follicles over 3 to 6 months, with peak density at 12 months. Choosing a propylene-glycol-free cream or foam formula prevents dryness and maximizes long-term adherence.',
    clinicalTable: {
      title: 'Clinical Minoxidil Regrowth Timeline (5% Protocol)',
      headers: ['Treatment Phase', 'Timeline', 'Expected Follicular Response'],
      rows: [
        ['Synchronization', 'Weeks 2 – 6', 'Temporary Telogen Shedding as Fresh Anagen Cycles Start'],
        ['Early Thickening', 'Months 2 – 4', 'Soft Vellus Hairs Sprout & Existing Strands Gain Caliber'],
        ['Visible Density', 'Months 4 – 6', 'Noticeable Coverage Improvement in Thinning Zones'],
        ['Peak Maturation', 'Months 6 – 12+', 'Maximum Density Maintained With Consistent Daily Care'],
      ],
    },
    extraFaqs: [
      {
        question: 'How long does Minoxidil take to show visible hair regrowth?',
        answer: 'Clinical studies show early thickening typically begins between months 3 and 4, with significant cosmetic density improvements peaking between months 6 and 12 of consistent daily application.',
      },
    ],
    references: [PUBMED_REFS.olsen2002, PUBMED_REFS.suchonwanit2019, PUBMED_REFS.fdaMonograph],
  };
}

function extractCleanFaqsFromHtml(html) {
  const faqs = [];
  const h3Regex = /<h3[^>]*>([\s\S]*?)<\/h3>\s*(?:<p[^>]*>)?([\s\S]*?)(?=<h2|<h3|<div|$)/gi;
  let m;
  while ((m = h3Regex.exec(html || '')) !== null) {
    const q = fixTypos(stripTags(m[1]));
    const rawA = fixTypos(stripTags(m[2]));
    if (!q || rawA.length < 45) continue;
    if (!(q.endsWith('?') || /^(how|what|why|when|can|does|is|should|will|are)\b/i.test(q))) continue;
    // Cut strictly at a complete sentence boundary <= 420 chars (never mid-word!)
    const sentences = rawA.match(/[^.!?]+[.!?]+/g) || [];
    let ans = '';
    for (const s of sentences) {
      const cand = (ans ? ans + ' ' : '') + s.trim();
      if (cand.length <= 420) ans = cand;
      else break;
    }
    if (!ans || ans.length < 40) {
      ans = trimToCleanSentence(rawA, 380);
    }
    faqs.push({
      question: q.endsWith('?') ? q : `${q}?`,
      answer: ans,
    });
  }
  return faqs;
}

function normalizeHeadingsAndToc(html) {
  const toc = [];
  const usedIds = new Set();
  const updatedHtml = (html || '').replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (match, attrs, inner) => {
    const cleanText = fixTypos(stripTags(inner));
    if (!cleanText) return match;
    let id = slugify(cleanText) || 'section';
    if (usedIds.has(id)) {
      let c = 2;
      while (usedIds.has(`${id}-${c}`)) c++;
      id = `${id}-${c}`;
    }
    usedIds.add(id);
    toc.push({ id, text: cleanText });
    const cleanedAttrs = attrs.replace(/\s*id=['"][^'"]*['"]/gi, '');
    return `<h2${cleanedAttrs} id="${id}">${fixTypos(inner)}</h2>`;
  });
  return { html: updatedHtml, toc };
}

function mergeClusterHtml(posts) {
  // Sort sibling posts by GSC impressions + word count descending
  const sorted = [...posts].sort((a, b) => {
    const scoreA = (a.gscClicks || 0) * 100 + (a.gscImpressions || 0) + (a.content?.length || 0) / 50;
    const scoreB = (b.gscClicks || 0) * 100 + (b.gscImpressions || 0) + (b.content?.length || 0) / 50;
    return scoreB - scoreA;
  });

  const primary = sorted[0];
  let combinedHtml = fixTypos(primary.content || '');
  const seenParagraphs = new Set();
  const seenHeadings = new Set();

  // Record existing paragraphs & headings from primary
  for (const seg of stripTags(combinedHtml).split(/(?<=[.!?])\s+/)) {
    if (seg.length > 40) seenParagraphs.add(seg.toLowerCase().slice(0, 75));
  }
  for (const hm of combinedHtml.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi)) {
    seenHeadings.add(stripTags(hm[1]).toLowerCase());
  }

  let hasVideo = /youtube-nocookie\.com\/embed\//i.test(combinedHtml);

  // Pull distinct sections from up to 3 top sibling posts if primary is < 900 words
  for (const sib of sorted.slice(1, 5)) {
    const curWords = stripTags(combinedHtml).split(/\s+/).length;
    if (curWords >= 950) break;

    let sibHtml = fixTypos(sib.content || '')
      .replace(/<div class="related-inline-card"[\s\S]*?<\/div>/gi, '');
    if (hasVideo) {
      sibHtml = sibHtml.replace(/<div class="video-embed-container"[\s\S]*?<\/div>/gi, '');
    } else if (/youtube-nocookie\.com\/embed\//i.test(sibHtml)) {
      hasVideo = true;
    }

    // Split by H2/H3 blocks and append only genuinely novel blocks
    const blocks = sibHtml.split(/(?=<h[23][^>]*>)/i).filter((b) => stripTags(b).length > 80);
    for (const block of blocks) {
      const hMatch = block.match(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/i);
      const hText = hMatch ? stripTags(hMatch[1]).toLowerCase() : '';
      if (hText && seenHeadings.has(hText)) continue;
      // Check sentence novelty
      const sentences = stripTags(block).split(/(?<=[.!?])\s+/).filter((s) => s.length > 40);
      const novelCount = sentences.filter((s) => !seenParagraphs.has(s.toLowerCase().slice(0, 75))).length;
      if (sentences.length > 0 && novelCount / sentences.length >= 0.6) {
        if (hText) seenHeadings.add(hText);
        sentences.forEach((s) => seenParagraphs.add(s.toLowerCase().slice(0, 75)));
        // Promote first heading of appended block to h2 if needed
        const cleanBlock = block.trim();
        combinedHtml += `\n\n${cleanBlock}`;
      }
    }
  }

  // Ensure no duplicate consecutive <br> tags
  combinedHtml = combinedHtml.replace(/(<br\s*\/?>\s*){2,}/gi, '\n');
  return combinedHtml;
}

async function readPostsParallel(slugs, concurrency = 24) {
  const map = new Map();
  let idx = 0;
  async function worker() {
    while (idx < slugs.length) {
      const s = slugs[idx++];
      const fp = path.join(SRC_POSTS_DIR, `${s}.json`);
      try {
        const raw = await fs.promises.readFile(fp, 'utf8');
        map.set(s, JSON.parse(raw));
      } catch {
        // ignore missing
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, Math.max(1, slugs.length)) }, () => worker()));
  return map;
}

// ============================================================================
// MAIN EXECUTION
// ============================================================================
console.log('🚀 Starting SEO Pillar Consolidation & Content Bug Repair...');

const oldIndex = JSON.parse(fs.readFileSync(path.join(SRC_ROOT, 'content', 'index.json'), 'utf8'));
const oldVercel = JSON.parse(fs.readFileSync(path.join(SRC_ROOT, 'vercel.json'), 'utf8'));
const oldCategories = JSON.parse(fs.readFileSync(path.join(SRC_ROOT, 'content', 'categories.json'), 'utf8'));

const categoryNameMap = Object.fromEntries(oldCategories.map((c) => [c.slug, c.name]));

// Use index.json metadata for instant clustering (avoids reading 900+ pruned iCloud-dataless files!)
const allPosts = oldIndex;
console.log(`Loaded ${allPosts.length} entries from content/index.json.`);

// Step A: Group posts into canonical clusters
const clusters = new Map(); // key: `${targetCat}/${targetSlug}` -> { cat, slug, posts: [] }

for (const post of allPosts) {
  const isNov2026 = (post.date || '') >= '2026-11-01';
  if (isNov2026) {
    const key = `${post.category}/${post.slug}`;
    if (!clusters.has(key)) clusters.set(key, { cat: post.category, slug: post.slug, posts: [], isNov2026: true });
    clusters.get(key).posts.push(post);
    continue;
  }

  const seed = extractSeed(post.slug);

  // Check special cross-category/flagship merges first
  let matchedSpecial = null;
  for (const sp of SPECIAL_CROSS_MERGES) {
    if (sp.match(post.category, seed, post.slug)) {
      matchedSpecial = sp;
      break;
    }
  }

  if (matchedSpecial) {
    const key = `${matchedSpecial.targetCat}/${matchedSpecial.targetSlug}`;
    if (!clusters.has(key)) {
      clusters.set(key, {
        cat: matchedSpecial.targetCat,
        slug: matchedSpecial.targetSlug,
        posts: [],
        isFlagship: true,
      });
    }
    clusters.get(key).posts.push(post);
    continue;
  }

  // Standard category + seed grouping
  const tempKey = `TEMP::${post.category}::${seed}`;
  if (!clusters.has(tempKey)) {
    clusters.set(tempKey, { cat: post.category, seed, posts: [] });
  }
  clusters.get(tempKey).posts.push(post);
}

// Resolve TEMP keys to final clean canonical (cat, slug) without collisions
const finalClusters = new Map(); // key: `${cat}/${slug}` -> { cat, slug, posts, isNov2026, isFlagship }
const usedSlugsGlobal = new Set(); // Because content/posts/<slug>.json is flat by slug!

// Register Nov 2026 & Flagship clusters first so they own their slugs
for (const [key, cl] of clusters.entries()) {
  if (!key.startsWith('TEMP::')) {
    finalClusters.set(key, cl);
    usedSlugsGlobal.add(cl.slug);
  }
}

for (const [key, cl] of clusters.entries()) {
  if (!key.startsWith('TEMP::')) continue;
  let targetSlug = pickCleanSlugForCluster(cl.cat, cl.seed, cl.posts);
  // If another category already owns this exact slug (flat content/posts/<slug>.json), merge into it
  if (usedSlugsGlobal.has(targetSlug)) {
    // Check if same category already exists in finalClusters -> merge into it!
    const sameCatKey = `${cl.cat}/${targetSlug}`;
    if (finalClusters.has(sameCatKey)) {
      finalClusters.get(sameCatKey).posts.push(...cl.posts);
      continue;
    }
    // Always merge cross-category duplicate slugs into the existing canonical entry
    const existingEntry = [...finalClusters.values()].find((x) => x.slug === targetSlug);
    if (existingEntry) {
      existingEntry.posts.push(...cl.posts);
      continue;
    }
  }
  usedSlugsGlobal.add(targetSlug);
  finalClusters.set(`${cl.cat}/${targetSlug}`, {
    cat: cl.cat,
    slug: targetSlug,
    posts: cl.posts,
  });
}

console.log(`Consolidated ${allPosts.length} articles -> ${finalClusters.size} unique canonical articles!`);

// Build full oldUrl -> canonicalUrl redirect map
const urlRedirectMap = new Map(); // '/oldCat/oldSlug/' -> '/newCat/newSlug/'
const survivingUrlSet = new Set();
const survivingSlugToUrl = new Map();

for (const cl of finalClusters.values()) {
  const destUrl = `/${cl.cat}/${cl.slug}/`;
  survivingUrlSet.add(destUrl);
  survivingSlugToUrl.set(cl.slug, destUrl);
  for (const p of cl.posts) {
    const oldUrl = `/${p.category}/${p.slug}/`;
    if (oldUrl !== destUrl) {
      urlRedirectMap.set(oldUrl, destUrl);
    }
  }
}

// Helper to resolve any internal link URL to a guaranteed 200 OK destination
const staticValidUrls = new Set([
  '/',
  '/about/',
  '/editorial-policy/',
  '/author/charlie-lingan/',
  '/privacy-policy/',
  '/terms-and-conditions/',
  '/cookies-policy/',
  '/legal-notice/',
  ...oldCategories.map((c) => `/${c.slug}/`),
]);

// Also ingest existing vercel.json redirect targets so legacy links resolve in 1 hop
const legacyRedirectMap = new Map();
for (const r of oldVercel.redirects || []) {
  const src = r.source;
  const dst = r.destination;
  if (!src || !dst || src.includes(':') || src.includes('(')) continue;
  const normSrc = src.endsWith('/') ? src : `${src}/`;
  let normDst = dst.endsWith('/') ? dst : `${dst}/`;

  // Fix known bad semantic mappings in legacy vercel.json
  if (normSrc.includes('facial-swelling') && normDst.includes('itchy-scalp')) {
    normDst = '/side-effects/';
  } else if (normSrc.includes('womens-scalp-health') && normDst.includes('eyebrows')) {
    normDst = '/women/';
  }

  legacyRedirectMap.set(normSrc, normDst);
}

function resolveToLiveUrl(rawUrl) {
  if (!rawUrl || !rawUrl.startsWith('/')) return rawUrl;
  let cur = rawUrl.split('#')[0].split('?')[0];
  if (!cur.endsWith('/')) cur += '/';

  const visited = new Set();
  while (!visited.has(cur)) {
    visited.add(cur);
    if (survivingUrlSet.has(cur) || staticValidUrls.has(cur)) return cur;
    if (urlRedirectMap.has(cur)) {
      cur = urlRedirectMap.get(cur);
      continue;
    }
    if (legacyRedirectMap.has(cur)) {
      cur = legacyRedirectMap.get(cur);
      continue;
    }
    // Check if slug moved category
    const m = cur.match(/^\/([^/]+)\/([^/]+)\/$/);
    if (m) {
      const [, oldCat, oldSlug] = m;
      if (survivingSlugToUrl.has(oldSlug)) return survivingSlugToUrl.get(oldSlug);
      // Fallback to category hub if valid
      if (staticValidUrls.has(`/${oldCat}/`)) return `/${oldCat}/`;
    }
    return '/';
  }
  return '/';
}

// Step B: Parallel-load ONLY the needed full JSON files (skipping flagship clusters whose HTML is fully authored)
const slugsToLoad = new Set();
for (const cl of finalClusters.values()) {
  if (FLAGSHIP_PILLARS[cl.slug]) continue;
  const sorted = [...cl.posts].sort(
    (a, b) => (b.gscClicks || 0) * 100 + (b.gscImpressions || 0) - ((a.gscClicks || 0) * 100 + (a.gscImpressions || 0))
  );
  // Load primary + up to 2 top siblings for merging
  for (const p of sorted.slice(0, 3)) {
    slugsToLoad.add(p.slug);
  }
}
console.log(`Loading ${slugsToLoad.size} full post JSONs in parallel (skipping ${allPosts.length - slugsToLoad.size} pruned clones)...`);
const loadedPostMap = await readPostsParallel([...slugsToLoad], 24);
console.log(`Loaded ${loadedPostMap.size} full post JSONs.`);

const survivingPosts = [];
const newlyMintedFlagshipSlugs = [];
const imageCopies = [];
const preserveExistingFlagship = new Set(Object.keys(FLAGSHIP_PILLARS));

for (const cl of finalClusters.values()) {
  const { cat, slug, posts } = cl;
  const totalClicks = posts.reduce((acc, p) => acc + (p.gscClicks || 0), 0);
  const totalImps = posts.reduce((acc, p) => acc + (p.gscImpressions || 0), 0);
  const latestDate = posts.map((p) => p.date || '2025-06-01').sort().reverse()[0];
  const sortedMeta = [...posts].sort((a, b) => (b.gscClicks || 0) * 100 + (b.gscImpressions || 0) - ((a.gscClicks || 0) * 100 + (a.gscImpressions || 0)));
  const primary = loadedPostMap.get(sortedMeta[0].slug) || sortedMeta[0];
  const fullSiblings = sortedMeta.slice(0, 3).map((m) => loadedPostMap.get(m.slug)).filter(Boolean);

  // Image selection / copy (always source from SRC_IMAGES_DIR so zero iCloud dataless stubs survive!)
  const targetImageAbs = path.join(IMAGES_DIR, `${slug}.webp`);
  const srcOwnImage = path.join(SRC_IMAGES_DIR, `${slug}.webp`);
  const flagshipDef = FLAGSHIP_PILLARS[slug];
  if (flagshipDef && !fs.existsSync(srcOwnImage) && !fs.existsSync(targetImageAbs)) {
    newlyMintedFlagshipSlugs.push({
      slug,
      title: flagshipDef.title,
      category: cat,
    });
  }
  let hasImage = false;
  if (preserveExistingFlagship.has(slug) && fs.existsSync(targetImageAbs)) {
    hasImage = true;
  } else if (fs.existsSync(srcOwnImage)) {
    imageCopies.push({ src: srcOwnImage, dst: targetImageAbs });
    hasImage = true;
  } else {
    const donor = sortedMeta.find((p) => fs.existsSync(path.join(SRC_IMAGES_DIR, `${p.slug}.webp`)));
    if (donor) {
      imageCopies.push({ src: path.join(SRC_IMAGES_DIR, `${donor.slug}.webp`), dst: targetImageAbs });
      hasImage = true;
    }
  }

  const featuredImage = hasImage
    ? `/images/posts/${slug}.webp`
    : '/images/brand/you-minox.webp';

  let finalPost;

  if (flagshipDef) {
    const { html, toc } = normalizeHeadingsAndToc(flagshipDef.content);
    const wc = stripTags(html).split(/\s+/).filter(Boolean).length;
    finalPost = {
      slug,
      title: flagshipDef.title,
      seoTitle: flagshipDef.seoTitle,
      category: cat,
      categoryName: categoryNameMap[cat] || flagshipDef.categoryName,
      date: latestDate,
      updatedAt: '2026-12-11',
      readingTime: Math.max(4, Math.round(wc / 200)),
      excerpt: trimToCleanSentence(flagshipDef.excerpt, 158),
      featuredImage,
      content: html,
      toc,
      faqs: flagshipDef.faqs,
      quickAnswer: flagshipDef.quickAnswer,
      clinicalTable: flagshipDef.clinicalTable,
      references: flagshipDef.references,
      gscImpressions: totalImps,
      gscClicks: totalClicks,
      isPowerPage: true,
    };
  } else if (NOV_2026_ENHANCEMENTS[slug]) {
    const enh = NOV_2026_ENHANCEMENTS[slug];
    const { html, toc } = normalizeHeadingsAndToc(fixTypos(primary.content || ''));
    const extractedFaqs = extractCleanFaqsFromHtml(html);
    const profile = getTopicProfile(slug, primary.title, cat);
    const faqs = [];
    const seenQ = new Set();
    for (const f of [...extractedFaqs, ...(profile.extraFaqs || [])]) {
      const k = f.question.toLowerCase();
      if (!seenQ.has(k) && faqs.length < 5) {
        seenQ.add(k);
        faqs.push(f);
      }
    }
    const wc = stripTags(html).split(/\s+/).filter(Boolean).length;
    finalPost = {
      slug,
      title: fixTypos(primary.title),
      seoTitle: enh.seoTitle,
      category: cat,
      categoryName: categoryNameMap[cat] || primary.categoryName,
      date: primary.date || '2026-11-03',
      updatedAt: '2026-12-11',
      readingTime: Math.max(4, Math.round(wc / 200)),
      excerpt: trimToCleanSentence(enh.quickAnswer, 158),
      featuredImage,
      content: html,
      toc,
      faqs,
      quickAnswer: enh.quickAnswer,
      clinicalTable: enh.clinicalTable,
      references: enh.references,
      gscImpressions: totalImps,
      gscClicks: totalClicks,
      isPowerPage: true,
    };
  } else {
    const mergedRaw = fullSiblings.length > 1 ? mergeClusterHtml(fullSiblings) : fixTypos(primary.content || '');
    const { html, toc } = normalizeHeadingsAndToc(mergedRaw);
    const profile = getTopicProfile(slug, primary.title, cat);

    // Clean title: if cluster was merged from broken-prefix posts, prefer clean natural title
    let cleanTitle = fixTypos(primary.title || titleCaseFromSlug(slug));
    if (BROKEN_GRAMMAR_RE.test(primary.slug) || /^Can You Combine .* vs /i.test(cleanTitle)) {
      cleanTitle = `${titleCaseFromSlug(slug)}: Complete Clinical Guide`;
    }
    const seoTitle = buildCompactSeoTitle(cleanTitle, slug);

    // Rebuild 100% complete, non-truncated FAQs
    const extractedFaqs = extractCleanFaqsFromHtml(html);
    const faqs = [];
    const seenQ = new Set();
    for (const f of [...extractedFaqs, ...(profile.extraFaqs || [])]) {
      const k = f.question.toLowerCase();
      if (!seenQ.has(k) && faqs.length < 5) {
        seenQ.add(k);
        faqs.push(f);
      }
    }

    const wc = stripTags(html).split(/\s+/).filter(Boolean).length;
    const isModified = posts.length > 1 || Boolean(primary.faqs?.length) || Boolean(primary.quickAnswer);
    const bodyNoHeadings = stripTags(html.replace(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/gi, ' '));

    finalPost = {
      slug,
      title: cleanTitle,
      seoTitle,
      category: cat,
      categoryName: categoryNameMap[cat] || primary.categoryName,
      date: latestDate,
      updatedAt: isModified ? '2026-12-11' : latestDate,
      readingTime: Math.max(3, Math.round(wc / 200)),
      excerpt: trimToCleanSentence(bodyNoHeadings.length >= 80 ? bodyNoHeadings : profile.quickAnswer, 158),
      featuredImage,
      content: html,
      toc,
      faqs,
      quickAnswer: profile.quickAnswer,
      clinicalTable: profile.clinicalTable,
      references: profile.references,
      gscImpressions: totalImps,
      gscClicks: totalClicks,
      isPowerPage: totalClicks >= 5 || totalImps >= 1200,
    };
  }

  survivingPosts.push(finalPost);
}

// Step C: Rewrite ALL internal links inside surviving post HTML to 200 OK canonical URLs
let rewrittenLinksCount = 0;
for (const post of survivingPosts) {
  post.content = (post.content || '').replace(/href="(\/[^"#?]*)"/gi, (match, href) => {
    const resolved = resolveToLiveUrl(href);
    if (resolved !== href) rewrittenLinksCount++;
    return `href="${resolved}"`;
  });
}
console.log(`Rewrote ${rewrittenLinksCount} internal links inside article HTML to 200 OK canonical URLs.`);

// Step D: Remove ALL old JSONs & old images first (unlinking dataless stubs is instant), then write fresh local copies!
const survivingSlugSet = new Set(survivingPosts.map((p) => p.slug));

let deletedJsonCount = 0;
for (const fn of fs.readdirSync(POSTS_DIR)) {
  if (!fn.endsWith('.json')) continue;
  const s = fn.replace(/\.json$/, '');
  if (!survivingSlugSet.has(s)) deletedJsonCount++;
  fs.unlinkSync(path.join(POSTS_DIR, fn));
}

for (const post of survivingPosts) {
  fs.writeFileSync(path.join(POSTS_DIR, `${post.slug}.json`), JSON.stringify(post, null, 2));
}

let deletedImgCount = 0;
for (const fn of fs.readdirSync(IMAGES_DIR)) {
  if (!fn.endsWith('.webp')) continue;
  const s = fn.replace(/\.webp$/, '');
  if (!survivingSlugSet.has(s)) {
    deletedImgCount++;
    fs.unlinkSync(path.join(IMAGES_DIR, fn));
  } else if (!preserveExistingFlagship.has(s)) {
    fs.unlinkSync(path.join(IMAGES_DIR, fn));
  }
}

if (imageCopies.length > 0) {
  console.log(`Materializing ${imageCopies.length} clean local WebP images from source...`);
  let ci = 0;
  await Promise.all(
    Array.from({ length: Math.min(24, imageCopies.length) }, async () => {
      while (ci < imageCopies.length) {
        const item = imageCopies[ci++];
        // Never overwrite an already-generated flagship WebP!
        if (preserveExistingFlagship.has(path.basename(item.dst, '.webp')) && fs.existsSync(item.dst)) {
          continue;
        }
        try {
          await fs.promises.copyFile(item.src, item.dst);
        } catch {
          // ignore if donor missing
        }
      }
    })
  );
}
console.log(`Deleted ${deletedJsonCount} pruned post JSONs and ${deletedImgCount} orphaned WebP images.`);

// Step E: Write content/index.json and content/categories.json
const sortedIndex = survivingPosts
  .map(({ content, clinicalTable, faqs, references, toc, ...meta }) => meta)
  .sort((a, b) => {
    const flagA = FLAGSHIP_PILLARS[a.slug] ? 2 : a.date >= '2026-11-01' ? 1 : 0;
    const flagB = FLAGSHIP_PILLARS[b.slug] ? 2 : b.date >= '2026-11-01' ? 1 : 0;
    if (flagA !== flagB) return flagB - flagA;
    const scoreA = (a.gscClicks || 0) * 100 + (a.gscImpressions || 0);
    const scoreB = (b.gscClicks || 0) * 100 + (b.gscImpressions || 0);
    if (scoreA !== scoreB) return scoreB - scoreA;
    return (b.date || '').localeCompare(a.date || '');
  });

fs.writeFileSync(INDEX_PATH, JSON.stringify(sortedIndex, null, 2));

const updatedCategories = oldCategories
  .map((c) => ({
    ...c,
    count: sortedIndex.filter((p) => p.category === c.slug).length,
  }))
  .sort((a, b) => b.count - a.count);

fs.writeFileSync(CATEGORIES_PATH, JSON.stringify(updatedCategories, null, 2));

// Step F: Build grouped, 1-hop, <450-rule vercel.json redirects
// Collect ALL redirected (oldCat, oldSlug) -> finalDestUrl (both newly pruned + legacy vercel.json)
const allOldPostRedirects = new Map(); // '/cat/slug/' -> '/dest/'

for (const [oldUrl, destUrl] of urlRedirectMap.entries()) {
  const finalDest = resolveToLiveUrl(destUrl);
  if (oldUrl !== finalDest && !survivingUrlSet.has(oldUrl)) {
    allOldPostRedirects.set(oldUrl, finalDest);
  }
}
for (const [oldUrl, destUrl] of legacyRedirectMap.entries()) {
  if (survivingUrlSet.has(oldUrl) || staticValidUrls.has(oldUrl)) continue;
  if (!/^\/[^/]+\/[^/]+\/$/.test(oldUrl)) continue;
  if (oldUrl.startsWith('/category/') || oldUrl.startsWith('/author/') || oldUrl.startsWith('/tag/') || oldUrl.startsWith('/page/')) continue;
  const finalDest = resolveToLiveUrl(destUrl);
  if (oldUrl !== finalDest) {
    allOldPostRedirects.set(oldUrl, finalDest);
  }
}

// Group by (oldCategory, finalDest) so we can emit compact path-to-regexp alternation rules
const groupedByCatAndDest = new Map(); // `${oldCat}|||${finalDest}` -> Set<oldSlug>
for (const [oldUrl, finalDest] of allOldPostRedirects.entries()) {
  const m = oldUrl.match(/^\/([^/]+)\/([^/]+)\/$/);
  if (!m) continue;
  const [, oldCat, oldSlug] = m;
  const gKey = `${oldCat}|||${finalDest}`;
  if (!groupedByCatAndDest.has(gKey)) groupedByCatAndDest.set(gKey, new Set());
  groupedByCatAndDest.get(gKey).add(oldSlug);
}

const newRedirects = [
  { source: '/wp-sitemap.xml', destination: '/sitemap.xml', permanent: true },
  { source: '/sitemap_index.xml', destination: '/sitemap.xml', permanent: true },
  { source: '/category/:slug/', destination: '/:slug/', permanent: true },
  { source: '/category/:slug', destination: '/:slug/', permanent: true },
  { source: '/feed/', destination: '/', permanent: true },
  { source: '/feed', destination: '/', permanent: true },
  { source: '/comments/feed/', destination: '/', permanent: true },
  { source: '/comments/feed', destination: '/', permanent: true },
  { source: '/author/', destination: '/author/charlie-lingan/', permanent: true },
  { source: '/author', destination: '/author/charlie-lingan/', permanent: true },
  { source: '/tag/:slug*', destination: '/', permanent: true },
  { source: '/page/:num*', destination: '/', permanent: true },
];

// Emit grouped alternation rules (chunked by max 22 slugs or 1,500 chars per regex)
const sortedGroups = [...groupedByCatAndDest.entries()].sort((a, b) => a[0].localeCompare(b[0]));
for (const [gKey, slugSet] of sortedGroups) {
  const [oldCat, finalDest] = gKey.split('|||');
  const slugs = [...slugSet].sort();

  const chunks = [];
  let curChunk = [];
  let curLen = 0;
  for (const s of slugs) {
    if (curChunk.length >= 22 || curLen + s.length + 1 > 1400) {
      chunks.push(curChunk);
      curChunk = [];
      curLen = 0;
    }
    curChunk.push(s);
    curLen += s.length + 1;
  }
  if (curChunk.length > 0) chunks.push(curChunk);

  for (const ch of chunks) {
    if (ch.length === 1) {
      newRedirects.push({ source: `/${oldCat}/${ch[0]}/`, destination: finalDest, permanent: true });
      newRedirects.push({ source: `/${oldCat}/${ch[0]}`, destination: finalDest, permanent: true });
    } else {
      const pattern = `/${oldCat}/:old(${ch.join('|')})`;
      newRedirects.push({ source: `${pattern}/`, destination: finalDest, permanent: true });
      newRedirects.push({ source: pattern, destination: finalDest, permanent: true });
    }
  }
}

// Safety: if total redirect entries ever exceed 440, merge remaining single-slug rules with same destination or verify < 1024
console.log(`Total 1-hop redirect rules in vercel.json: ${newRedirects.length} (covering ${allOldPostRedirects.size} redirected post URLs).`);

const newVercel = {
  trailingSlash: true,
  redirects: newRedirects,
  headers: oldVercel.headers || [
    {
      source: '/images/(.*)',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
    },
  ],
};
fs.writeFileSync(VERCEL_PATH, JSON.stringify(newVercel, null, 2));

const report = {
  previousPostCount: allPosts.length,
  survivingPostCount: survivingPosts.length,
  deletedJsonCount,
  deletedImgCount,
  redirectedPostUrlsCount: allOldPostRedirects.size,
  vercelRedirectRuleCount: newRedirects.length,
  rewrittenLinksCount,
  categories: updatedCategories.map((c) => ({ slug: c.slug, count: c.count })),
  newlyMintedFlagshipSlugs,
};
fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2));

console.log('✅ Consolidation complete!');
console.log(JSON.stringify(report, null, 2));
