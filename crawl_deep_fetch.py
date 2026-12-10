#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""심화 크롤 모듈: 메인 페이지 + 관련 하위 링크 + PDF 본문을 합쳐 큰 코퍼스를 만든다.

부분확인 학교의 빈 칸을 메우기 위한 용도.
주간 정기 크롤(crawl_run.run)은 기존 fetch_text만 사용하므로 영향 없음.
"""

from __future__ import annotations

import time
from urllib.parse import urldefrag, urljoin, urlparse

import requests
from bs4 import BeautifulSoup

from crawl_logging import log
from crawl_pdf import extract_pdf_text
from crawl_pipeline import HEADERS, fetch_text, find_pdf_links

# ── 튜닝 상수 ──────────────────────────────────────
# 학교당 최종 코퍼스 컷 (Claude 토큰 비용 제한)
TOTAL_BUDGET = 15000

# 메인 페이지에서 가져올 최대 글자수
MAIN_BUDGET = 6000

# 하위 페이지 1개당 최대 글자수
SUB_BUDGET = 3000

# PDF 1개당 최대 글자수
PDF_BUDGET = 4000

# 추가로 따라갈 하위 페이지 최대 개수
MAX_SUB_PAGES = 5

# 분석할 PDF 최대 개수 (find_pdf_links가 이미 5개로 제한하지만 한번 더 컷)
MAX_PDFS = 3

# 부드러운 서버 부하 방지 (CLAUDE_CRAWLER.md: time.sleep(2) 줄이지 말 것)
SUB_FETCH_SLEEP = 2

# 입시 정보 관련 키워드 (소문자 비교, 독·영어)
KEYWORDS = [
    "sprache",
    "sprachnachweis",
    "language",
    "frist",          # Fristen, Bewerbungsfrist
    "deadline",
    "gebühr",
    "gebuhr",
    "fee",
    "eignungsprüfung",
    "eignungspruefung",
    "entrance",
    "audition",
    "aufnahme",
    "anmeldung",
    "bewerbung",
    "application",
    "voraussetzung",
    "requirement",
    "ordnung",
    "repertoire",
    "studienordnung",
]


def _same_domain(base_url: str, candidate_url: str) -> bool:
    """후보 URL이 베이스 URL과 같은 도메인인지 검사."""
    try:
        b = urlparse(base_url).netloc.lower().lstrip("www.")
        c = urlparse(candidate_url).netloc.lower().lstrip("www.")
        return bool(c) and (b == c or c.endswith("." + b) or b.endswith("." + c))
    except Exception:
        return False


def _normalize_url(base_url: str, href: str) -> str | None:
    """상대경로 → 절대경로. 잘못된 링크는 None."""
    if not href:
        return None
    href = href.strip()
    if href.startswith(("mailto:", "javascript:", "tel:", "#")):
        return None
    try:
        absolute = urljoin(base_url, href)
        # 프래그먼트 제거 (#section 같은거)
        absolute, _ = urldefrag(absolute)
        return absolute
    except Exception:
        return None


def discover_sub_links(base_url: str, max_links: int = MAX_SUB_PAGES) -> list[str]:
    """베이스 페이지에서 키워드 매칭되는 같은 도메인 HTML 링크를 추출."""
    try:
        resp = requests.get(base_url, headers=HEADERS, timeout=15)
        resp.raise_for_status()
        soup = BeautifulSoup(resp.text, "lxml")
    except Exception as e:
        log(f"하위 링크 수집 실패: {base_url} → {e}", "WARN")
        return []

    found: list[str] = []
    seen: set[str] = set()
    base_norm, _ = urldefrag(base_url)
    seen.add(base_norm)

    for a in soup.find_all("a", href=True):
        href = a.get("href", "")
        absolute = _normalize_url(base_url, href)
        if not absolute or absolute in seen:
            continue
        if absolute.lower().endswith(".pdf"):
            # PDF는 별도 경로로 처리
            continue
        if not _same_domain(base_url, absolute):
            continue

        link_text = (a.get_text() or "").lower()
        haystack = link_text + " " + absolute.lower()
        if not any(k in haystack for k in KEYWORDS):
            continue

        seen.add(absolute)
        found.append(absolute)
        if len(found) >= max_links:
            break

    return found


def deep_crawl_school(school: dict) -> str:
    """학교 1곳의 메인+하위+PDF를 모아 단일 코퍼스 문자열로 반환.

    형식:
        ## SECTION: <url>\n<text>\n\n## SECTION: ...
    최종 길이는 TOTAL_BUDGET 컷.
    """
    burl = school.get("bewerbung_url") or school.get("homepage")
    name = school.get("name", "?")
    if not burl:
        log(f"  bewerbung_url 없음 → 심화 크롤 불가: {name}", "WARN")
        return ""

    sections: list[str] = []
    total = 0

    def _push(label: str, body: str | None) -> None:
        nonlocal total
        if not body:
            return
        if total >= TOTAL_BUDGET:
            return
        remaining = TOTAL_BUDGET - total
        snippet = body[:remaining]
        block = f"## SECTION: {label}\n{snippet}"
        sections.append(block)
        total += len(block)

    # 1) 메인 bewerbung 페이지
    main_text = fetch_text(burl, max_chars=MAIN_BUDGET)
    _push(burl, main_text)

    # 2) 같은 도메인 하위 링크 (sprache·gebühr·fristen 등)
    sub_links = discover_sub_links(burl, max_links=MAX_SUB_PAGES)
    if sub_links:
        log(f"  하위 페이지 {len(sub_links)}개 발견")
    for sub in sub_links:
        if total >= TOTAL_BUDGET:
            break
        sub_text = fetch_text(sub, max_chars=SUB_BUDGET)
        _push(sub, sub_text)
        time.sleep(SUB_FETCH_SLEEP)

    # 3) PDF 본문
    pdfs = find_pdf_links(burl)[:MAX_PDFS]
    if pdfs:
        log(f"  PDF {len(pdfs)}개 분석")
        # 발견된 PDF 링크는 universities.json의 pdf_links에도 보존
        existing_pdfs = school.get("pdf_links") or []
        merged_pdfs = list(dict.fromkeys(list(existing_pdfs) + pdfs))
        school["pdf_links"] = merged_pdfs[:10]
    for pdf_url in pdfs:
        if total >= TOTAL_BUDGET:
            break
        pdf_text = extract_pdf_text(pdf_url, max_chars=PDF_BUDGET)
        _push(f"PDF: {pdf_url}", pdf_text)
        time.sleep(SUB_FETCH_SLEEP)

    corpus = "\n\n".join(sections)
    log(f"  심화 코퍼스 {len(corpus)}자 (섹션 {len(sections)}개)", "OK")
    return corpus
