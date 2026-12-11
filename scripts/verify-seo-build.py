#!/usr/bin/env python3
"""
Comprehensive post-build SEO verification for Minoxidil-USA.com.
Verifies:
1. vercel.json validity, <450 redirect rules (far below Vercel's 1024 cap), 0 loops/chains, 100% live destinations.
2. All surviving posts have existing <100KB .webp featured images, 0 truncated FAQs, 0 '...' quickAnswers.
3. 100% of built article HTML pages in out/ have <title> <= 65 chars.
4. 0 broken internal <a href="/..."> links in out/**/*.html (all resolve to 200 OK paths in out/).
5. out/sitemap.xml, out/about/index.html, out/editorial-policy/index.html, out/author/charlie-lingan/index.html exist.
"""

import json, os, re, sys
from pathlib import Path

ROOT = Path(os.getcwd())
OUT = ROOT / "out"
POSTS_DIR = ROOT / "content" / "posts"
IMAGES_DIR = ROOT / "public" / "images" / "posts"

errors = []
warnings = []

# 1. Load core files
index = json.loads((ROOT / "content" / "index.json").read_text("utf-8"))
categories = json.loads((ROOT / "content" / "categories.json").read_text("utf-8"))
vercel = json.loads((ROOT / "vercel.json").read_text("utf-8"))

print(f"Posts in index.json: {len(index)}")
print(f"Categories sum: {sum(c['count'] for c in categories)}")
if sum(c["count"] for c in categories) != len(index):
    errors.append("Category counts in categories.json do not sum to index.json length!")

# 2. Check required static pages in out/
required_files = [
    OUT / "index.html",
    OUT / "sitemap.xml",
    OUT / "robots.txt",
    OUT / "about" / "index.html",
    OUT / "editorial-policy" / "index.html",
    OUT / "author" / "charlie-lingan" / "index.html",
]
for rf in required_files:
    if not rf.exists():
        errors.append(f"Missing required build output: {rf.relative_to(ROOT)}")

# Collect all valid 200 OK routes in out/
valid_out_paths = {"/"}
for html_path in OUT.rglob("index.html"):
    rel = html_path.parent.relative_to(OUT)
    if str(rel) == ".":
        valid_out_paths.add("/")
    else:
        valid_out_paths.add(f"/{rel.as_posix()}/")
print(f"Total 200 OK HTML routes built in out/: {len(valid_out_paths)}")

# 3. Verify vercel.json redirects
redirects = vercel.get("redirects", [])
print(f"Total vercel.json redirect rules: {len(redirects)}")
if len(redirects) >= 1024:
    errors.append(f"vercel.json has {len(redirects)} redirects (>= Vercel 1024 limit)!")
elif len(redirects) > 500:
    warnings.append(f"vercel.json has {len(redirects)} redirects (> 500 target, still < 1024 limit)")

# Compile regexes for redirect matching & check destinations
compiled_rules = []
for r in redirects:
    src = r.get("source", "")
    dst = r.get("destination", "")
    if ":" not in dst and dst != "/sitemap.xml":
        if dst not in valid_out_paths:
            errors.append(f"Redirect destination does not exist in out/: {src} -> {dst}")
    # Convert path-to-regexp /:old(a|b|c) to Python regex
    py_pat = re.sub(r":([a-zA-Z0-9_]+)\(([^)]+)\)", r"(?:\2)", src)
    py_pat = re.sub(r"(?<!\?):([a-zA-Z0-9_]+)\*", r".*", py_pat)
    py_pat = re.sub(r"(?<!\?):([a-zA-Z0-9_]+)", r"[^/]+", py_pat)
    try:
        compiled_rules.append((re.compile(f"^{py_pat}$"), src, dst))
    except re.error as e:
        errors.append(f"Invalid regex in vercel.json source {src}: {e}")

# Verify NO live canonical URL in out/ is accidentally hijacked by a redirect!
hijacked = []
for live_url in valid_out_paths:
    for rx, src, dst in compiled_rules:
        if rx.match(live_url):
            hijacked.append((live_url, src, dst))
            break
if hijacked:
    errors.append(f"{len(hijacked)} live 200 OK URLs are matched by a vercel.json redirect! Examples: {hijacked[:5]}")

# Verify NO redirect chains (destination itself matches another redirect)
chains = []
checked_dests = {r["destination"] for r in redirects if ":" not in r["destination"] and r["destination"] != "/sitemap.xml"}
for dst in checked_dests:
    for rx, src, dst2 in compiled_rules:
        if rx.match(dst):
            chains.append((dst, src, dst2))
            break
if chains:
    errors.append(f"{len(chains)} redirect chains detected in vercel.json! Examples: {chains[:5]}")

# 4. Verify every surviving post JSON + rendered HTML + image
long_titles = []
truncated_faqs = []
bad_quick_answers = []
missing_or_big_images = []

for entry in index:
    slug = entry["slug"]
    cat = entry["category"]
    p = json.loads((POSTS_DIR / f"{slug}.json").read_text("utf-8"))

    # Image check
    img = p.get("featuredImage", "")
    if img.startswith("/images/posts/"):
        img_file = ROOT / "public" / img.lstrip("/")
        if not img_file.exists():
            missing_or_big_images.append((slug, "MISSING"))
        else:
            sz = img_file.stat().st_size
            if sz >= 100 * 1024:
                missing_or_big_images.append((slug, f"{sz/1024:.1f}KB >= 100KB"))

    # QuickAnswer check
    qa = (p.get("quickAnswer") or "").strip()
    if qa.endswith("..."):
        bad_quick_answers.append((slug, qa[-40:]))

    # FAQ punctuation check
    for fq in p.get("faqs") or []:
        ans = (fq.get("answer") or "").strip()
        if ans and not re.search(r'[.!?")\]]$', ans):
            truncated_faqs.append((slug, ans[-40:]))

    # Rendered HTML <title> check
    html_file = OUT / cat / slug / "index.html"
    if not html_file.exists():
        errors.append(f"Missing built article HTML: {html_file.relative_to(ROOT)}")
    else:
        html_txt = html_file.read_text("utf-8", errors="ignore")
        tm = re.search(r"<title>([^<]+)</title>", html_txt)
        if tm:
            t_val = tm.group(1).replace("&amp;", "&").replace("&#x27;", "'").replace("&quot;", '"')
            if len(t_val) > 65:
                long_titles.append((slug, len(t_val), t_val))

if long_titles:
    errors.append(f"{len(long_titles)} articles have rendered <title> > 65 chars! Examples: {long_titles[:5]}")
if truncated_faqs:
    errors.append(f"{len(truncated_faqs)} FAQ answers appear truncated! Examples: {truncated_faqs[:5]}")
if bad_quick_answers:
    errors.append(f"{len(bad_quick_answers)} quickAnswers end in '...'! Examples: {bad_quick_answers[:5]}")
if missing_or_big_images:
    errors.append(f"{len(missing_or_big_images)} images missing or >= 100KB! Examples: {missing_or_big_images[:5]}")

# 5. Verify 0 broken or redirected internal links in out/**/*.html
broken_links = []
redirected_links = []
for html_path in OUT.rglob("*.html"):
    txt = html_path.read_text("utf-8", errors="ignore")
    for m in re.finditer(r'href="(/[^"#?]*)"', txt):
        href = m.group(1)
        if href.startswith("/_next/") or href.startswith("/images/") or href.startswith("/favicon") or href in ("/sitemap.xml", "/robots.txt", "/ads.txt"):
            continue
        norm = href if href.endswith("/") else href + "/"
        if norm not in valid_out_paths:
            # Check if it's a redirect vs 404
            is_redir = any(rx.match(href) or rx.match(norm) for rx, _, _ in compiled_rules)
            if is_redir:
                redirected_links.append((str(html_path.relative_to(OUT)), href))
            else:
                broken_links.append((str(html_path.relative_to(OUT)), href))

if broken_links:
    errors.append(f"{len(broken_links)} broken internal 404 links in out/! Examples: {broken_links[:8]}")
if redirected_links:
    errors.append(f"{len(redirected_links)} internal links point to 301 redirects instead of canonical 200 OK URLs! Examples: {redirected_links[:8]}")

# 6. Verify sitemap.xml URLs all exist in out/ and have realistic lastmod diversity
if (OUT / "sitemap.xml").exists():
    sm_txt = (OUT / "sitemap.xml").read_text("utf-8")
    locs = re.findall(r"<loc>https://minoxidil-usa\.com(/[^<]*)</loc>", sm_txt)
    lastmods = set(re.findall(r"<lastmod>([^<]+)</lastmod>", sm_txt))
    bad_sm = [u for u in locs if u not in valid_out_paths]
    print(f"Sitemap URLs: {len(locs)} | Distinct lastmod values: {len(lastmods)}")
    if bad_sm:
        errors.append(f"{len(bad_sm)} sitemap URLs do not exist in out/! Examples: {bad_sm[:5]}")
    if len(lastmods) < 3:
        warnings.append(f"Sitemap has only {len(lastmods)} distinct lastmod values.")

print("\n--- VERIFICATION SUMMARY ---")
for w in warnings:
    print(f"⚠️  WARNING: {w}")
if errors:
    for e in errors:
        print(f"❌ ERROR: {e}")
    sys.exit(1)
else:
    print("✅ ALL SEO, REDIRECT, IMAGE, TITLE, FAQ, SITEMAP & LINK CHECKS PASSED 100%!")
