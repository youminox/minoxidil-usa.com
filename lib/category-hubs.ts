export interface CategoryHubContent {
  introTitle: string;
  paragraphs: string[];
  keyTakeaways: string[];
  pillarSlugs: string[];
}

export const CATEGORY_HUBS: Record<string, CategoryHubContent> = {
  comparison: {
    introTitle: 'How to Compare Minoxidil Formats, Brands & Alternatives',
    paragraphs: [
      'Choosing a hair regrowth regimen means weighing active concentration, delivery vehicle, prescription requirements, and peer-reviewed evidence rather than brand marketing. Across every OTC topical product regulated in the United States, the active ingredient—minoxidil 2% or 5%—is bioequivalent regardless of whether it carries a national brand name, a warehouse club label, or a telehealth subscription box.',
      'Where products genuinely diverge is in inactive vehicle chemistry and tolerability. Traditional 5% liquid solutions rely on propylene glycol (PG) to keep minoxidil dissolved, which drives lower unit cost but causes contact dermatitis, itching, and flaking in many users. Aerosol foams and PG-free cream vehicles avoid propylene glycol, dry faster or hydrate better, and improve long-term adherence.',
      'Head-to-head comparisons against prescription DHT blockers (like finasteride), low-dose oral minoxidil, microneedling, and botanical options such as rosemary or castor oil also reveal starkly different evidence tiers. Prescription therapies and FDA-cleared topicals sit on large randomized trials, while cosmetic serums and plant oils generally have small pilot studies or no human hair-growth trials at all.',
    ],
    keyTakeaways: [
      'Verify active percentage and vehicle (PG liquid vs. PG-free foam or cream) before paying brand-name premiums.',
      'Only topical minoxidil and prescription finasteride carry FDA approval for androgenetic alopecia; oral minoxidil is prescribed off-label.',
      'Pairing complementary mechanisms (for example, a vasodilator with DHT suppression or weekly microneedling) yields stronger outcomes than swapping single ingredients endlessly.',
    ],
    pillarSlugs: [
      'minoxidil-foam-vs-liquid',
      'oral-vs-topical-minoxidil',
      'minoxidil-vs-finasteride',
    ],
  },
  faq: {
    introTitle: 'Clear Answers on Minoxidil Safety, Storage, Travel & Switching',
    paragraphs: [
      'Practical day-to-day questions—how long to wait before showering, whether an opened bottle loses potency after its printed expiration date, or how to switch from a generic liquid to a foam—often decide whether someone stays consistent long enough to see visible density gains.',
      'Because topical minoxidil is absorbed gradually through the stratum corneum over roughly four hours, heat, cold storage, washing too soon, or mixing incompatible styling products can compromise delivery. Keeping containers tightly sealed at controlled room temperature (68°F–77°F / 20°C–25°C) prevents crystallization and evaporation of the alcohol carrier.',
      'Remember that every guide here reflects FDA OTC drug facts and published dermatology literature for educational clarity. Questions involving pregnancy, cardiovascular conditions, unusual swelling, or prescription compounding should always be reviewed with a licensed physician or pharmacist.',
    ],
    keyTakeaways: [
      'Follow the four-hour absorption window before shampooing, swimming, or heavy sweating unless directed otherwise by your clinician.',
      'Never refrigerate topical minoxidil or expose aerosol foam canisters to heat above 120°F (49°C).',
      'You can switch brands of the same concentration immediately; minor shedding is rare unless concentration or adherence drops.',
    ],
    pillarSlugs: [
      'does-minoxidil-expire',
      'how-to-store-minoxidil',
      'can-i-switch-minoxidil-brands',
    ],
  },
  hair: {
    introTitle: 'Evidence-Based Scalp Hair Regrowth Strategies',
    paragraphs: [
      'Androgenetic alopecia (pattern hair loss) progresses through gradual follicular miniaturization driven by dihydrotestosterone (DHT) sensitivity and shortened anagen growth phases. Topical minoxidil counters this by widening local microcirculation, extending the active growth phase, and helping miniaturized follicles produce thicker terminal shafts over six to twelve months.',
      'Clinical trials historically focused on the vertex (crown), where response rates are highest and easiest to photograph consistently. Users treating receding temples or a thinning frontal hairline still benefit from early, consistent application, though realistic expectations matter: minoxidil slows further loss and strengthens existing miniature hairs better than it restores completely smooth, scar-like skin.',
      'Consistency beats dosage escalation. Missing several days per week, stopping prematurely during the temporary weeks 2–8 shedding phase, or layering heavy occlusive oils beforehand are the most common reasons otherwise responsive scalps plateau.',
    ],
    keyTakeaways: [
      'Evaluate scalp progress using standardized lighting photos at months 4, 6, and 12—not week by week.',
      'Apply directly to dry scalp skin rather than hair shafts so the active ingredient reaches the follicular bulb.',
      'Expect temporary increased shedding in the first 2–8 weeks as resting (telogen) hairs cycle out for thicker anagen growth.',
    ],
    pillarSlugs: [
      'how-often-to-apply-minoxidil',
      'how-to-apply-minoxidil',
      'receding-hairline-and-temple-regrowth-minoxidil-guide',
    ],
  },
  beard: {
    introTitle: 'Facial Hair & Patchy Beard Regrowth: Off-Label Context',
    paragraphs: [
      'Although the U.S. FDA approves topical minoxidil strictly for scalp androgenetic alopecia, dermatologists and a randomized facial-hair trial (Ingprasert et al., 2016) show that topical application can accelerate vellus-to-terminal maturation across patchy cheeks, connectors, and chin areas. Because facial skin is thinner and more prone to dryness than the scalp, tolerability matters even more on the beard zone.',
      'Liquid solutions loaded with propylene glycol frequently cause flaking, redness, acne flares, or tight skin beneath facial hair. Switching to PG-free foam or gentle moisturizing cream emulsions—paired with a simple non-comedogenic cleanser and moisturizer—keeps the skin barrier intact across the typical 6-to-18-month maturation window.',
      'Safety around households is non-negotiable for facial users: wet or recently dried residue on cheeks transfers easily to pillowcases, partners, and pets. Minoxidil is severely toxic to cats and potentially toxic to dogs even in trace oral exposure, so strict handwashing and dry-before-bed habits protect everyone in the home.',
    ],
    keyTakeaways: [
      'Treat facial minoxidil as an off-label routine that requires patience through vellus, transitional, and terminal hair stages.',
      'Wait for complete drying and wash hands immediately with soap; keep pets away from treated skin and pillowcases.',
      'Do not taper off prematurely—hairs that have not turned fully terminal (thick, pigmented, coarse) can revert if stopped early.',
    ],
    pillarSlugs: [
      'how-to-fill-patchy-beard-with-cream-minoxidil-timeline',
      'stopping-minoxidil-beard',
      'beard-oil-with-minoxidil',
    ],
  },
  women: {
    introTitle: 'Minoxidil Guidance Tailored for Female Pattern Hair Loss',
    paragraphs: [
      'Female pattern hair loss (FPHL) typically presents as diffuse widening along the central part rather than a sharply receding hairline or bald crown. Topical minoxidil remains the only FDA-approved over-the-counter treatment for FPHL, available in both 2% twice-daily solution and 5% once-daily foam formulations.',
      'Landmark dermatology trials demonstrated that once-daily 5% foam delivers non-inferior regrowth compared with twice-daily 2% solution while simplifying routines and minimizing propylene-glycol scalp irritation. However, higher concentrations can raise the likelihood of unwanted facial hair (hypertrichosis) on the forehead, temples, or cheeks if product drips or transfers onto pillows.',
      'Because female shedding can also stem from iron deficiency, thyroid imbalance, postpartum telogen effluvium, or hormonal shifts such as PCOS, getting a basic workup from a dermatologist or primary care clinician before committing to lifelong therapy helps target the true root cause.',
    ],
    keyTakeaways: [
      'Once-daily 5% foam matches twice-daily 2% solution efficacy with fewer daily applications and lower scalp irritation.',
      'Never use minoxidil while pregnant, trying to conceive, or breastfeeding without explicit clearance from your physician.',
      'Apply carefully along parted scalp lines and sleep on a dry scalp to prevent unwanted facial hair growth.',
    ],
    pillarSlugs: [
      '2-vs-5-minoxidil-for-women',
      'minoxidil-eyebrow-regrowth-women',
      'minoxidil-for-women',
    ],
  },
  'side-effects': {
    introTitle: 'Recognizing, Preventing & Escalating Minoxidil Side Effects',
    paragraphs: [
      'Most healthy adults tolerate topical minoxidil well, with localized scalp irritation, dryness, flaking, and temporary shedding accounting for the vast majority of reported effects. In many cases, itching and redness stem from propylene glycol or high ethanol content rather than sensitivity to minoxidil itself.',
      'Because minoxidil was originally developed as an oral antihypertensive vasodilator, systemic absorption remains low on intact scalp skin (under 2% on average) but can rise sharply when applied over sunburns, eczema, freshly microneedled skin, or excessive doses. That is why measuring doses carefully and respecting post-microneedling wait intervals matter.',
      'Certain symptoms warrant pausing treatment and contacting a clinician right away: chest pain, rapid heartbeat or palpitations, dizziness or fainting, sudden unexplained weight gain, or swelling of the hands, feet, or face. Recognizing the boundary between manageable skin dryness and systemic warning signs keeps long-term use safe.',
    ],
    keyTakeaways: [
      'Redness, flaking, and itch usually reflect propylene glycol intolerance—switching to PG-free foam or cream resolves most cases.',
      'Avoid applying topical minoxidil to broken, irritated, or freshly microneedled skin to prevent absorption spikes.',
      'Seek prompt medical evaluation for chest pain, fast pulse, lightheadedness, or facial/limb swelling.',
    ],
    pillarSlugs: [
      'what-happens-when-you-stop-minoxidil',
      'minoxidil-and-heart-rate',
      'minoxidil-headaches',
    ],
  },
  usage: {
    introTitle: 'Step-by-Step Application Habits That Protect Results',
    paragraphs: [
      'How you apply minoxidil often matters as much as which concentration you buy. Correct technique puts the measured dose—typically 1 mL of liquid or half a capful of foam—directly onto dry, clean scalp skin rather than coating hair shafts where it evaporates harmlessly.',
      'Routine stacking with conditioners, leave-in serums, ketoconazole shampoo, tretinoin, or sunscreen works smoothly once you follow simple sequencing: apply minoxidil to clean dry skin, allow it to absorb thoroughly before layering cosmetic styling products, and separate aggressive scalp actives on alternating nights if redness appears.',
      'If you miss an occasional dose, simply resume your normal schedule at the next window—never double up to compensate, which increases irritation and systemic absorption without accelerating hair growth.',
    ],
    keyTakeaways: [
      'Always apply the exact measured dose onto skin rather than hair shafts, then wash hands immediately.',
      'Allow topical products to dry completely before wearing hats, working out heavily, or going to bed.',
      'Never double a missed dose; long-term weekly consistency drives follicular response.',
    ],
    pillarSlugs: [
      'how-to-combine-minoxidil-with-other-products',
      'how-much-minoxidil-to-apply',
      'best-time-to-use-minoxidil',
    ],
  },
  reviews: {
    introTitle: 'Objective Criteria for Evaluating Minoxidil Brands & Kits',
    paragraphs: [
      'In the United States, any over-the-counter topical minoxidil carrying an FDA Drug Facts label must meet strict bioequivalence and purity specifications for its stated 2% or 5% concentration. As a result, comparing brands accurately hinges on vehicle feel, dropper or nozzle ergonomics, supply-chain authenticity, and cost per month rather than secret active boosters.',
      'When reading online before-and-after reviews, filter out extreme outliers—both miraculous 30-day transformations (which defy human hair-cycle biology) and harsh critiques filed after only three weeks of normal initial shedding. Authentic regrowth assessments span at least four to six months with consistent lighting and angle.',
      'Be cautious of unauthorized third-party marketplace listings selling steeply discounted "imported" bottles without tamper seals, lot numbers, or legible expiration dates. Purchasing directly from pharmacies, authorized retailers, or reputable telehealth clinics protects against oxidized or counterfeit solutions.',
    ],
    keyTakeaways: [
      'Judge every OTC brand by active percentage, inactive PG content, applicator precision, and verifiable batch authenticity.',
      'Ignore 30-day "miracle" or "scam" testimonials—real density changes appear between months 4 and 12.',
      'Verify tamper seals and expiration dates, especially when ordering multi-month bulk packs online.',
    ],
    pillarSlugs: [
      'best-minoxidil-brands-and-products',
      'kirkland-minoxidil-review',
      'real-life-results-from-minoxidil-before-and-after',
    ],
  },
  science: {
    introTitle: 'The Biology & Pharmacology Behind Minoxidil Response',
    paragraphs: [
      'Minoxidil itself is actually a prodrug. Once absorbed into the outer root sheath of a hair follicle, it requires the follicular enzyme sulfotransferase (SULT1A1) to convert into minoxidil sulfate—the active metabolite responsible for opening ATP-sensitive potassium channels, prolonging anagen growth, and shifting resting hairs into active proliferation.',
      'This enzymatic step explains why individual response varies so widely even when two people apply identical 5% solutions diligently. Studies led by Goren and colleagues demonstrated that low scalp SULT1A1 activity correlates strongly with poor topical response, sparking ongoing dermatology research into tretinoin upregulation, microneedling, and low-dose oral alternatives.',
      'Every guide in this science hub translates peer-reviewed trichology studies, FDA pharmacology summaries, and hair-cycle biology into plain English while flagging small sample sizes, animal-only data, and unanswered clinical questions honestly.',
    ],
    keyTakeaways: [
      'Minoxidil must be converted by follicular SULT1A1 enzyme into minoxidil sulfate to stimulate hair growth.',
      'Early shedding is a predictable biological reset as telogen follicles transition back into the anagen phase.',
      'Low-dose oral minoxidil bypasses scalp SULT1A1 variability through hepatic conversion, under physician supervision.',
    ],
    pillarSlugs: [
      'sulfotransferase-enzymes-and-minoxidil-response-science',
      'minoxidil-and-hair-shedding-phase',
      'minoxidil-cellular-mechanism',
    ],
  },
};
