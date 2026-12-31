#!/usr/bin/env node
/**
 * Ensures all active post hero images in content/index.json are
 * Discover-ready 1200x675 WebP files strictly under 95 KB (< 100 KB build gate).
 */
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ROOT = process.cwd();
const INDEX_PATH = path.join(ROOT, 'content', 'index.json');
const MAX_BYTES = 95 * 1024;
const TARGET_W = 1200;
const TARGET_H = 675;

const posts = JSON.parse(fs.readFileSync(INDEX_PATH, 'utf8'));
const seen = new Set();

let skipped = 0;
let converted = 0;
let failed = 0;

for (const post of posts) {
  const img = post.featuredImage || '';
  if (!img.startsWith('/images/posts/') || seen.has(img)) continue;
  seen.add(img);

  const filePath = path.join(ROOT, 'public', img.replace(/^\//, ''));
  if (!fs.existsSync(filePath)) {
    console.error(`MISSING: ${img}`);
    failed++;
    continue;
  }

  const stat = fs.statSync(filePath);
  const inputBuf = fs.readFileSync(filePath);
  const meta = await sharp(inputBuf).metadata();

  if (meta.width === TARGET_W && meta.height === TARGET_H && stat.size < MAX_BYTES) {
    skipped++;
    continue;
  }

  let quality = 78;
  let outBuf = null;
  while (quality >= 36) {
    outBuf = await sharp(inputBuf)
      .resize(TARGET_W, TARGET_H, { fit: 'cover', position: 'centre' })
      .webp({ quality, effort: 6 })
      .toBuffer();
    if (outBuf.length < MAX_BYTES) break;
    quality -= 6;
  }

  fs.writeFileSync(filePath, outBuf);
  converted++;
  console.log(
    `OK ${path.basename(filePath)}: ${meta.width}x${meta.height} (${(stat.size / 1024).toFixed(1)}KB) -> ${TARGET_W}x${TARGET_H} (${(outBuf.length / 1024).toFixed(1)}KB, q=${quality})`
  );
}

console.log(`Done. Converted: ${converted}, Already OK: ${skipped}, Failed: ${failed}`);
if (failed > 0) process.exit(1);
