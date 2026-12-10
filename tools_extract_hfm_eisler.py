#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Hochschule für Musik Hanns Eisler Berlin — 영문 our-study-programmes 페이지에서
학제(Bachelor 등)별 예선(녹음/레파토리) 및 본오디션 프로그램 텍스트를 추출한다.
검증용 출력이며 universities.json 에 직접 쓰지 않는다.
"""

from __future__ import annotations

import json
import re
import sys
from typing import Any

import requests
from bs4 import BeautifulSoup

BASE = "https://www.hfm-berlin.de/en/application/our-study-programmes/"

# 페이지 목록 https://www.hfm-berlin.de/en/application/our-study-programmes/ 기준 슬러그
SLUGS = [
    "violin",
    "viola",
    "cello",
    "double-bass",
    "harp",
    "guitar",
    "flute",
    "oboe",
    "clarinet",
    "bassoon",
    "saxophone",
    "horn",
    "trumpet",
    "trombone",
    "tuba",
    "percussion",
    "piano",
    "lied-interpretation-for-pianists",
    "chamber-music",
    "voice",
    "music-theatre-direction",
    "production-dramaturgy-for-music-theatre",
    "composition",
    "historical-and-contemporary-compositional-technique",
    "electroacoustic-music",
    "orchestra-conducting",
    "choir-conducting",
    "correpetition",
]

SLUG_KO = {
    "violin": "바이올린",
    "viola": "비올라",
    "cello": "첼로",
    "double-bass": "콘트라바스",
    "harp": "하프",
    "guitar": "기타",
    "flute": "플루트",
    "oboe": "오보에",
    "clarinet": "클라리넷",
    "bassoon": "바순",
    "saxophone": "색소폰",
    "horn": "호른",
    "trumpet": "트럼펫",
    "trombone": "트롬본",
    "tuba": "튜바",
    "percussion": "타악기",
    "piano": "피아노",
    "lied-interpretation-for-pianists": "리트반주(피아니스트)",
    "chamber-music": "실내악",
    "voice": "성악",
    "music-theatre-direction": "음악극연출",
    "production-dramaturgy-for-music-theatre": "드라마투르기",
    "composition": "작곡",
    "historical-and-contemporary-compositional-technique": "화성법·대위법",
    "electroacoustic-music": "전자음악",
    "orchestra-conducting": "오케스트라지휘",
    "choir-conducting": "합창지휘",
    "correpetition": "코레페티션",
}

HEADERS = {"User-Agent": "Mozilla/5.0 (research; +local)"}


def normalize_th(s: str) -> str:
    s = re.sub(r"\s+", " ", s).strip()
    return s


def _squish(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip()


def _parse_ul_recursive(ul: Any) -> list[Any]:
    """중첩 ul을 보존: 하위 레벨은 list[str]."""
    out: list[Any] = []
    for li in ul.find_all("li", recursive=False):
        inner_uls = li.find_all("ul", recursive=False)
        nested: list[list[str]] | None = None
        for nu in reversed(inner_uls):
            nested = _parse_ul_recursive(nu)
            nu.decompose()

        plain = _squish(li.get_text(" ", strip=True))
        if nested is None:
            if plain:
                out.append(plain)
        else:
            if plain:
                out.append({"머리글": plain, "하위": nested})
            else:
                out.extend(nested)
    return out


def cell_blocks(td: Any) -> list[Any]:
    """td 안 불릿. 중첩 li·ul 구조 반영."""
    for ul in td.find_all("ul", class_=re.compile(r"c-list")):
        return _parse_ul_recursive(ul)
    t = td.get_text(" ", strip=True)
    return [_squish(t)] if t else []



def parse_degree_panels(html: str) -> dict[str, Any]:
    soup = BeautifulSoup(html, "lxml")
    acc = soup.select_one("div.c-acc-tab")
    if not acc:
        return {}
    out: dict[str, Any] = {}
    for h3 in acc.select("h3.js-acc-header"):
        btn = h3.find("button")
        if not btn:
            continue
        degree = btn.get_text(strip=True)
        panel = h3.find_next_sibling("div", class_=re.compile("c-acc-tab__panel"))
        if panel is None:
            continue

        prog_pre: dict[str, list[Any]] | None = None
        auditions: list[list[Any]] = []

        for table in panel.select("table.c-table-list"):
            for tr in table.find_all("tr"):
                th = tr.find("th")
                td = tr.find("td")
                if not th or td is None:
                    continue
                td_copy = BeautifulSoup(str(td), "lxml").td
                label = normalize_th(th.get_text(" ", strip=True))
                if label == "Requirements Recordings":
                    if prog_pre is None:
                        prog_pre = {}
                    prog_pre["녹음_요건"] = cell_blocks(td_copy)
                elif label == "Requirements Repertoire":
                    if prog_pre is None:
                        prog_pre = {}
                    prog_pre["레파토리_요건"] = cell_blocks(td_copy)
                elif label == "Audition Programme":
                    auditions.append(cell_blocks(td_copy))

        bucket: dict[str, Any] = {}
        if prog_pre:
            bucket["예선_muvac"] = prog_pre
        if auditions:
            bucket["본오디션_프로그램"] = auditions if len(auditions) > 1 else auditions[0]
        if bucket:
            out[degree] = bucket

    return out


def fetch_parse(slug: str) -> dict[str, Any]:
    url = f"{BASE}{slug}/"
    r = requests.get(url, headers=HEADERS, timeout=30)
    r.raise_for_status()
    parsed = parse_degree_panels(r.text)
    return {
        "_url": url,
        "학제별": parsed,
    }


def main() -> None:
    result: dict[str, Any] = {"출처_패턴": BASE + "{instrument}/"}
    missing_ko = [s for s in SLUGS if s not in SLUG_KO]
    if missing_ko:
        print("SLUG에 한글 키 없음:", missing_ko, file=sys.stderr)
        sys.exit(1)

    for slug in SLUGS:
        ko = SLUG_KO[slug]
        try:
            chunk = fetch_parse(slug)
        except Exception as e:
            chunk = {"_error": str(e), "_url": f"{BASE}{slug}/"}
            result[ko] = chunk
            continue
        result[ko] = chunk

    json.dump(result, sys.stdout, ensure_ascii=False, indent=2)
    sys.stdout.write("\n")


if __name__ == "__main__":
    main()
