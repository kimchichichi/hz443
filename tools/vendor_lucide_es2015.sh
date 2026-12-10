#!/usr/bin/env bash
# Lucide 공식 UMD는 ES2020 수준이라 구형 브라우저에서 Uncaught SyntaxError 가 납니다.
# unpkg 에서 받은 번들을 esbuild 로 ES2015 로 내린 뒤 프로젝트 루트에 둡니다.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VER="${LUCIDE_VER:-0.460.0}"
TMP="$(mktemp)"
trap 'rm -f "$TMP"' EXIT
curl -fsSL "https://unpkg.com/lucide@${VER}/dist/umd/lucide.min.js" -o "$TMP"
npx --yes esbuild "$TMP" --minify --target=es2015 --outfile="$ROOT/lucide.es2015.min.js"
echo "작성함: $ROOT/lucide.es2015.min.js (lucide@${VER})"
