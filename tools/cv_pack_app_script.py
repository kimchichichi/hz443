#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
cv.html 본문 끝의 대형 인라인 <script>(API_PROXY 마커)를
<base64 텍스트> + 작은 디코더로 바꿈. HTML 파서가 스크립트 안의 문자열 때문에
블록을 끊어버리는 문제를 근본적으로 피함.

pack: 모노리식 스크립트 → base64 블록
unpack: cv.html 에서 디코드한 JS를 tools/cv_app_inline.js 로 씀 (수정 후 repack 재실행)
repack : tools/cv_app_inline.js 를 base64 에 반영(cv.html 인 애만)
"""

import base64
import re
import sys
from pathlib import Path
from typing import Optional, Tuple

MARKER = "// ══ Cloudflare Worker 프록시 URL ══"
B64_ID = 'cv-app-b64'

LOADER = """
<script>
/* cv.html 앱 코드: 위 text/plain(base64)에서 UTF-8 디코드 후 실행 (HTML 파서 이슈 회피) */
(function () {
  var el = document.getElementById('%s');
  if (!el) return;
  var raw = el.textContent.replace(/\\s+/g, '');
  var bin = atob(raw);
  var u8 = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  var code = new TextDecoder('utf-8').decode(u8);
  (0, eval)(code);
})();
</script>
""".strip() % B64_ID


def find_monolithic_script(text: str) -> Optional[Tuple[int, int, str]]:
    pos = text.find(MARKER)
    if pos == -1:
        return None
    open_i = text.rfind("<script>", 0, pos)
    if open_i == -1:
        return None
    body_end = text.rfind("</body>")
    close_i = text.rfind("</script>", 0, body_end if body_end != -1 else len(text))
    if close_i == -1 or close_i < pos:
        return None
    inner = text[open_i + len("<script>") : close_i]
    if inner.startswith("\n"):
        inner = inner[1:]
    if inner.startswith("\r\n"):
        inner = inner[2:]
    return open_i, close_i + len("</script>"), inner


def replace_b64_block(text: str, js: str) -> str:
    m = re.search(
        rf'<script\s+id="{re.escape(B64_ID)}"\s+type="text/plain"\s*>[\s\S]*?</script>',
        text,
        re.IGNORECASE,
    )
    if not m:
        raise ValueError("cv-app-b64 블록 없음")
    b64 = base64.b64encode(js.encode("utf-8")).decode("ascii")
    wrapped = "\n".join([b64[i : i + 76] for i in range(0, len(b64), 76)])
    new_blk = (
        f'<script id="{B64_ID}" type="text/plain">\n{wrapped}\n</script>'
    )
    return text[: m.start()] + new_blk + text[m.end() :]


def pack_cv_html(html_path: Path) -> bool:
    text = html_path.read_text(encoding="utf-8")
    if f'id="{B64_ID}"' in text:
        print("이미 base64 패킹됨 — 수정은 unpack → repack 순서")
        return False
    found = find_monolithic_script(text)
    if not found:
        print("모노리식 스크립트(마커)를 찾을 수 없음")
        return False
    open_i, end_i, js = found
    b64 = base64.b64encode(js.encode("utf-8")).decode("ascii")
    # 76 컬럼 줄바꿈: base64에 < > 없음 → text/plain 안에서 안전
    lines = [b64[i : i + 76] for i in range(0, len(b64), 76)]
    wrapped = "\n".join(lines)
    replacement = (
        f'<script id="{B64_ID}" type="text/plain">\n{wrapped}\n</script>\n' + LOADER
    )
    new_text = text[:open_i] + replacement + text[end_i:]
    html_path.write_text(new_text, encoding="utf-8")
    print(f"✓ pack 완료: {len(js)} bytes → base64 {len(b64)} chars")
    return True


def unpack_to_file(html_path: Path, out_path: Path) -> bool:
    text = html_path.read_text(encoding="utf-8")
    m = re.search(
        rf'<script\s+id="{re.escape(B64_ID)}"\s+type="text/plain"\s*>([\s\S]*?)</script>',
        text,
    )
    if not m:
        print("base64 블록 없음")
        return False
    raw = re.sub(r"\s+", "", m.group(1))
    js = base64.b64decode(raw).decode("utf-8")
    out_path.write_text(js, encoding="utf-8")
    print(f"✓ unpack → {out_path} ({len(js)} bytes)")
    return True


def main():
    root = Path(__file__).resolve().parents[1]
    html_path = root / "cv.html"
    if len(sys.argv) > 1 and sys.argv[1] == "unpack":
        out = root / "tools" / "cv_app_inline.js"
        unpack_to_file(html_path, out)
        return
    if len(sys.argv) > 1 and sys.argv[1] == "repack":
        js_src = root / "tools" / "cv_app_inline.js"
        if not js_src.is_file():
            print(f"❌ 없음: {js_src}  (먼저 unpack 실행)")
            sys.exit(1)
        text = html_path.read_text(encoding="utf-8")
        js = js_src.read_text(encoding="utf-8")
        try:
            new_t = replace_b64_block(text, js)
        except ValueError as e:
            print(f"❌ {e}")
            sys.exit(1)
        html_path.write_text(new_t, encoding="utf-8")
        print(f"✓ repack 완료 ({len(js)} bytes)")
        return
    if not pack_cv_html(html_path):
        sys.exit(1)


if __name__ == "__main__":
    main()
