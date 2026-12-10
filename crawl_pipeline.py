"""
╔══════════════════════════════════════════════════════════════════╗
║   독일 음대 입시 정보 자동 수집 파이프라인                              ║
║   crawl_pipeline.py                                              ║
║                                                                  ║
║   실행 방식: GitHub Actions (매주 월요일 09:00 KST 자동 실행)          ║
║   또는 로컬: python crawl_pipeline.py                             ║
║                                                                  ║
║   흐름:                                                           ║
║   1. universities.json 에서 24개 학교 목록 읽기                     ║
║   2. 각 학교 입시 페이지 크롤링 (BeautifulSoup)                      ║
║   3. 이전 데이터와 비교 → 변경사항 감지                               ║
║   4. 변경 시 Claude AI로 참고 정보 추출                               ║
║   5. 실행 로그 저장 + 이메일 알림                                     ║
╚══════════════════════════════════════════════════════════════════╝
"""

from __future__ import annotations

import json
import os
import hashlib
import smtplib
import requests
from datetime import datetime
from urllib.parse import urldefrag, urljoin, urlparse

from bs4 import BeautifulSoup
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

from crawl_logging import log

# ══════════════════════════════════════════════════
# 0. 환경 변수 (GitHub Secrets 에서 자동으로 읽어옴)
# ══════════════════════════════════════════════════
EMAIL_SENDER = os.environ.get("EMAIL_SENDER", "")
EMAIL_PASSWORD = os.environ.get("EMAIL_PASSWORD", "")
EMAIL_RECEIVER = os.environ.get("EMAIL_RECEIVER", "")

# 파일 경로
UNIVERSITIES_FILE = "universities.json"  # 학교 목록 + 기존 데이터
OUTPUT_FILE = "universities.json"        # 덮어쓰기 (변경 시)
HASH_FILE = "page_hashes.json"           # 페이지 변경 감지용 해시
LOG_FILE = "crawl_log.json"               # 실행 로그

HEADERS = {
    "User-Agent": "Mozilla/5.0"
}

# ══════════════════════════════════════════════════
# 1. 유틸리티 함수
# ══════════════════════════════════════════════════


def load_json(path: str) -> dict | list:
    """JSON 파일 로드. 없으면 빈 dict 반환."""
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}


def save_json(data: dict | list, path: str):
    """JSON 파일 저장 (들여쓰기 포함, 한글 보존)"""
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    log(f"저장 완료: {path}", "OK")


def sha256(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def _ascii_fold_de(s: str) -> str:
    """독일어 웹본문 검색용: 소문자 + umlaut/ß를 ASCII 관용 표기로 치환."""
    t = s.lower()
    for src, dst in (("ä", "ae"), ("ö", "oe"), ("ü", "ue"), ("ß", "ss")):
        t = t.replace(src, dst)
    return t


def infer_fee_refundable_from_text(text: str) -> bool | None:
    """
    페이지 본문에서 지원비/등록비 환불 여부 후보만 탐지.
    명확한 '환불 불가' 문구만 false로 확정; 애매하면 None(추측 금지).
    명시적 환불 가능 문구는 드물어 제한적으로만 true 처리.
    """
    if not text or not text.strip():
        return None

    folded = _ascii_fold_de(text)
    # 공백·줄바꿈 과다 줄이기 (부분 문자열 매칭용)
    compact = " ".join(folded.split())

    # 환불 불가 표현 (Bewerbungsgebühr 안내에 흔함)
    no_refund_needles = (
        "nicht erstattungsfaehig",
        "keine rueckerstattung",
        "keine rueckzahlung",
        "ohne rueckerstattung",
        "gebuehr wird nicht erstattet",
        "bewerbungsgebuehr wird nicht erstattet",
        "die gebuehr ist nicht erstattungsfaehig",
        "nicht erstattbar",
        "keine erstattung der gebuehr",
        "keine erstattung der bewerbungsgebuehr",
        "keine erstattung der anmeldegebuehr",
    )
    for needle in no_refund_needles:
        if needle in compact:
            return False

    # 환불 가능 명시 (드묾 — 문구만 사용, 추측 확장 안 함)
    yes_needles = (
        " rueckerstattung der gebuehr",
        "bewerbungsgebuehr wird erstattet",
        "gebuehr kann zurueckerstattet werden",
    )
    for needle in yes_needles:
        if needle in compact:
            return True

    return None


def apply_fee_refundable_keyword_hint(school: dict, text: str | None) -> None:
    """fee_refundable이 None일 때만 본문 키워드로 좁게 보충한다."""
    if not text or not str(text).strip():
        return
    if school.get("fee_refundable") is not None:
        return
    hinted = infer_fee_refundable_from_text(text)
    if hinted is not None:
        school["fee_refundable"] = hinted
        log(f"  본문 키워드로 fee_refundable={hinted} 반영", "OK")


# ══════════════════════════════════════════════════
# 2. 크롤링 — 페이지 본문 텍스트 추출
# ══════════════════════════════════════════════════


def fetch_text(url: str, timeout: int = 20, max_chars: int = 5000) -> str | None:
    """
    URL에 접속하여 본문 텍스트 추출.
    네비게이션·푸터·스크립트 제거 후 <main> 또는 body 텍스트 반환.
    max_chars 만큼 자른다 (기본 5000자, 심화 크롤은 호출부에서 더 크게 지정).
    실패 시 None.
    """
    try:
        resp = requests.get(url, headers=HEADERS, timeout=timeout)
        resp.raise_for_status()
        soup = BeautifulSoup(resp.text, "lxml")

        # 노이즈 제거
        for tag in soup(["nav", "header", "footer", "script", "style", "noscript", "aside"]):
            tag.decompose()

        # 본문 우선순위 탐색
        main = (
            soup.find("main")
            or soup.find(id="page-content")
            or soup.find(id="content")
            or soup.find(class_="content-wrapper")
            or soup.find("article")
            or soup.find("body")
        )

        if not main:
            return None

        text = main.get_text(separator="\n", strip=True)
        return text[:max_chars] if len(text) > max_chars else text

    except requests.exceptions.Timeout:
        log(f"타임아웃: {url}", "WARN")
        return None
    except requests.exceptions.HTTPError as e:
        log(f"HTTP 오류 {e.response.status_code}: {url}", "WARN")
        return None
    except Exception as e:
        log(f"접속 실패: {url} → {e}", "ERR")
        return None


def _href_points_to_pdf(href: str) -> bool:
    """쿼리스트링·프래그먼트 앞까지 보면 .pdf 로 끝나는지(dokument.pdf?download=1 등)."""
    if not href or href.startswith(("mailto:", "javascript:", "tel:", "#")):
        return False
    path_only = href.split("#", 1)[0].split("?", 1)[0].strip()
    return path_only.lower().endswith(".pdf")


def find_pdf_links(url: str, max_links: int = 10) -> list[str]:
    """
    페이지에서 PDF 링크 추출.
    입시·실기·언어·수수료 등 관련 링크만 키워드로 거른다(전체 PDF 남범위 수집 방지).
    """
    # 독일어 본문 + URL에 흔한 표기(umlaut ASCII 병기)
    keywords = [
        "repertoire",
        "aufnahme",
        "zulassung",
        "bewerbung",
        "anforderungen",
        "prüfung",
        "pruefung",
        "studienordnung",
        "eignung",
        "eignungsprüfung",
        "eignungspruefung",
        "merkblatt",
        "information",
        "informationen",
        "leitfaden",
        "gebühr",
        "gebuehr",
        "frist",
        "fristen",
        "sprache",
        "sprachnachweis",
        "bewerbungsunterlagen",
        "teilnahme",
        "hinweise",
        "wegweiser",
        "zulassungsordnung",
        "application",
        "audition",
        "entrance",
    ]
    try:
        resp = requests.get(url, headers=HEADERS, timeout=15)
        resp.raise_for_status()
        soup = BeautifulSoup(resp.text, "lxml")
        pdfs: list[str] = []
        seen: set[str] = set()
        for a in soup.find_all("a", href=True):
            href_raw = (a.get("href") or "").strip()
            if not _href_points_to_pdf(href_raw):
                continue
            full_url, _ = urldefrag(urljoin(url, href_raw.split("#")[0]))

            parsed = urlparse(full_url)
            if parsed.scheme not in ("http", "https"):
                continue
            path_lc = parsed.path.lower()
            link_text_lc = (a.get_text() or "").lower()

            haystack = f"{link_text_lc} {href_raw.lower()} {path_lc}"
            if not any(k in haystack for k in keywords):
                continue
            if full_url not in seen:
                seen.add(full_url)
                pdfs.append(full_url)
            if len(pdfs) >= max_links:
                break
        return pdfs
    except Exception:
        return []


# ══════════════════════════════════════════════════
# 3. 변경 감지
# ══════════════════════════════════════════════════


def detect_changes(school_id: int, url: str, current_text: str,
                   prev_hashes: dict) -> tuple[bool, str]:
    """
    이전 해시와 현재 해시 비교.
    변경됐으면 (True, 현재해시) 반환.
    """
    key = f"{school_id}_{url}"
    current_hash = sha256(current_text)
    prev_hash = prev_hashes.get(key, "")

    if not prev_hash:
        return False, current_hash  # 최초 등록

    changed = prev_hash != current_hash
    return changed, current_hash


# ══════════════════════════════════════════════════
# 4. 이메일 알림
# ══════════════════════════════════════════════════


def send_email(changes: list[dict], summary: dict):
    """변경 감지된 학교 목록과 크롤링 요약을 이메일로 발송"""
    if not all([EMAIL_SENDER, EMAIL_PASSWORD, EMAIL_RECEIVER]):
        log("이메일 환경변수 없음 → 발송 건너뜀 (로컬 테스트)", "WARN")
        return

    today = datetime.now().strftime("%Y년 %m월 %d일")

    rows = "".join(f"""
    <tr>
      <td style="padding:8px;border:1px solid #ddd">{c['name']}</td>
      <td style="padding:8px;border:1px solid #ddd">{c['city']}</td>
      <td style="padding:8px;border:1px solid #ddd">{c.get('changed_fields','변경감지')}</td>
      <td style="padding:8px;border:1px solid #ddd">
        <a href="{c['url']}">{c['url'][:50]}...</a>
      </td>
    </tr>""" for c in changes)

    html = f"""
    <html><body style="font-family:sans-serif;color:#333;max-width:900px">
      <h2 style="color:#8b6914">🎵 독일 음대 입시 크롤링 완료</h2>
      <p><b>실행일:</b> {today}</p>
      <table style="border-collapse:collapse;margin-bottom:20px">
        <tr><td style="padding:4px 12px 4px 0"><b>총 학교 수</b></td><td>{summary['total']}</td></tr>
        <tr><td style="padding:4px 12px 4px 0"><b>크롤링 성공</b></td><td>{summary['success']}</td></tr>
        <tr><td style="padding:4px 12px 4px 0"><b>변경 감지</b></td><td>{summary['changed']}</td></tr>
        <tr><td style="padding:4px 12px 4px 0"><b>실패</b></td><td>{summary['failed']}</td></tr>
      </table>
      {"<h3>⚡ 변경 감지 학교</h3><table style='border-collapse:collapse;width:100%'><tr style='background:#f5f0e8'><th style='padding:8px;border:1px solid #ddd'>학교</th><th style='padding:8px;border:1px solid #ddd'>도시</th><th style='padding:8px;border:1px solid #ddd'>변경 항목</th><th style='padding:8px;border:1px solid #ddd'>URL</th></tr>" + rows + "</table>" if changes else "<p>변경된 학교 없음.</p>"}
      <hr>
      <p style="font-size:11px;color:#999">독일 음대 입시 자동 모니터링 시스템 — GitHub Actions</p>
    </body></html>
    """

    msg = MIMEMultipart("alternative")
    msg["Subject"] = f"[독일음대] 크롤링 완료 — 변경 {summary['changed']}건 ({today})"
    msg["From"] = EMAIL_SENDER
    msg["To"] = EMAIL_RECEIVER
    msg.attach(MIMEText(html, "html", "utf-8"))

    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as srv:
            srv.login(EMAIL_SENDER, EMAIL_PASSWORD)
            srv.sendmail(EMAIL_SENDER, EMAIL_RECEIVER, msg.as_string())
        log(f"이메일 발송 → {EMAIL_RECEIVER}", "OK")
    except Exception as e:
        log(f"이메일 발송 실패: {e}", "ERR")


def merge_ai_to_school(school: dict, ai: dict):
    """
    과거 호환용 병합 함수.
    현재 정기/부분 크롤러는 AI 결과를 universities.json에 자동 병합하지 않는다.
    """
    field_map = {
        "학위":                "degrees",
        "지원시작일_겨울":       "deadline_winter_start",
        "지원마감일_겨울":       "deadline_winter",
        "지원시작일_여름":       "deadline_summer_start",
        "지원마감일_여름":       "deadline_summer",
        "마감일_예외":           "deadline_note",
        "실기시험일":           "audition_dates",
        "입학가능학기":          "semester",
        "언어조건_레벨":         "lang_level",
        "언어조건_상세":         "lang_text",
        "언어조건_제출시점":     "lang_timing",
        "언어조건_제출시점_설명": "lang_timing_text",
        "지원방식":              "method_text",
        "지원플랫폼":            "portal",
        "지원비":               "fee",
        # 지원비_환불은 불리전용 병합(아래에서 처리); 여기 넣으면 not False 때문에 덮어쓰기 꼬임
        "1차전형방식":           "round1_type",
        "1차전형_상세":          "round1_text",
        "2차실기_필수과목":      "round2_required",
        "실기곡_요구사항":       "repertoire",
        "제출서류":              "docs",
        "비고":                 "note",
        # data_status는 지은님이 공식 확인 후 직접 변경 — AI가 덮어쓰면 안 됨
    }
    for ai_key, school_key in field_map.items():
        ai_val = ai.get(ai_key)
        if ai_val is None:
            continue
        # 기존 값이 없거나 "미확인"인 경우에만 AI 값으로 업데이트
        existing = school.get(school_key)
        if not existing or existing in ["미확인", "unknown", "", []]:
            school[school_key] = ai_val

    # 지원비 환불 가능 여부 — 불리언만; 기존 True/False는 항상 유지
    raw_fr = ai.get("지원비_환불")
    fee_ref_val: bool | None = None
    if isinstance(raw_fr, bool):
        fee_ref_val = raw_fr
    elif isinstance(raw_fr, str):
        s = raw_fr.strip().lower()
        if s in ("true", "yes", "1", "ja"):
            fee_ref_val = True
        elif s in ("false", "no", "0", "nein"):
            fee_ref_val = False
    if fee_ref_val is not None and school.get("fee_refundable") is None:
        school["fee_refundable"] = fee_ref_val


if __name__ == "__main__":
    # 순환 import 방지 (crawl_run → crawl_pipeline)
    from crawl_run import run as run_pipeline

    run_pipeline()
