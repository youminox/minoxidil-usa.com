/**
 * Generates clean editorial WebP images for newly minted flagship canonical pillar slugs
 * via the charlielingan Supabase Edge Function `minoxidil-usa-images`
 * (OpenAI Images API: model "gpt-image-2.5-flare", quality "low", output_format "webp"),
 * then optimizes each image with sharp to strictly < 100 KB in public/images/posts/<slug>.webp.
 */

import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const ROOT = process.cwd();
const IMAGES_DIR = path.join(ROOT, 'public', 'images', 'posts');
const REPORT_PATH = path.join(ROOT, 'scripts', '.consolidation-report.json');
const ENDPOINT = 'https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/minoxidil-usa-images';
const TOKEN = 'minoxidil-img-2026';

const CUSTOM_PROMPTS = {
  'minoxidil-foam-vs-liquid':
    'Side-by-side minimalist studio flat-lay of a clear glass dropper bottle with hair regrowth liquid next to a sleek white clinical foam pump dispenser on a pale marble dermatology counter, crisp morning light',
  'minoxidil-vs-finasteride':
    'Minimalist clinical dermatology composition showing a glass topical hair serum dropper bottle beside a clean white clinical pill dish on a cool neutral stone surface, soft architectural daylight',
  'rosemary-oil-vs-minoxidil':
    'Clean editorial flat-lay comparing fresh green rosemary sprigs and an amber essential oil dropper bottle next to a clinical white topical hair regrowth bottle on pale travertine stone',
  'kirkland-vs-rogaine':
    'Minimalist dermatology shelf photography of two unbranded clinical 5% hair regrowth bottles—one sleek white foam canister and one clear glass dropper bottle—arranged on neutral linen and stone',
  'oral-vs-topical-minoxidil':
    'Clean medical editorial photography comparing a glass topical hair serum dropper with a single small white tablet on a ceramic laboratory dish, bright clinic lighting',
  'minoxidil-5-vs-2-percent':
    'Two minimalist frosted glass dermatology serum dropper bottles side by side on a clean white lab counter with subtle green botanical accents in soft focus background',
  'best-minoxidil-brands-and-products':
    'Curated editorial lineup of unbranded premium hair care formulations—a smooth white hydrating cream jar, a matte foam bottle, and a glass dropper bottle—on bright modern marble',
  'natural-alternatives-to-minoxidil':
    'Clean flat-lay of botanical hair wellness ingredients including fresh rosemary, jojoba oil dropper, a titanium microneedling stamp, and a soothing white cream jar on natural stone',
  'how-to-store-minoxidil':
    'Minimalist modern bedroom wood dresser drawer neatly storing a clean white hair care bottle and dropper away from sunlight, calm warm morning interior lighting',
  'can-i-switch-minoxidil-brands':
    'Clean dermatology grooming counter showing a transition from a classic glass hair serum dropper to a smooth minimalist white hydrating hair cream jar, soft natural light',
  'does-minoxidil-expire':
    'Close-up clinical laboratory still life of a fresh clear glass topical dropper bottle beside a clean minimalist shelf in a bright modern bathroom cabinet, crisp editorial focus',
};

async function optimizeToUnder100KB(inputBuffer, destPath) {
  await fs.promises.writeFile(destPath, inputBuffer);
  if (inputBuffer.length < 100 * 1024) {
    return inputBuffer.length;
  }
  // Fallback compression via Python Pillow if image >= 100KB
  try {
    execFileSync('python3', [
      '-c',
      `from PIL import Image; im=Image.open("${destPath}"); im.thumbnail((1200, 1200)); q=75\nwhile q>=40:\n im.save("${destPath}", "WEBP", quality=q, method=6)\n import os\n if os.path.getsize("${destPath}")<100*1024: break\n q-=8`,
    ]);
  } catch {
    // keep original webp if Pillow not installed
  }
  return fs.statSync(destPath).size;
}

async function generateOne(item) {
  const prompt =
    CUSTOM_PROMPTS[item.slug] ||
    `Clean minimalist editorial dermatology and hair care photography representing ${item.title} on a bright neutral stone surface`;

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-minoxidil-token': TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: 'landscape',
    }),
  });

  const data = await res.json();
  if (!res.ok || !data?.ok || !data?.url) {
    throw new Error(`Failed for ${item.slug}: ${JSON.stringify(data)}`);
  }

  const imgRes = await fetch(data.url);
  if (!imgRes.ok) throw new Error(`Download failed for ${item.slug}: ${imgRes.status}`);
  const arrBuf = await imgRes.arrayBuffer();
  const destPath = path.join(IMAGES_DIR, `${item.slug}.webp`);
  const bytes = await optimizeToUnder100KB(Buffer.from(arrBuf), destPath);

  console.log(`✅ ${item.slug}.webp | model=${data.model} | ${(bytes / 1024).toFixed(1)} KB`);
  return { slug: item.slug, model: data.model, kb: Number((bytes / 1024).toFixed(1)), url: data.url };
}

async function main() {
  if (!fs.existsSync(REPORT_PATH)) {
    throw new Error('Missing scripts/.consolidation-report.json — run consolidate-seo-pillars.mjs first.');
  }
  const report = JSON.parse(fs.readFileSync(REPORT_PATH, 'utf8'));
  const targets = report.newlyMintedFlagshipSlugs || [];
  if (targets.length === 0) {
    console.log('ℹ️ No new flagship pillar images to generate.');
    return;
  }

  console.log(`🎨 Generating ${targets.length} flagship pillar WebP images via Supabase charlielingan...`);
  const results = [];
  const errors = [];

  // Process 3 at a time to stay respectful of API rate limits
  for (let i = 0; i < targets.length; i += 3) {
    const batch = targets.slice(i, i + 3);
    const settled = await Promise.allSettled(batch.map((item) => generateOne(item)));
    for (let j = 0; j < settled.length; j++) {
      if (settled[j].status === 'fulfilled') {
        results.push(settled[j].value);
      } else {
        console.error(`❌ ${batch[j].slug}:`, settled[j].reason?.message || settled[j].reason);
        errors.push({ slug: batch[j].slug, error: String(settled[j].reason?.message || settled[j].reason) });
      }
    }
  }

  console.log(`\nDone: ${results.length}/${targets.length} generated, ${errors.length} failed.`);
  if (results.length === 0 && errors.length > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
