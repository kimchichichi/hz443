#!/usr/bin/env bash
# 공개 배포용 dist/ 만 만든다. 크롤러·미공개·문서·백업은 넣지 않는다.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/dist"
rm -rf "$OUT"
mkdir -p "$OUT/assets"

copy() {
  local src="$1"
  local dest="$2"
  if [[ -f "$ROOT/$src" ]]; then
    mkdir -p "$(dirname "$OUT/$dest")"
    cp "$ROOT/$src" "$OUT/$dest"
  else
    echo "skip missing: $src" >&2
  fi
}

copy index.html index.html
copy 404.html 404.html
copy landing.html landing.html
copy search.html search.html
copy cv.html cv.html
copy dashboard.html dashboard.html
copy glossary.html glossary.html
copy about.html about.html
copy contact.html contact.html
copy legal.html legal.html
# 옛 URL 리다이렉트 유지
copy sources.html sources.html
copy impressum.html impressum.html
copy advertising.html advertising.html
copy privacy.html privacy.html
copy refund.html refund.html
copy guides/index.html guides/index.html
copy guides/language.html guides/language.html
copy guides/piano.html guides/piano.html
copy guides/deadlines.html guides/deadlines.html
copy guides/fees.html guides/fees.html
copy payment-success.html payment-success.html
copy nav.js nav.js
copy nav.css nav.css
copy robots.txt robots.txt
copy sitemap.xml sitemap.xml
copy favicon.svg favicon.svg
copy universities.json universities.json
copy lucide.es2015.min.js lucide.es2015.min.js
copy assets/cv-bundle.js assets/cv-bundle.js
copy assets/hero-atmosphere.jpg assets/hero-atmosphere.jpg

# BASE_URL=https://example.com 이면 sitemap·robots 를 절대 URL 로 고친다
if [[ -n "${BASE_URL:-}" ]]; then
  BASE_URL="${BASE_URL%/}"
  python3 - <<PY
from pathlib import Path
base = "${BASE_URL}".rstrip("/")
out = Path("${OUT}")
# sitemap
urls = [
  "landing.html","search.html","cv.html","glossary.html",
  "dashboard.html","about.html","contact.html","legal.html",
  "guides/index.html","guides/piano.html","guides/language.html",
  "guides/fees.html","guides/deadlines.html"
]
lines = ['<?xml version="1.0" encoding="UTF-8"?>',
         '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
pri = {
  "landing.html":"1.0","search.html":"0.9","cv.html":"0.8",
  "guides/index.html":"0.85","guides/piano.html":"0.8",
  "guides/language.html":"0.8","guides/fees.html":"0.8",
  "guides/deadlines.html":"0.8","glossary.html":"0.7",
  "dashboard.html":"0.5","about.html":"0.4",
  "contact.html":"0.4","legal.html":"0.3"
}
for u in urls:
    lines.append(f"  <url><loc>{base}/{u}</loc><changefreq>weekly</changefreq><priority>{pri.get(u,'0.3')}</priority></url>")
lines.append("</urlset>")
(out/"sitemap.xml").write_text("\n".join(lines)+"\n", encoding="utf-8")
robots = (out/"robots.txt").read_text(encoding="utf-8")
robots = robots.replace("Sitemap: /sitemap.xml", f"Sitemap: {base}/sitemap.xml")
(out/"robots.txt").write_text(robots, encoding="utf-8")
print("Rewrote sitemap/robots for", base)
PY
fi

echo "Built $OUT"
ls -la "$OUT"
